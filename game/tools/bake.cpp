// Small offline light baker for the alley. No build-time dependencies except C++17.
// Compact triangles, median BVH, stratified area lights and cosine hemisphere AO.
// Portals and coloured spill are baked along with the practical fixtures.
#include <algorithm>
#include <array>
#include <cmath>
#include <cstdio>
#include <cstdint>
#include <vector>
#include <atomic>
#include <thread>
#include <chrono>
using namespace std;
struct V {
 float x,y,z;
 V operator+(V b)const{return {x+b.x,y+b.y,z+b.z};}
 V operator-(V b)const{return {x-b.x,y-b.y,z-b.z};}
 V operator*(V b)const{return {x*b.x,y*b.y,z*b.z};}
 V operator*(float f)const{return {x*f,y*f,z*f};}
 float dot(V b)const{return x*b.x+y*b.y+z*b.z;}
 V cross(V b)const{return {y*b.z-z*b.y,z*b.x-x*b.z,x*b.y-y*b.x};}
 float len()const{return sqrtf(dot(*this));}
 V norm()const{return *this*(1.f/max(.0000001f,len()));}
 float axis(int i)const{return !i?x:i==1?y:z;}
};
struct Bounds {
 V lo{1e6f,1e6f,1e6f},hi{-1e6f,-1e6f,-1e6f};
 void add(V p) {
   lo={min(lo.x,p.x),min(lo.y,p.y),min(lo.z,p.z)};
   hi={max(hi.x,p.x),max(hi.y,p.y),max(hi.z,p.z)};
 }
 bool hit(V p,V inv,float t)const{
   auto a=(lo-p)*inv,b=(hi-p)*inv;
   float t0=max(0.f,max(min(a.x,b.x),max(min(a.y,b.y),min(a.z,b.z))));
   return min(t,min(max(a.x,b.x),min(max(a.y,b.y),max(a.z,b.z))))>=t0;
 }
};
struct Triangle {
 V a,b,c;
 V center()const{return (a+b+c)*(1.f/3.f);}
 bool hit(V p,V dir,float tmax)const{
   V h=dir.cross(c);
   const float det=b.dot(h);
   if(fabsf(det)<.00000003f) return false;
   const float f=1.f/det;
   V s=p-a;
   float u=f*s.dot(h);
   if(u<0||u>1)return false;
   V q=s.cross(b);
   float v=f*dir.dot(q);
   if(v<0||u+v>1)return false;
   float t=f*c.dot(q);
   return t>.00035f && t<tmax;
 }
};
struct Node {Bounds b; int start=0,end=0,second=0,axis=0;};
vector<Triangle> tris;
vector<Node> nodes;
int build(int a,int b){
 int index=nodes.size();
 nodes.emplace_back();
 Bounds bounds,centers;
 for(int i=a;i<b;i++) {
   const auto &t=tris[i];
   bounds.add(t.a);bounds.add(t.b);bounds.add(t.c);centers.add(t.center());
 }
 nodes[index].b=bounds;
 if(b-a<=7) {
   nodes[index].start=a;
   nodes[index].end=b;
   for(int i=a;i<b;i++){
     tris[i].b=tris[i].b-tris[i].a;
     tris[i].c=tris[i].c-tris[i].a;
   }
   return index;
 }
 auto d=centers.hi-centers.lo;
 int axis=d.x>d.y?0:1;
 if(d.z>d.axis(axis))axis=2;
 int m=(a+b)/2;
 nth_element(tris.begin()+a,tris.begin()+m,tris.begin()+b,[=](const auto& u,const auto& v){
   return u.center().axis(axis)<v.center().axis(axis);
 });
 nodes[index].axis=axis;
 build(a,m);
 int second=build(m,b);
 nodes[index].second=second;
 return index;
}
bool blocked(V p,V dir,float t) {
 const V inv={1.f/(dir.x+1e-21f),1.f/(dir.y+1e-21f),1.f/(dir.z+1e-21f)};
 int stack[64]={0},n=1;
 while(n>0){
   int i=stack[--n];
   auto& node=nodes[i];
   if(!node.b.hit(p,inv,t))continue;
   if(node.second){
     const bool rev=dir.axis(node.axis)<0;
     stack[n++]=rev?i+1:node.second;
     stack[n++]=rev?node.second:i+1;
   } else for(int k=node.start;k<node.end;k++) if(tris[k].hit(p,dir,t))return true;
 }
 return false;
}
struct Light { V pos,col,extent; float radius,circuit; };
struct Seed { uint32_t state;
 float rnd(){
   state=state*1664525+1013904223;
   return (state>>8)*(1.f/16777216.f);
 }
};
struct Vertex {V p,n;};
struct Chart {V p,x,y;float w,h,left,top;};
struct RGB { uint8_t r,g,b; };
vector<Light> lights;
vector<Vertex> vertices;
vector<Chart> charts;
vector<RGB> atlas,pixels,switched,second;
int sizeMap=0,samples=0;
float saturate(float a){return min(1.f,max(0.f,a));}
uint8_t pack(float x){return uint8_t(sqrtf(saturate(x/12.f))*255+.5f);}
RGB lighting(V p,V n,uint32_t hash, int count,RGB& spill) {
 Seed seed{hash*2654435761u};
 p=p+n*.004f;
 const V t=n.cross(fabsf(n.y)<.91?V{0,1,0}:V{1,0,0}).norm(), b=n.cross(t);
 // Short-range and medium-range ambient visibility.
 const int na=count*2;
 float ao=0;
 float rot=seed.rnd()*6.2831853f;
 for(int i=0;i<na;i++){
   float s=(i+.5f)/na, a=i*2.3999632f+rot;
   V d=n*sqrtf(1.f-s)+(t*cosf(a)+b*sinf(a))*sqrtf(s);
   if(!blocked(p,d,.045f+seed.rnd()*.52f))ao+=1;
 }
 ao=.13f+.87f*ao/na;
 float court=saturate((-p.z-25.8f)*.42f)*saturate((p.z+34.f)*.75f);
 float outside=max(saturate((p.z+1.8f)*.46f),court*saturate((p.y+1.6f)*.34f));
 V direct{0,0,0}, direct2{0,0,0}, ambient2{0,0,0};
 V ambient=V{.038f,.054f,.055f} + V{.27f,.41f,.55f}*((.55f+.4f*n.y)*outside);
 if(p.x>7.85f&&p.x<19.99f&&p.z<-30.75f) {
   // Blue light is lost on the way down the shaft. Up-facing ledges catch it.
   const float h=saturate((p.y+5.2f)*.049f);
   ambient=ambient+V{.19f,.34f,.45f}*((.18f+h)*(.56f+.43f*n.y));
 }
 for(const auto& l:lights) {
   auto diff=l.pos-p;
   float d2=diff.dot(diff),r2=l.radius*l.radius;
   if(d2>r2)continue;
   const float cut=1-d2/r2;
   const float f=cut*cut;
   auto& bounce=l.circuit>0.f?ambient2:ambient;
   bounce=bounce+l.col*(.065f*f/(.95f+d2));
   if(n.dot(diff)<-.25f)continue;
   const int k=d2<r2*.36f?count:max(1,count/2);
   float sum=0,shift=seed.rnd();
   for(int i=0;i<k;i++){
     float u=(i+seed.rnd())/k;
     float vv=shift+i*.61803399f;
     V offset{u-.5f,vv-floorf(vv)-.5f,seed.rnd()-.5f};
     if(l.extent.z>l.extent.x)swap(offset.z,offset.x);
     if(l.extent.y>max(l.extent.x,l.extent.z))swap(offset.x,offset.y);
     const V delta=diff+offset*l.extent;
     float d=delta.len();
     float ndl=n.dot(delta)/max(.001f,d);
     if(ndl>.0001f&&!blocked(p,delta*(1.f/d),d-.002f))sum+=ndl/(.14f+d*d);
   }
   auto& source=l.circuit>0.f?direct2:direct;
   source=source+l.col*(sum/k*f);
 }
 V c=ambient*(ao*ao)+direct*(.66f+.34f*ao);
 V c2=ambient2*(ao*ao)+direct2*(.66f+.34f*ao);
 spill={pack(c2.x),pack(c2.y),pack(c2.z)};
 return {pack(c.x),pack(c.y),pack(c.z)};
}
struct Row {int chart,row;};
vector<Row> rows;
atomic<int> task{0};
void worker(){
 const int batch=128, vn=(vertices.size()+batch-1)/batch;
 while(true) {
   int j=task++;
   if(j<vn){
     for(int i=j*batch;i<min((int)vertices.size(),(j+1)*batch);i++) {
       auto& a=vertices[i];
       pixels[i]=a.n.dot(a.n)<.1f?RGB{0,0,0}:lighting(a.p,a.n,i,max(2,samples/2),switched[i]);
     }
   } else {
     int id=j-vn;
     if(id>=(int)rows.size())return;
     const auto& row=rows[id];
     const auto& c=charts[row.chart];
     V n=c.x.cross(c.y).norm();
     const int y=row.row;
     V start=c.p+c.y*((y+.08f)/(c.h-.84f));
     for(int x=0;x<c.w;x++){
       V p=start+c.x*((x+.08f)/(c.w-.84f));
       int pixel=(int(c.top)+y)*sizeMap+int(c.left)+x;
       atlas[pixel]=lighting(p,n,pixel,samples,second[pixel]);
     }
   }
 }
}
template<class T> void readVec(FILE *f, vector<T>& v,int n){v.resize(n);if(fread(v.data(),sizeof(T),n,f)!=(size_t)n)exit(1);}
int main(int argc,char**argv){
 auto before=chrono::steady_clock::now();
 FILE* f=fopen(".cache/bake.bin","rb");
 if(!f)return 2;
 uint32_t head[5];
 if(fread(head,4,5,f)!=5)return 2;
 sizeMap=head[0];
 samples=argc>1?max(1,atoi(argv[1])):8;
 readVec(f,tris,head[1]);readVec(f,lights,head[2]);readVec(f,vertices,head[3]);readVec(f,charts,head[4]);
 fclose(f);
 build(0,tris.size());
 atlas.resize(sizeMap*sizeMap);second.resize(atlas.size());
 pixels.resize(vertices.size());switched.resize(pixels.size());
 for(int i=0;i<(int)charts.size();i++)for(int y=0;y<charts[i].h;y++)rows.push_back({i,y});
 vector<thread> threads;
 for(int i=0;i<min(8u,max(2u,thread::hardware_concurrency()));i++)threads.emplace_back(worker);
 for(auto& t:threads)t.join();
 // One pixel of edge bleed for each island, then a small noise filter.
 auto finish = [](vector<RGB>& atlas){
 auto raw=atlas;
 for(const auto& c:charts) for(int y=-1;y<=c.h;y++)for(int x=-1;x<=c.w;x++){
   int i=int(c.left)+x+(int(c.top)+y)*sizeMap;
   int sx=clamp(x,0,(int)c.w-1),sy=clamp(y,0,(int)c.h-1);
   int center=int(c.left)+sx+(int(c.top)+sy)*sizeMap;
   auto v=raw[center];
   float r=0,g=0,b=0,total=0;
   for(int dy=-1;dy<=1;dy++)for(int dx=-1;dx<=1;dx++){
     if(sx+dx<0||sy+dy<0||sx+dx>=c.w||sy+dy>=c.h)continue;
     auto a=raw[center+dy*sizeMap+dx];
     float w=(dx?1:2)*(dy?1:2);
     if(abs(v.r-a.r)+abs(v.g-a.g)+abs(v.b-a.b)>85)w*=.13f;
     r+=w*a.r;g+=w*a.g;b+=w*a.b;total+=w;
   }
   atlas[i]={uint8_t(r/total+.5f),uint8_t(g/total+.5f),uint8_t(b/total+.5f)};
 }
 };
 finish(atlas);finish(second);
 f=fopen(".cache/switched.bin","wb");fwrite(switched.data(),3,switched.size(),f);fclose(f);
 f=fopen(".cache/second.bin","wb");fwrite(second.data(),3,second.size(),f);fclose(f);
 f=fopen(".cache/samples.bin","wb");fwrite(pixels.data(),3,pixels.size(),f);fclose(f);
 f=fopen(".cache/atlas.bin","wb");fwrite(atlas.data(),3,atlas.size(),f);fclose(f);
 printf("Baked %zu surfaces and %zu vertices in %.1fs\n",charts.size(),pixels.size(),chrono::duration<double>(chrono::steady_clock::now()-before).count());
}
