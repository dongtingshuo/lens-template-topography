// Synthetic centroid-based implementation of lens_locator/topography.py.
const radius=116,pitch=32,metersPerPixel=70/(2*radius*1000),anglePerPixel=.05/25;
export function generate(sphere,cylinder,axis,noise=0){
 const t=axis*Math.PI/180,c=Math.cos(t),s=Math.sin(t),p=sphere-cylinder/2,q=sphere+cylinder/2;
 const A=p*c*c+q*s*s,B=(p-q)*c*s,D=p*s*s+q*c*c,out=[];
 for(let iy=-3;iy<=3;iy++)for(let ix=-3;ix<=3;ix++){let x=ix*pitch,y=iy*pitch;if(x*x+y*y>(radius*.9)**2)continue;
 const nx=noise*Math.sin(ix*17.1+iy*3.83),ny=noise*Math.cos(ix*5.91+iy*11.9);
 out.push({x,y,mx:x+((A*x+B*y)*metersPerPixel/anglePerPixel)+nx,my:y+((B*x+D*y)*metersPerPixel/anglePerPixel)+ny})}
 return out;
}
export function estimate(points){
 let xx=0,xy=0,yy=0,xu=0,yu=0,xv=0,yv=0;
 const samples=[];for(const p of points){const x=p.x*metersPerPixel,y=p.y*metersPerPixel;if(Math.hypot(x,y)<1e-9)continue;const u=(p.mx-p.x)*anglePerPixel,v=(p.my-p.y)*anglePerPixel;xx+=x*x;xy+=x*y;yy+=y*y;xu+=x*u;yu+=y*u;xv+=x*v;yv+=y*v;samples.push({...p,power:(x*u+y*v)/(x*x+y*y),fx:x,fy:y,u,v})}
 const det=xx*yy-xy*xy;if(samples.length<3||Math.abs(det)<1e-12)throw Error('Degenerate centroid layout');
 const a=(yy*xu-xy*yu)/det,b=((xx*yu-xy*xu)+(yy*xv-xy*yv))/(2*det),d=(xx*yv-xy*xv)/det;
 const delta=Math.hypot((a-d)/2,b),sphere=(a+d)/2,cylinder=2*delta;
 // eigenvector for minimum eigenvalue (same axis convention as source)
 let angle=(.5*Math.atan2(2*b,a-d)+Math.PI/2)*180/Math.PI;angle=(angle+180)%180;
 const rms=Math.sqrt(samples.reduce((acc,p)=>acc+((p.u-a*p.fx-b*p.fy)**2+(p.v-b*p.fx-d*p.fy)**2)/(p.fx*p.fx+p.fy*p.fy),0)/samples.length);
 return {samples,matrix:[[a,b],[b,d]],sphere,cylinder,axis:angle,rms};
}
