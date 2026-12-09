const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./scene-JqrmC6BG.js","./index-CKIsjy1n.js","./naiwaCharacter3d-CNlVnng1.js","./glbCharacter3d-4GijkroD.js","./keyboard3d-BSWpigqU.js","./treatTypes-fOvGYOTK.js","./obsEyeAnchor-_RpzErZ2.js","./plazaCharacter3d-BklRErfP.js","./fishingCatches3d-ieV0wIeS.js"])))=>i.map(i=>d[i]);
import{_ as as,G as _a,D as Tr,j as Er,N as Ma,k as yr,H as Pr,I as Rr,J as xa,v as Cr,L as Lr,M as Dr,w as Bt,a as Qi,A as Ir,O as Ur,P as Nr,Q as In,R as kr,B as Fr}from"./index-CKIsjy1n.js";import{U as Ri,y as Or,N as Oi,r as fi,d as Ue,M as li,R as Gs,z as At,A as ht,b as $t,I as ba,J as Gr,K as Oo,W as Aa,Q as xi,X as Pt,Y as tn,Z as Gi,j as Fi,_ as ui,$ as rn,V as U,a0 as Br,a1 as wa,a2 as Hr,a3 as zr,a4 as Un,a5 as Vr,a6 as Wr,a7 as Xr,a8 as Yr,a9 as qr,aa as Kr,ab as Zr,ac as $r,ad as Qr,ae as jr,af as Jr,ag as el,ah as tl,ai as il,aj as nl,ak as sl,al as Bs,am as Hs,an as As,L as vi,ao as Qn,ap as al,aq as nn,ar as ol,as as rl,at as Go,au as ll,av as Bo,aw as cl,ax as Ho,ay as hl,az as et,aA as zo,aB as dl,aC as ul,a as ni,aD as xt,B as en,w as An,e as Ae,aE as os,aF as fl,aG as bn,aH as Fn,aI as wn,aJ as Bn,aK as Xi,aL as Hn,aM as Vo,aN as ln,F as fs,aO as pl,aP as ml,aQ as sn,aR as Tn,aS as Mt,aT as gl,aU as rs,aV as vl,aW as ws,aX as Yi,aY as Sl,aZ as _l,a_ as Ml,a$ as Mn,b0 as Wo,b1 as Xo,b2 as Yo,b3 as ps,b4 as qo,b5 as Ko,b6 as xl,b7 as bl,b8 as Al,b9 as wl,ba as Tl,bb as El,bc as yl,bd as Pl,be as Ta,bf as Rl,bg as ls,bh as Cl,bi as Ea,bj as ya,bk as Pa,bl as Ll,bm as Ra,bn as Dl,p as Ks,bo as zs,P as Ci,bp as Zo,bq as $o,br as Vs,bs as Qo,bt as Il,bu as Ul,bv as Nl,bw as kl,bx as jo,by as Fl,bz as Ol,bA as Gl,bB as Ts,bC as Es,bD as ys,bE as Ps,bF as Ca,bG as La,bH as Da,bI as Ia,bJ as Ua,bK as Na,bL as ka,bM as Fa,bN as Oa,bO as Ws,bP as Ga,bQ as Ba,bR as Ha,bS as za,bT as Va,bU as Wa,bV as Xa,bW as Ya,bX as qa,bY as Ka,bZ as Za,b_ as $a,b$ as Qa,c0 as ja,c1 as Ja,c2 as eo,c3 as to,c4 as io,c5 as no,c6 as so,c7 as Xs,c8 as ao,c9 as Jo,ca as oo,cb as er,cc as Bl,cd as Hl,ce as ro,cf as ri,cg as zl,ch as tr,ci as ir,cj as nr,ck as sr,cl as ar,cm as or,cn as rr,co as Rs,cp as Cs,cq as lr,cr as ms,cs as zn,ct as Vl,cu as Wl,cv as Xl,cw as Yl,cx as ql,cy as Kl,cz as Zl,cA as $l,cB as Ql,cC as jl,G as it,cD as Jl,q as bi,f as ot,cE as ut,S as Ht,cF as ec,cG as xn,k as gi,l as On,T as Li,cH as tc,o as Ni,c as $,n as ki,v as di,m as K,cI as Oe,s as De,E as cs,cJ as _i,i as Ji,cK as ic,cL as nc,cM as sc,cN as Ls,C as Ds,x as jn,cO as Jn,cP as ac,g as Is,cQ as oc}from"./keyboard3d-BSWpigqU.js";import{T as gs}from"./treatTypes-fOvGYOTK.js";import{c as rc}from"./obsEyeAnchor-_RpzErZ2.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function cr(){let i=null,t=!1,e=null,n=null;function s(a,o){n=i.requestAnimationFrame(s),e(a,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function lc(i){const t=new WeakMap;function e(r,h){const d=r.array,x=r.usage,_=d.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,d,x),r.onUploadCallback();let l;if(d instanceof Float32Array)l=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)l=i.HALF_FLOAT;else if(d instanceof Uint16Array)r.isFloat16BufferAttribute?l=i.HALF_FLOAT:l=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)l=i.SHORT;else if(d instanceof Uint32Array)l=i.UNSIGNED_INT;else if(d instanceof Int32Array)l=i.INT;else if(d instanceof Int8Array)l=i.BYTE;else if(d instanceof Uint8Array)l=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)l=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:l,bytesPerElement:d.BYTES_PER_ELEMENT,version:r.version,size:_}}function n(r,h,d){const x=h.array,_=h.updateRanges;if(i.bindBuffer(d,r),_.length===0)i.bufferSubData(d,0,x);else{_.sort((l,S)=>l.start-S.start);let f=0;for(let l=1;l<_.length;l++){const S=_[f],b=_[l];b.start<=S.start+S.count+1?S.count=Math.max(S.count,b.start+b.count-S.start):(++f,_[f]=b)}_.length=f+1;for(let l=0,S=_.length;l<S;l++){const b=_[l];i.bufferSubData(d,b.start*x.BYTES_PER_ELEMENT,x,b.start,b.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function a(r){r.isInterleavedBufferAttribute&&(r=r.data);const h=t.get(r);h&&(i.deleteBuffer(h.buffer),t.delete(r))}function o(r,h){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const x=t.get(r);(!x||x.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const d=t.get(r);if(d===void 0)t.set(r,e(r,h));else if(d.version<r.version){if(d.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,r,h),d.version=r.version}}return{get:s,remove:a,update:o}}var cc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hc=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,dc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mc=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,gc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vc=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Sc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_c=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xc=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,bc=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ac=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,wc=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Tc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ec=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Dc=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ic=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Uc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Oc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bc=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Hc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zc=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Vc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wc=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Xc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zc=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$c=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jc=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jc=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,eh=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,th=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ih=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sh=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ah=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,oh=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,rh=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lh=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ch=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hh=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,dh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ph=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Sh=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_h=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bh=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ah=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wh=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Th=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,yh=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ph=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ch=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lh=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Dh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ih=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fh=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Oh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wh=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Xh=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Yh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,qh=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Kh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zh=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,$h=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qh=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,jh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ed=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,td=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,id=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,nd=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,sd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ad=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,od=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,rd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ld=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cd=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dd=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ud=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,md=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,gd=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,vd=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Sd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_d=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Md=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xd=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ad=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wd=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Td=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ed=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,yd=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pd=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Rd=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Cd=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ld=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dd=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Id=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ud=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nd=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kd=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Fd=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Od=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gd=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bd=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Hd=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:cc,alphahash_pars_fragment:hc,alphamap_fragment:dc,alphamap_pars_fragment:uc,alphatest_fragment:fc,alphatest_pars_fragment:pc,aomap_fragment:mc,aomap_pars_fragment:gc,batching_pars_vertex:vc,batching_vertex:Sc,begin_vertex:_c,beginnormal_vertex:Mc,bsdfs:xc,iridescence_fragment:bc,bumpmap_pars_fragment:Ac,clipping_planes_fragment:wc,clipping_planes_pars_fragment:Tc,clipping_planes_pars_vertex:Ec,clipping_planes_vertex:yc,color_fragment:Pc,color_pars_fragment:Rc,color_pars_vertex:Cc,color_vertex:Lc,common:Dc,defaultnormal_vertex:Ic,displacementmap_pars_vertex:Uc,displacementmap_vertex:Nc,emissivemap_fragment:kc,emissivemap_pars_fragment:Fc,colorspace_fragment:Oc,colorspace_pars_fragment:Gc,envmap_fragment:Bc,envmap_common_pars_fragment:Hc,envmap_pars_fragment:zc,envmap_pars_vertex:Vc,envmap_physical_pars_fragment:eh,envmap_vertex:Wc,fog_vertex:Xc,fog_pars_vertex:Yc,fog_fragment:qc,fog_pars_fragment:Kc,gradientmap_pars_fragment:Zc,lightmap_pars_fragment:$c,lights_lambert_fragment:Qc,lights_lambert_pars_fragment:jc,lights_pars_begin:Jc,lights_toon_fragment:th,lights_toon_pars_fragment:ih,lights_phong_fragment:nh,lights_phong_pars_fragment:sh,lights_physical_fragment:ah,lights_physical_pars_fragment:oh,lights_fragment_begin:rh,lights_fragment_maps:lh,lights_fragment_end:ch,lightprobes_pars_fragment:hh,logdepthbuf_fragment:dh,logdepthbuf_pars_fragment:uh,logdepthbuf_pars_vertex:fh,logdepthbuf_vertex:ph,map_fragment:mh,map_pars_fragment:gh,map_particle_fragment:vh,map_particle_pars_fragment:Sh,metalnessmap_fragment:_h,metalnessmap_pars_fragment:Mh,morphinstance_vertex:xh,morphcolor_vertex:bh,morphnormal_vertex:Ah,morphtarget_pars_vertex:wh,morphtarget_vertex:Th,normal_fragment_begin:Eh,normal_fragment_maps:yh,normal_pars_fragment:Ph,normal_pars_vertex:Rh,normal_vertex:Ch,normalmap_pars_fragment:Lh,clearcoat_normal_fragment_begin:Dh,clearcoat_normal_fragment_maps:Ih,clearcoat_pars_fragment:Uh,iridescence_pars_fragment:Nh,opaque_fragment:kh,packing:Fh,premultiplied_alpha_fragment:Oh,project_vertex:Gh,dithering_fragment:Bh,dithering_pars_fragment:Hh,roughnessmap_fragment:zh,roughnessmap_pars_fragment:Vh,shadowmap_pars_fragment:Wh,shadowmap_pars_vertex:Xh,shadowmap_vertex:Yh,shadowmask_pars_fragment:qh,skinbase_vertex:Kh,skinning_pars_vertex:Zh,skinning_vertex:$h,skinnormal_vertex:Qh,specularmap_fragment:jh,specularmap_pars_fragment:Jh,tonemapping_fragment:ed,tonemapping_pars_fragment:td,transmission_fragment:id,transmission_pars_fragment:nd,uv_pars_fragment:sd,uv_pars_vertex:ad,uv_vertex:od,worldpos_vertex:rd,background_vert:ld,background_frag:cd,backgroundCube_vert:hd,backgroundCube_frag:dd,cube_vert:ud,cube_frag:fd,depth_vert:pd,depth_frag:md,distance_vert:gd,distance_frag:vd,equirect_vert:Sd,equirect_frag:_d,linedashed_vert:Md,linedashed_frag:xd,meshbasic_vert:bd,meshbasic_frag:Ad,meshlambert_vert:wd,meshlambert_frag:Td,meshmatcap_vert:Ed,meshmatcap_frag:yd,meshnormal_vert:Pd,meshnormal_frag:Rd,meshphong_vert:Cd,meshphong_frag:Ld,meshphysical_vert:Dd,meshphysical_frag:Id,meshtoon_vert:Ud,meshtoon_frag:Nd,points_vert:kd,points_frag:Fd,shadow_vert:Od,shadow_frag:Gd,sprite_vert:Bd,sprite_frag:Hd},Te={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Pi={basic:{uniforms:ri([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:ri([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:ri([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:ri([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:ri([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:ri([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:ri([Te.points,Te.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:ri([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:ri([Te.common,Te.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:ri([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:ri([Te.sprite,Te.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:ri([Te.common,Te.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:ri([Te.lights,Te.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Pi.physical={uniforms:ri([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const es={r:0,b:0,g:0},zd=new li,hr=new et;hr.set(-1,0,0,0,1,0,0,0,1);function Vd(i,t,e,n,s,a){const o=new Ue(0);let r=s===!0?0:1,h,d,x=null,_=0,f=null;function l(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){const w=M.backgroundBlurriness>0;T=t.get(T,w)}return T}function S(M){let T=!1;const w=l(M);w===null?c(o,r):w&&w.isColor&&(c(w,1),T=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?e.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(M,T){const w=l(T);w&&w.isCubeTexture?(d===void 0&&(d=new Ae(new Ks(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:zs(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(P,y,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),d.material.uniforms.envMap.value=w,d.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(zd.makeRotationFromEuler(T.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(hr),d.material.toneMapped=Pt.getTransfer(w.colorSpace)!==Mt,(x!==w||_!==w.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,x=w,_=w.version,f=i.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):w&&w.isTexture&&(h===void 0&&(h=new Ae(new Ci(2,2),new ni({name:"BackgroundMaterial",uniforms:zs(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=w,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.toneMapped=Pt.getTransfer(w.colorSpace)!==Mt,w.matrixAutoUpdate===!0&&w.updateMatrix(),h.material.uniforms.uvTransform.value.copy(w.matrix),(x!==w||_!==w.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,x=w,_=w.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null))}function c(M,T){M.getRGB(es,Zo(i)),e.buffers.color.setClear(es.r,es.g,es.b,T,a)}function u(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,T=1){o.set(M),r=T,c(o,r)},getClearAlpha:function(){return r},setClearAlpha:function(M){r=M,c(o,r)},render:S,addToRenderList:b,dispose:u}}function Wd(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let a=s,o=!1;function r(L,N,B,R,q){let Z=!1;const X=_(L,R,B,N);a!==X&&(a=X,d(a.object)),Z=l(L,R,B,q),Z&&S(L,R,B,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,w(L,N,B,R),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function h(){return i.createVertexArray()}function d(L){return i.bindVertexArray(L)}function x(L){return i.deleteVertexArray(L)}function _(L,N,B,R){const q=R.wireframe===!0;let Z=n[N.id];Z===void 0&&(Z={},n[N.id]=Z);const X=L.isInstancedMesh===!0?L.id:0;let ae=Z[X];ae===void 0&&(ae={},Z[X]=ae);let Q=ae[B.id];Q===void 0&&(Q={},ae[B.id]=Q);let H=Q[q];return H===void 0&&(H=f(h()),Q[q]=H),H}function f(L){const N=[],B=[],R=[];for(let q=0;q<e;q++)N[q]=0,B[q]=0,R[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:B,attributeDivisors:R,object:L,attributes:{},index:null}}function l(L,N,B,R){const q=a.attributes,Z=N.attributes;let X=0;const ae=B.getAttributes();for(const Q in ae)if(ae[Q].location>=0){const ie=q[Q];let ue=Z[Q];if(ue===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(ue=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(ue=L.instanceColor)),ie===void 0||ie.attribute!==ue||ue&&ie.data!==ue.data)return!0;X++}return a.attributesNum!==X||a.index!==R}function S(L,N,B,R){const q={},Z=N.attributes;let X=0;const ae=B.getAttributes();for(const Q in ae)if(ae[Q].location>=0){let ie=Z[Q];ie===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(ie=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(ie=L.instanceColor));const ue={};ue.attribute=ie,ie&&ie.data&&(ue.data=ie.data),q[Q]=ue,X++}a.attributes=q,a.attributesNum=X,a.index=R}function b(){const L=a.newAttributes;for(let N=0,B=L.length;N<B;N++)L[N]=0}function c(L){u(L,0)}function u(L,N){const B=a.newAttributes,R=a.enabledAttributes,q=a.attributeDivisors;B[L]=1,R[L]===0&&(i.enableVertexAttribArray(L),R[L]=1),q[L]!==N&&(i.vertexAttribDivisor(L,N),q[L]=N)}function M(){const L=a.newAttributes,N=a.enabledAttributes;for(let B=0,R=N.length;B<R;B++)N[B]!==L[B]&&(i.disableVertexAttribArray(B),N[B]=0)}function T(L,N,B,R,q,Z,X){X===!0?i.vertexAttribIPointer(L,N,B,q,Z):i.vertexAttribPointer(L,N,B,R,q,Z)}function w(L,N,B,R){b();const q=R.attributes,Z=B.getAttributes(),X=N.defaultAttributeValues;for(const ae in Z){const Q=Z[ae];if(Q.location>=0){let H=q[ae];if(H===void 0&&(ae==="instanceMatrix"&&L.instanceMatrix&&(H=L.instanceMatrix),ae==="instanceColor"&&L.instanceColor&&(H=L.instanceColor)),H!==void 0){const ie=H.normalized,ue=H.itemSize,Ee=t.get(H);if(Ee===void 0)continue;const V=Ee.buffer,j=Ee.type,se=Ee.bytesPerElement,xe=j===i.INT||j===i.UNSIGNED_INT||H.gpuType===jo;if(H.isInterleavedBufferAttribute){const Se=H.data,Ne=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,rt=H.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Be=0;Be<Q.locationSize;Be++)u(Q.location+Be,Se.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Be=0;Be<Q.locationSize;Be++)c(Q.location+Be);i.bindBuffer(i.ARRAY_BUFFER,V);for(let Be=0;Be<Q.locationSize;Be++)T(Q.location+Be,ue/Q.locationSize,j,ie,Ne*se,(rt+ue/Q.locationSize*Be)*se,xe)}else{if(H.isInstancedBufferAttribute){for(let Se=0;Se<Q.locationSize;Se++)u(Q.location+Se,H.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Se=0;Se<Q.locationSize;Se++)c(Q.location+Se);i.bindBuffer(i.ARRAY_BUFFER,V);for(let Se=0;Se<Q.locationSize;Se++)T(Q.location+Se,ue/Q.locationSize,j,ie,ue*se,ue/Q.locationSize*Se*se,xe)}}else if(X!==void 0){const ie=X[ae];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(Q.location,ie);break;case 3:i.vertexAttrib3fv(Q.location,ie);break;case 4:i.vertexAttrib4fv(Q.location,ie);break;default:i.vertexAttrib1fv(Q.location,ie)}}}}M()}function P(){z();for(const L in n){const N=n[L];for(const B in N){const R=N[B];for(const q in R){const Z=R[q];for(const X in Z)x(Z[X].object),delete Z[X];delete R[q]}}delete n[L]}}function y(L){if(n[L.id]===void 0)return;const N=n[L.id];for(const B in N){const R=N[B];for(const q in R){const Z=R[q];for(const X in Z)x(Z[X].object),delete Z[X];delete R[q]}}delete n[L.id]}function m(L){for(const N in n){const B=n[N];for(const R in B){const q=B[R];if(q[L.id]===void 0)continue;const Z=q[L.id];for(const X in Z)x(Z[X].object),delete Z[X];delete q[L.id]}}}function A(L){for(const N in n){const B=n[N],R=L.isInstancedMesh===!0?L.id:0,q=B[R];if(q!==void 0){for(const Z in q){const X=q[Z];for(const ae in X)x(X[ae].object),delete X[ae];delete q[Z]}delete B[R],Object.keys(B).length===0&&delete n[N]}}}function z(){I(),o=!0,a!==s&&(a=s,d(a.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:z,resetDefaultState:I,dispose:P,releaseStatesOfGeometry:y,releaseStatesOfObject:A,releaseStatesOfProgram:m,initAttributes:b,enableAttribute:c,disableUnusedAttributes:M}}function Xd(i,t,e){let n;function s(h){n=h}function a(h,d){i.drawArrays(n,h,d),e.update(d,n,1)}function o(h,d,x){x!==0&&(i.drawArraysInstanced(n,h,d,x),e.update(d,n,x))}function r(h,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,d,0,x);let f=0;for(let l=0;l<x;l++)f+=d[l];e.update(f,n,1)}this.setMode=s,this.render=a,this.renderInstances=o,this.renderMultiDraw=r}function Yd(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==Yi&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(m){const A=m===Gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Ri&&m!==Xi&&!A&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp";const x=h(d);x!==d&&(ht("WebGLRenderer:",d,"not supported, using",x,"instead."),d=x);const _=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&_===!1;e.reversedDepthBuffer===!0&&_===!1&&ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&_===!0&&ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const l=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),c=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:r,precision:d,logarithmicDepthBuffer:f,reversedDepthBuffer:_,maxTextures:l,maxVertexTextures:S,maxTextureSize:b,maxCubemapSize:c,maxAttributes:u,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:w,maxSamples:P,samples:y}}function qd(i){const t=this;let e=null,n=0,s=!1,a=!1;const o=new zo,r=new et,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(_,f){const l=_.length!==0||f||n!==0||s;return s=f,n=_.length,l},this.beginShadows=function(){a=!0,x(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(_,f){e=x(_,f,0)},this.setState=function(_,f,l){const S=_.clippingPlanes,b=_.clipIntersection,c=_.clipShadows,u=i.get(_);if(!s||S===null||S.length===0||a&&!c)a?x(null):d();else{const M=a?0:n,T=M*4;let w=u.clippingState||null;h.value=w,w=x(S,f,T,l);for(let P=0;P!==T;++P)w[P]=e[P];u.clippingState=w,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function d(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function x(_,f,l,S){const b=_!==null?_.length:0;let c=null;if(b!==0){if(c=h.value,S!==!0||c===null){const u=l+b*4,M=f.matrixWorldInverse;r.getNormalMatrix(M),(c===null||c.length<u)&&(c=new Float32Array(u));for(let T=0,w=l;T!==b;++T,w+=4)o.copy(_[T]).applyMatrix4(M,r),o.normal.toArray(c,w),c[w+3]=o.constant}h.value=c,h.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,c}}class Zs extends xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $o(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ks(5,5,5),a=new ni({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ui,blending:bn});a.uniforms.tEquirect.value=e;const o=new Ae(s,a),r=e.minFilter;return e.minFilter===tn&&(e.minFilter=vi),new Vs(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const a=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(a)}}const lo=256,Kd=3,Zd=20,dr=256,ur=16,$d=3,Qd=new U,jd=new Ue;class vs{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Vs(1,10,null),this._boxMesh=new Ae(new Ks(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,a={}){const{size:o=256,position:r=Qd}=a,h=this._renderer;this._setSize(o);const d=this._allocateTarget(),x=this._getSourceTarget(!0);e>0&&(x.texture.mipmapsAutoUpdate=!1);const _=h.autoClear,f=h.autoClearColor,l=h.autoClearDepth,S=h.autoClearStencil,b=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,b===null&&(t.background=h.getClearColor(jd));const c=new Vs(n,s,x);return c.position.copy(r),c.update(h,t),h.autoClear=_,h.autoClearColor=f,h.autoClearDepth=l,h.autoClearStencil=S,t.background=b,e>0&&(x.texture.mipmapsAutoUpdate=!0,this._blur(d,e)),this._applyPMREM(d),d}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ho(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(lo,Vl(t))}_fromTexture(t,e){t.mapping===ms||t.mapping===zn?this._setSize(t.image.length===0?lo:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=co(t,!1,!1),n=Math.log2(t)-Kd;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=co(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=t,a.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ms||t.mapping===zn?(this._cubemapMaterial===null&&(this._cubemapMaterial=uo()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ho()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Jd(),this._integrationMaterial=eu());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/ur);for(let o=0;o<=n;o++){const r=vs.lodToRoughness(o,n);if(o>n-$d)a.roughness.value=r,this._renderCube(t,o,this._integrationMaterial);else{const h=r>0?Math.log2(e)+.5*Math.log2(6/(dr*Math.pow(r,4)))+.5:0;s.roughness.value=r,s.lodBias.value=h,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=tu());const n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(a,0,n)}}function co(i,t,e){return new Zs(i,{minFilter:tn,generateMipmaps:t,type:Gi,colorSpace:lr,depthBuffer:e})}function Vn(i,t,e){return new ni({name:i,uniforms:t,vertexShader:Ze.cube_vert,fragmentShader:e,side:ui,blending:bn,depthTest:!1,depthWrite:!1})}function Jd(){return Vn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dr}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function eu(){return Vn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ur}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function tu(){return Vn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zd}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ho(){return Vn("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function uo(){return Vn("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function iu(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,l=!1){return f==null?null:l?o(f):a(f)}function a(f){if(f&&f.isTexture){const l=f.mapping;if(l===Rs||l===Cs)if(t.has(f)){const S=t.get(f).texture;return r(S,f.mapping)}else{const S=f.image;if(S&&S.height>0){const b=new Zs(S.height);return b.fromEquirectangularTexture(i,f),t.set(f,b),f.addEventListener("dispose",d),r(b.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const l=f.mapping,S=l===Rs||l===Cs,b=l===ms||l===zn;if(S||b){let c=e.get(f);const u=c!==void 0?c.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==u)return n===null&&(n=new vs(i)),c=S?n.fromEquirectangular(f,c):n.fromCubemap(f,c),c.texture.pmremVersion=f.pmremVersion,e.set(f,c),c.texture;if(c!==void 0)return c.texture;{const M=f.image;return S&&M&&M.height>0||b&&M&&h(M)?(n===null&&(n=new vs(i)),c=S?n.fromEquirectangular(f):n.fromCubemap(f),c.texture.pmremVersion=f.pmremVersion,e.set(f,c),f.addEventListener("dispose",x),c.texture):null}}}return f}function r(f,l){return l===Rs?f.mapping=ms:l===Cs&&(f.mapping=zn),f}function h(f){let l=0;const S=6;for(let b=0;b<S;b++)f[b]!==void 0&&l++;return l===S}function d(f){const l=f.target;l.removeEventListener("dispose",d);const S=t.get(l);S!==void 0&&(t.delete(l),S.dispose())}function x(f){const l=f.target;l.removeEventListener("dispose",x);const S=e.get(l);S!==void 0&&(e.delete(l),S.dispose())}function _(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:_}}function nu(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ml("WebGLRenderer: "+n+" extension not supported."),s}}}function su(i,t,e,n){const s={},a=new WeakMap,o=new FinalizationRegistry(S=>delete s[S]);function r(S){h(S.target)}function h(S){S.index!==null&&t.remove(S.index);for(const c in S.attributes)t.remove(S.attributes[c]);S.removeEventListener("dispose",r),delete s[S.id],o.unregister(S);const b=a.get(S);b&&(t.remove(b),a.delete(S)),n.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,e.memory.geometries--}function d(S,b){return s[b.id]!==void 0||(b.addEventListener("dispose",r),s[b.id]=new WeakRef(b),o.register(b,b.id,b),e.memory.geometries++),b}function x(S){const b=S.attributes;for(const c in b)t.update(b[c],i.ARRAY_BUFFER)}function _(S){const b=S.index,c=S.attributes.position;let u=0;if(c===void 0)return;const M=b!==null?b.array.length:c.array.length/3-1,T=c.count>=65535?Bl:Hl,w=new T(Math.ceil(M/3)*6,1),P=w.array;if(b!==null){const m=b.array;u=b.version;for(let A=0,z=0;A<M;A+=3){const I=m[A+0],L=m[A+1],N=m[A+2];P[z++]=I,P[z++]=L,P[z++]=L,P[z++]=N,P[z++]=N,P[z++]=I}}else{u=c.version;for(let m=0,A=0;m<M;m+=3){const z=m+0,I=m+1,L=m+2;P[A++]=z,P[A++]=I,P[A++]=I,P[A++]=L,P[A++]=L,P[A++]=z}}w.version=u;const y=a.get(S);y&&t.remove(y),a.set(S,w)}function f(S){const b=a.get(S);if(b){const c=S.index;c!==null&&b.version<c.version&&_(S)}else _(S);return a.get(S)}function l(){for(const S in s){const b=s[S].deref();b!==void 0&&h(b)}}return{get:d,update:x,getWireframeAttribute:f,dispose:l}}function au(i,t,e){let n;function s(_){n=_}let a,o;function r(_){a=_.type,o=_.bytesPerElement}function h(_,f){i.drawElements(n,f,a,_*o),e.update(f,n,1)}function d(_,f,l){l!==0&&(i.drawElementsInstanced(n,f,a,_*o,l),e.update(f,n,l))}function x(_,f,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,_,0,l);let b=0;for(let c=0;c<l;c++)b+=f[c];e.update(b,n,1)}this.setMode=s,this.setIndex=r,this.render=h,this.renderInstances=d,this.renderMultiDraw=x}function ou(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,o,r){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=r*(a/3);break;case i.LINES:e.lines+=r*(a/2);break;case i.LINE_STRIP:e.lines+=r*(a-1);break;case i.LINE_LOOP:e.lines+=r*a;break;case i.POINTS:e.points+=r*a;break;default:At("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ru(i,t,e){const n=new WeakMap,s=new $t;function a(o,r,h){const d=o.morphTargetInfluences,x=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,_=x!==void 0?x.length:0;let f=n.get(r);if(f===void 0||f.count!==_){let z=function(){m.dispose(),n.delete(r),r.removeEventListener("dispose",z)};f!==void 0&&f.texture.dispose();const l=r.morphAttributes.position!==void 0,S=r.morphAttributes.normal!==void 0,b=r.morphAttributes.color!==void 0,c=r.morphAttributes.position||[],u=r.morphAttributes.normal||[],M=r.morphAttributes.color||[];let T=0;l===!0&&(T=1),S===!0&&(T=2),b===!0&&(T=3);let w=r.attributes.position.count*T,P=1;w>t.maxTextureSize&&(P=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const y=new Float32Array(w*P*4*_),m=new Jo(y,w,P,_);m.type=Xi,m.needsUpdate=!0;const A=T*4;for(let I=0;I<_;I++){const L=c[I],N=u[I],B=M[I],R=w*P*4*I;for(let q=0;q<L.count;q++){const Z=q*A;l===!0&&(s.fromBufferAttribute(L,q),y[R+Z+0]=s.x,y[R+Z+1]=s.y,y[R+Z+2]=s.z,y[R+Z+3]=0),S===!0&&(s.fromBufferAttribute(N,q),y[R+Z+4]=s.x,y[R+Z+5]=s.y,y[R+Z+6]=s.z,y[R+Z+7]=0),b===!0&&(s.fromBufferAttribute(B,q),y[R+Z+8]=s.x,y[R+Z+9]=s.y,y[R+Z+10]=s.z,y[R+Z+11]=B.itemSize===4?s.w:1)}}f={count:_,texture:m,size:new xt(w,P)},n.set(r,f),r.addEventListener("dispose",z)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let l=0;for(let b=0;b<d.length;b++)l+=d[b];const S=r.morphTargetsRelative?1:1-l;h.getUniforms().setValue(i,"morphTargetBaseInfluence",S),h.getUniforms().setValue(i,"morphTargetInfluences",d)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:a}}function lu(i,t,e,n,s){let a=new WeakMap;function o(d){const x=s.render.frame,_=d.geometry,f=t.get(d,_);if(a.get(f)!==x&&(t.update(f),a.set(f,x)),d.isInstancedMesh&&(d.hasEventListener("dispose",h)===!1&&d.addEventListener("dispose",h),a.get(d)!==x&&(e.update(d.instanceMatrix,i.ARRAY_BUFFER),d.instanceColor!==null&&e.update(d.instanceColor,i.ARRAY_BUFFER),a.set(d,x))),d.isSkinnedMesh){const l=d.skeleton;a.get(l)!==x&&(l.update(),a.set(l,x))}return f}function r(){a=new WeakMap}function h(d){const x=d.target;x.removeEventListener("dispose",h),n.releaseStatesOfObject(x),e.remove(x.instanceMatrix),x.instanceColor!==null&&e.remove(x.instanceColor)}return{update:o,dispose:r}}const cu={[rr]:"LINEAR_TONE_MAPPING",[or]:"REINHARD_TONE_MAPPING",[ar]:"CINEON_TONE_MAPPING",[sr]:"ACES_FILMIC_TONE_MAPPING",[nr]:"AGX_TONE_MAPPING",[ir]:"NEUTRAL_TONE_MAPPING",[tr]:"CUSTOM_TONE_MAPPING"};function hu(i,t,e,n,s,a){const o=new xi(t,e,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let r=null,h=null,d=null;const x=new en;x.setAttribute("position",new fs([-1,3,0,-1,-1,0,3,-1,0],3)),x.setAttribute("uv",new fs([0,2,0,0,2,0],2));const _=new pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ae(x,_),l=new ml(-1,1,1,-1,0,1);let S=null,b=null,c=!1,u,M=null,T=[],w=!1;this.setSize=function(P,y){o.setSize(P,y),r!==null&&r.setSize(P,y),h!==null&&h.setSize(P,y);for(let m=0;m<T.length;m++){const A=T[m];A.setSize&&A.setSize(P,y)}},this.setEffects=function(P){T=P,w=T.length>0&&T[0].isRenderPass===!0;const y=o.width,m=o.height;T.length>0&&r===null&&(r=new xi(y,m,{type:Gi,depthBuffer:!1,stencilBuffer:!1}),h=new xi(y,m,{type:Gi,depthBuffer:!1,stencilBuffer:!1}));const A=s===!0&&T.some(z=>z.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&d===null&&(d=new Bn(y,m),a===!0&&(d.format=sn,d.type=Tn)),o.dispose(),o.depthTexture=A?d:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let z=0;z<T.length;z++){const I=T[z];I.setSize&&I.setSize(y,m),A&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(d)}},this.begin=function(P,y){if(c||P.toneMapping===Oi&&T.length===0)return!1;if(M=y,y!==null){const m=y.width,A=y.height;(o.width!==m||o.height!==A)&&this.setSize(m,A)}return w===!1&&P.setRenderTarget(o),u=P.toneMapping,P.toneMapping=Oi,!0},this.hasRenderPass=function(){return w},this.end=function(P,y){P.toneMapping=u,c=!0;let m=o,A=r;for(let z=0;z<T.length;z++){const I=T[z];I.enabled!==!1&&(I.render(P,A,m,y),I.needsSwap!==!1&&(m=A,A=A===r?h:r))}if(S!==P.outputColorSpace||b!==P.toneMapping){S=P.outputColorSpace,b=P.toneMapping,_.defines={},Pt.getTransfer(S)===Mt&&(_.defines.SRGB_TRANSFER="");const z=cu[b];z&&(_.defines[z]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=m.texture,P.setRenderTarget(M),P.render(f,l),M=null,c=!1},this.isCompositing=function(){return c},this.dispose=function(){o.dispose(),r!==null&&r.dispose(),h!==null&&h.dispose(),x.dispose(),_.dispose()}}const fr=new Zl,pr=new Bn(1,1),mr=new Vo(1),gr=new Jo,vr=new Kl,Sr=new $o,fo=[],po=[],mo=new Float32Array(16),go=new Float32Array(9),vo=new Float32Array(4);function En(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=fo[s];if(a===void 0&&(a=new Float32Array(s),fo[s]=a),t!==0){n.toArray(a,0);for(let o=1,r=0;o!==t;++o)r+=e,i[o].toArray(a,r)}return a}function Xt(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Yt(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ss(i,t){let e=po[t];e===void 0&&(e=new Int32Array(t),po[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function du(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function uu(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xt(e,t))return;i.uniform2fv(this.addr,t),Yt(e,t)}}function fu(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xt(e,t))return;i.uniform3fv(this.addr,t),Yt(e,t)}}function pu(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xt(e,t))return;i.uniform4fv(this.addr,t),Yt(e,t)}}function mu(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xt(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Yt(e,t)}else{if(Xt(e,n))return;vo.set(n),i.uniformMatrix2fv(this.addr,!1,vo),Yt(e,n)}}function gu(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xt(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Yt(e,t)}else{if(Xt(e,n))return;go.set(n),i.uniformMatrix3fv(this.addr,!1,go),Yt(e,n)}}function vu(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xt(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Yt(e,t)}else{if(Xt(e,n))return;mo.set(n),i.uniformMatrix4fv(this.addr,!1,mo),Yt(e,n)}}function Su(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _u(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xt(e,t))return;i.uniform2iv(this.addr,t),Yt(e,t)}}function Mu(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xt(e,t))return;i.uniform3iv(this.addr,t),Yt(e,t)}}function xu(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xt(e,t))return;i.uniform4iv(this.addr,t),Yt(e,t)}}function bu(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Au(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xt(e,t))return;i.uniform2uiv(this.addr,t),Yt(e,t)}}function wu(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xt(e,t))return;i.uniform3uiv(this.addr,t),Yt(e,t)}}function Tu(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xt(e,t))return;i.uniform4uiv(this.addr,t),Yt(e,t)}}function _s(i){return i.version===0&&(i.compareFunction=Ho,i.needsUpdate=!0),i}function Eu(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=_s(pr):a=fr,e.setTexture2D(t||a,s)}function yu(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vr,s)}function Pu(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=_s(mr):a=Sr,e.setTextureCube(t||a,s)}function Ru(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gr,s)}function Cu(i){switch(i){case 5126:return du;case 35664:return uu;case 35665:return fu;case 35666:return pu;case 35674:return mu;case 35675:return gu;case 35676:return vu;case 5124:case 35670:return Su;case 35667:case 35671:return _u;case 35668:case 35672:return Mu;case 35669:case 35673:return xu;case 5125:return bu;case 36294:return Au;case 36295:return wu;case 36296:return Tu;case 35678:case 36198:case 36298:case 36306:case 35682:return Eu;case 35679:case 36299:case 36307:return yu;case 35680:case 36300:case 36308:case 36293:return Pu;case 36289:case 36303:case 36311:case 36292:return Ru}}function Lu(i,t){i.uniform1fv(this.addr,t)}function Du(i,t){const e=En(t,this.size,2);i.uniform2fv(this.addr,e)}function Iu(i,t){const e=En(t,this.size,3);i.uniform3fv(this.addr,e)}function Uu(i,t){const e=En(t,this.size,4);i.uniform4fv(this.addr,e)}function Nu(i,t){const e=En(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ku(i,t){const e=En(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Fu(i,t){const e=En(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ou(i,t){i.uniform1iv(this.addr,t)}function Gu(i,t){i.uniform2iv(this.addr,t)}function Bu(i,t){i.uniform3iv(this.addr,t)}function Hu(i,t){i.uniform4iv(this.addr,t)}function zu(i,t){i.uniform1uiv(this.addr,t)}function Vu(i,t){i.uniform2uiv(this.addr,t)}function Wu(i,t){i.uniform3uiv(this.addr,t)}function Xu(i,t){i.uniform4uiv(this.addr,t)}function Yu(i,t,e){const n=this.cache,s=t.length,a=Ss(e,s);Xt(n,a)||(i.uniform1iv(this.addr,a),Yt(n,a));let o;this.type===i.SAMPLER_2D_SHADOW?o=_s(pr):o=fr;for(let r=0;r!==s;++r)e.setTexture2D(t[r]||o,a[r])}function qu(i,t,e){const n=this.cache,s=t.length,a=Ss(e,s);Xt(n,a)||(i.uniform1iv(this.addr,a),Yt(n,a));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||vr,a[o])}function Ku(i,t,e){const n=this.cache,s=t.length,a=Ss(e,s);Xt(n,a)||(i.uniform1iv(this.addr,a),Yt(n,a));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=_s(mr):o=Sr;for(let r=0;r!==s;++r)e.setTextureCube(t[r]||o,a[r])}function Zu(i,t,e){const n=this.cache,s=t.length,a=Ss(e,s);Xt(n,a)||(i.uniform1iv(this.addr,a),Yt(n,a));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||gr,a[o])}function $u(i){switch(i){case 5126:return Lu;case 35664:return Du;case 35665:return Iu;case 35666:return Uu;case 35674:return Nu;case 35675:return ku;case 35676:return Fu;case 5124:case 35670:return Ou;case 35667:case 35671:return Gu;case 35668:case 35672:return Bu;case 35669:case 35673:return Hu;case 5125:return zu;case 36294:return Vu;case 36295:return Wu;case 36296:return Xu;case 35678:case 36198:case 36298:case 36306:case 35682:return Yu;case 35679:case 36299:case 36307:return qu;case 35680:case 36300:case 36308:case 36293:return Ku;case 36289:case 36303:case 36311:case 36292:return Zu}}class Qu{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Cu(e.type)}}class ju{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$u(e.type)}}class Ju{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,o=s.length;a!==o;++a){const r=s[a];r.setValue(t,e[r.id],n)}}}const Us=/(\w+)(\])?(\[|\.)?/g;function So(i,t){i.seq.push(t),i.map[t.id]=t}function ef(i,t,e){const n=i.name,s=n.length;for(Us.lastIndex=0;;){const a=Us.exec(n),o=Us.lastIndex;let r=a[1];const h=a[2]==="]",d=a[3];if(h&&(r=r|0),d===void 0||d==="["&&o+2===s){So(e,d===void 0?new Qu(r,i,t):new ju(r,i,t));break}else{let _=e.map[r];_===void 0&&(_=new Ju(r),So(e,_)),e=_}}}class hs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const r=t.getActiveUniform(e,o),h=t.getUniformLocation(e,r.name);ef(r,h,this)}const s=[],a=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):a.push(o);s.length>0&&(this.seq=s.concat(a))}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,o=e.length;a!==o;++a){const r=e[a],h=n[r.id];h.needsUpdate!==!1&&r.setValue(t,h.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function _o(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const tf=37297;let nf=0;function sf(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let o=s;o<a;o++){const r=o+1;n.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return n.join(`
`)}const Mo=new et;function af(i){Pt._getMatrix(Mo,Pt.workingColorSpace,i);const t=`mat3( ${Mo.elements.map(e=>e.toFixed(4))} )`;switch(Pt.getTransfer(i)){case er:return[t,"LinearTransferOETF"];case Mt:return[t,"sRGBTransferOETF"];default:return ht("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function xo(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+a+`

`+sf(i.getShaderSource(t),r)}else return a}function of(i,t){const e=af(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const rf={[rr]:"Linear",[or]:"Reinhard",[ar]:"Cineon",[sr]:"ACESFilmic",[nr]:"AgX",[ir]:"Neutral",[tr]:"Custom"};function lf(i,t){const e=rf[t];return e===void 0?(ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ts=new U;function cf(){Pt.getLuminanceCoefficients(ts);const i=ts.x.toFixed(4),t=ts.y.toFixed(4),e=ts.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hf(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gn).join(`
`)}function df(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function uf(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),o=a.name;let r=1;a.type===i.FLOAT_MAT2&&(r=2),a.type===i.FLOAT_MAT3&&(r=3),a.type===i.FLOAT_MAT4&&(r=4),e[o]={type:a.type,location:i.getAttribLocation(t,o),locationSize:r}}return e}function Gn(i){return i!==""}function bo(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ao(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ff=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ys(i){return i.replace(ff,pf)}function pf(i,t){const e=Ze[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ys(e)}const mf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wo(i){return i.replace(mf,gf)}function gf(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function To(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const vf={[os]:"SHADOWMAP_TYPE_PCF",[Fn]:"SHADOWMAP_TYPE_VSM"};function Sf(i){return vf[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const _f={[zn]:"ENVMAP_MODE_REFRACTION"};function Mf(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":_f[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const xf={[ql]:"ENVMAP_BLENDING_MULTIPLY",[Yl]:"ENVMAP_BLENDING_MIX",[Xl]:"ENVMAP_BLENDING_ADD"};function bf(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":xf[i.combine]||"ENVMAP_BLENDING_NONE"}function Af(i,t,e,n){const s=i.getContext(),a=e.defines;let o=e.vertexShader,r=e.fragmentShader;const h=Sf(e),d=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",x=Mf(e),_=bf(e),f=hf(e),l=df(a),S=s.createProgram();let b,c,u=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,l].filter(Gn).join(`
`),b.length>0&&(b+=`
`),c=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,l].filter(Gn).join(`
`),c.length>0&&(c+=`
`)):(b=[To(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,l,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+x:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gn).join(`
`),c=[To(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,l,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+x:"",e.envMap?"#define "+_:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?Ze.tonemapping_pars_fragment:"",e.toneMapping!==Oi?lf("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,of("linearToOutputTexel",e.outputColorSpace),cf(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gn).join(`
`)),o=Ys(o),o=bo(o,e),o=Ao(o,e),r=Ys(r),r=bo(r,e),r=Ao(r,e),o=wo(o),r=wo(r),e.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,c=["#define varying in",e.glslVersion===ro?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ro?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);const M=u+b+o,T=u+c+r,w=_o(s,s.VERTEX_SHADER,M),P=_o(s,s.FRAGMENT_SHADER,T);s.attachShader(S,w),s.attachShader(S,P),e.index0AttributeName!==void 0?s.bindAttribLocation(S,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function y(I){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(S)||"",N=s.getShaderInfoLog(w)||"",B=s.getShaderInfoLog(P)||"",R=L.trim(),q=N.trim(),Z=B.trim();let X=!0,ae=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,w,P);else{const Q=xo(s,w,"vertex"),H=xo(s,P,"fragment");At("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+R+`
`+Q+`
`+H)}else R!==""?ht("WebGLProgram: Program Info Log:",R):(q===""||Z==="")&&(ae=!1);ae&&(I.diagnostics={runnable:X,programLog:R,vertexShader:{log:q,prefix:b},fragmentShader:{log:Z,prefix:c}})}s.deleteShader(w),s.deleteShader(P),m=new hs(s,S),A=uf(s,S)}let m;this.getUniforms=function(){return m===void 0&&y(this),m};let A;this.getAttributes=function(){return A===void 0&&y(this),A};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(S,tf)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nf++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=w,this.fragmentShader=P,this}let wf=0;class Tf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ef(t),e.set(t,n)),n}}class Ef{constructor(t){this.id=wf++,this.code=t,this.usedTimes=0}}function yf(i){return i===wn||i===Ws||i===Xs}function Pf(i,t,e,n,s,a){const o=new zl,r=new Tf,h=new Set,d=[],x=new Map,_=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function l(m){return h.add(m),m===0?"uv":`uv${m}`}function S(m,A,z,I,L,N){const B=I.fog,R=L.geometry,q=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?I.environment:null,Z=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,X=t.get(m.envMap||q,Z),ae=f[m.type];let Q=n.precision;m.precision!==null&&(Q=n.getMaxPrecision(m.precision),Q!==m.precision&&ht("WebGLProgram.getParameters:",m.precision,"not supported, using",Q,"instead."));const H=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,ie=H!==void 0?H.length:0;let ue=0;R.morphAttributes.position!==void 0&&(ue=1),R.morphAttributes.normal!==void 0&&(ue=2),R.morphAttributes.color!==void 0&&(ue=3);let Ee,V,j,se;if(ae){const be=Pi[ae];Ee=be.vertexShader,V=be.fragmentShader}else{Ee=m.vertexShader,V=m.fragmentShader;const be=r.getVertexShaderStage(m),nt=r.getFragmentShaderStage(m);r.update(m,be,nt),j=be.id,se=nt.id}const xe=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Ne=L.isInstancedMesh===!0,rt=L.isBatchedMesh===!0,Be=!!m.map,dt=!!m.matcap,at=!!X,$e=at&&X.isPMREMTexture===!0,Ot=!!m.aoMap,Rt=!!m.lightMap,Qt=!!m.bumpMap&&m.wireframe===!1,ft=!!m.normalMap,ti=!!m.displacementMap,Gt=!!m.emissiveMap,wt=!!m.metalnessMap,jt=!!m.roughnessMap,Jt=m.anisotropy>0,k=m.clearcoat>0,qt=m.diffuseRoughness>0,st=m.dispersion>0,We=m.retroreflectivity>0,Me=m.iridescence>0,bt=m.sheen>0,Pe=m.transmission>0,Ve=Jt&&!!m.anisotropyMap,E=k&&!!m.clearcoatMap,g=k&&!!m.clearcoatNormalMap,F=k&&!!m.clearcoatRoughnessMap,re=qt&&!!m.diffuseRoughnessMap,ne=Me&&!!m.iridescenceMap,fe=Me&&!!m.iridescenceThicknessMap,me=bt&&!!m.sheenColorMap,J=bt&&!!m.sheenRoughnessMap,ee=!!m.specularMap,ge=!!m.specularColorMap,C=!!m.specularIntensityMap,te=Pe&&!!m.transmissionMap,Y=Pe&&!!m.thicknessMap,ve=!!m.gradientMap,he=!!m.alphaMap,pe=m.alphaTest>0,Le=!!m.alphaHash,Ye=!!m.extensions;let ce=Oi;m.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(ce=i.toneMapping);const ke=$e?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Xe={shaderID:ae,shaderType:m.type,shaderName:m.name,vertexShader:Ee,fragmentShader:V,defines:m.defines,customVertexShaderID:j,customFragmentShaderID:se,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:Q,batching:rt,batchingColor:rt&&L._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&L.instanceColor!==null,instancingMorph:Ne&&L.morphTexture!==null,outputColorSpace:xe===null?i.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:Pt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Be,matcap:dt,envMap:at,envMapMode:at&&X.mapping,envMapPMREM:$e,envMapMaxLod:$e?ke.length-1:null,envMapSize:$e?ke[0].width:null,aoMap:Ot,lightMap:Rt,bumpMap:Qt,normalMap:ft,displacementMap:ti,emissiveMap:Gt,normalMapObjectSpace:ft&&m.normalMapType===Dl,normalMapTangentSpace:ft&&m.normalMapType===Ra,packedNormalMap:ft&&m.normalMapType===Ra&&yf(m.normalMap.format),metalnessMap:wt,roughnessMap:jt,anisotropy:Jt,anisotropyMap:Ve,clearcoat:k,clearcoatMap:E,clearcoatNormalMap:g,clearcoatRoughnessMap:F,diffuseRoughness:qt,diffuseRoughnessMap:re,dispersion:st,retroreflection:We,iridescence:Me,iridescenceMap:ne,iridescenceThicknessMap:fe,sheen:bt,sheenColorMap:me,sheenRoughnessMap:J,specularMap:ee,specularColorMap:ge,specularIntensityMap:C,transmission:Pe,transmissionMap:te,thicknessMap:Y,gradientMap:ve,opaque:m.transparent===!1&&m.blending===ls&&m.alphaToCoverage===!1,alphaMap:he,alphaTest:pe,alphaHash:Le,combine:m.combine,mapUv:Be&&l(m.map.channel),aoMapUv:Ot&&l(m.aoMap.channel),lightMapUv:Rt&&l(m.lightMap.channel),bumpMapUv:Qt&&l(m.bumpMap.channel),normalMapUv:ft&&l(m.normalMap.channel),displacementMapUv:ti&&l(m.displacementMap.channel),emissiveMapUv:Gt&&l(m.emissiveMap.channel),metalnessMapUv:wt&&l(m.metalnessMap.channel),roughnessMapUv:jt&&l(m.roughnessMap.channel),anisotropyMapUv:Ve&&l(m.anisotropyMap.channel),clearcoatMapUv:E&&l(m.clearcoatMap.channel),clearcoatNormalMapUv:g&&l(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&l(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&l(m.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&l(m.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&l(m.iridescenceThicknessMap.channel),sheenColorMapUv:me&&l(m.sheenColorMap.channel),sheenRoughnessMapUv:J&&l(m.sheenRoughnessMap.channel),specularMapUv:ee&&l(m.specularMap.channel),specularColorMapUv:ge&&l(m.specularColorMap.channel),specularIntensityMapUv:C&&l(m.specularIntensityMap.channel),transmissionMapUv:te&&l(m.transmissionMap.channel),thicknessMapUv:Y&&l(m.thicknessMap.channel),alphaMapUv:he&&l(m.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(ft||Jt),vertexNormals:!!R.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!R.attributes.uv&&(Be||he),fog:!!B,useFog:m.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||R.attributes.normal===void 0&&ft===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Se,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:ue,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:N.filter(be=>be.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:Be&&m.map.isVideoTexture===!0&&Pt.getTransfer(m.map.colorSpace)===Mt,decodeVideoTextureEmissive:Gt&&m.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(m.emissiveMap.colorSpace)===Mt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Fi,flipSided:m.side===ui,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ye&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&m.extensions.multiDraw===!0||rt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Xe.vertexUv1s=h.has(1),Xe.vertexUv2s=h.has(2),Xe.vertexUv3s=h.has(3),h.clear(),Xe}function b(m){const A=[];if(m.shaderID?A.push(m.shaderID):(A.push(m.customVertexShaderID),A.push(m.customFragmentShaderID)),m.defines!==void 0)for(const z in m.defines)A.push(z),A.push(m.defines[z]);return m.isRawShaderMaterial===!1&&(c(A,m),u(A,m),A.push(i.outputColorSpace)),A.push(m.customProgramCacheKey),A.join()}function c(m,A){m.push(A.precision),m.push(A.outputColorSpace),m.push(A.envMapMode),m.push(A.envMapPMREM),m.push(A.envMapMaxLod),m.push(A.envMapSize),m.push(A.mapUv),m.push(A.alphaMapUv),m.push(A.lightMapUv),m.push(A.aoMapUv),m.push(A.bumpMapUv),m.push(A.normalMapUv),m.push(A.displacementMapUv),m.push(A.emissiveMapUv),m.push(A.metalnessMapUv),m.push(A.roughnessMapUv),m.push(A.anisotropyMapUv),m.push(A.clearcoatMapUv),m.push(A.clearcoatNormalMapUv),m.push(A.clearcoatRoughnessMapUv),m.push(A.diffuseRoughnessMapUv),m.push(A.iridescenceMapUv),m.push(A.iridescenceThicknessMapUv),m.push(A.sheenColorMapUv),m.push(A.sheenRoughnessMapUv),m.push(A.specularMapUv),m.push(A.specularColorMapUv),m.push(A.specularIntensityMapUv),m.push(A.transmissionMapUv),m.push(A.thicknessMapUv),m.push(A.combine),m.push(A.fogExp2),m.push(A.sizeAttenuation),m.push(A.morphTargetsCount),m.push(A.numSunLights),m.push(A.numDirLights),m.push(A.numPointLights),m.push(A.numSpotLights),m.push(A.numSpotLightMaps),m.push(A.numHemiLights),m.push(A.numRectAreaLights),m.push(A.numSunLightShadows),m.push(A.numDirLightShadows),m.push(A.numPointLightShadows),m.push(A.numSpotLightShadows),m.push(A.numSpotLightShadowsWithMaps),m.push(A.numLightProbes),m.push(A.numLightProbeGrids),m.push(A.shadowMapType),m.push(A.toneMapping),m.push(A.numClippingPlanes),m.push(A.numClipIntersection),m.push(A.depthPacking)}function u(m,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function M(m){const A=f[m.type];let z;if(A){const I=Pi[A];z=Ll.clone(I.uniforms)}else z=m.uniforms;return z}function T(m,A){let z=x.get(A);return z!==void 0?++z.usedTimes:(z=new Af(i,A,m,s),d.push(z),x.set(A,z)),z}function w(m){if(--m.usedTimes===0){const A=d.indexOf(m);d[A]=d[d.length-1],d.pop(),x.delete(m.cacheKey),m.destroy()}}function P(m){r.remove(m)}function y(){r.dispose()}return{getParameters:S,getProgramCacheKey:b,getUniforms:M,acquireProgram:T,releaseProgram:w,releaseShaderCache:P,programs:d,dispose:y}}function Rf(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let r=i.get(o);return r===void 0&&(r={},i.set(o,r)),r}function n(o){i.delete(o)}function s(o,r,h){i.get(o)[r]=h}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function Cf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Eo(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yo(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let l=0;return f.isInstancedMesh&&(l+=2),f.isSkinnedMesh&&(l+=1),l}function r(f,l,S,b,c,u){let M=i[t];return M===void 0?(M={id:f.id,object:f,geometry:l,material:S,materialVariant:o(f),groupOrder:b,renderOrder:f.renderOrder,z:c,group:u},i[t]=M):(M.id=f.id,M.object=f,M.geometry=l,M.material=S,M.materialVariant=o(f),M.groupOrder=b,M.renderOrder=f.renderOrder,M.z=c,M.group=u),t++,M}function h(f,l,S,b,c,u,M){M.reversedDepth===!0&&(c=-c);const T=r(f,l,S,b,c,u);S.transmission>0?n.push(T):S.transparent===!0?s.push(T):e.push(T)}function d(f,l,S,b,c,u){const M=r(f,l,S,b,c,u);S.transmission>0?n.unshift(M):S.transparent===!0?s.unshift(M):e.unshift(M)}function x(f,l){e.length>1&&e.sort(f||Cf),n.length>1&&n.sort(l||Eo),s.length>1&&s.sort(l||Eo)}function _(){for(let f=t,l=i.length;f<l;f++){const S=i[f];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:h,unshift:d,finish:_,sort:x}}function Lf(){let i=new WeakMap;function t(n,s){const a=i.get(n);let o;return a===void 0?(o=new yo,i.set(n,[o])):s>=a.length?(o=new yo,a.push(o)):o=a[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Df(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Ue};break;case"SpotLight":e={position:new U,direction:new U,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":e={color:new Ue,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function If(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Uf=0;function Nf(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function kf(i){const t=new Df,e=If(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new U);const s=new U,a=new li,o=new li;function r(d){let x=0,_=0,f=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let l=0,S=0,b=0,c=0,u=0,M=0,T=0,w=0,P=0,y=0,m=0,A=0,z=0,I=0;d.sort(Nf);for(let N=0,B=d.length;N<B;N++){const R=d[N],q=R.color,Z=R.intensity,X=R.distance;let ae=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===wn?ae=R.shadow.map.texture:ae=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)x+=q.r*Z,_+=q.g*Z,f+=q.b*Z;else if(R.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(R.sh.coefficients[Q],Z);I++}else if(R.isSunLight){const Q=t.get(R);if(Q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const H=R.shadow,ie=e.get(R);ie.shadowIntensity=H.intensity,ie.shadowBias=H.bias,ie.shadowNormalBias=H.normalBias,ie.shadowRadius=H.radius,ie.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[S]=ie,n.sunShadowMap[S]=ae;const ue=H.getViewportCount();for(let Ee=0;Ee<ue;Ee++)n.sunShadowMatrix[b+Ee]=H.getMatrix(Ee),n.sunShadowCascade[b+Ee]=H._cascadeData[Ee];b+=ue,S++}n.sun[l]=Q,l++}else if(R.isDirectionalLight){const Q=t.get(R);if(Q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const H=R.shadow,ie=e.get(R);ie.shadowIntensity=H.intensity,ie.shadowBias=H.bias,ie.shadowNormalBias=H.normalBias,ie.shadowRadius=H.radius,ie.shadowMapSize=H.mapSize,n.directionalShadow[c]=ie,n.directionalShadowMap[c]=ae,n.directionalShadowMatrix[c]=R.shadow.matrix,P++}n.directional[c]=Q,c++}else if(R.isSpotLight){const Q=t.get(R);Q.position.setFromMatrixPosition(R.matrixWorld),Q.color.copy(q).multiplyScalar(Z),Q.distance=X,Q.coneCos=Math.cos(R.angle),Q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Q.decay=R.decay,n.spot[M]=Q;const H=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,H.updateMatrices(R),R.castShadow&&z++),n.spotLightMatrix[M]=H.matrix,R.castShadow){const ie=e.get(R);ie.shadowIntensity=H.intensity,ie.shadowBias=H.bias,ie.shadowNormalBias=H.normalBias,ie.shadowRadius=H.radius,ie.shadowMapSize=H.mapSize,n.spotShadow[M]=ie,n.spotShadowMap[M]=ae,m++}M++}else if(R.isRectAreaLight){const Q=t.get(R);Q.color.copy(q).multiplyScalar(Z),Q.halfWidth.set(R.width*.5,0,0),Q.halfHeight.set(0,R.height*.5,0),n.rectArea[T]=Q,T++}else if(R.isPointLight){const Q=t.get(R);if(Q.color.copy(R.color).multiplyScalar(R.intensity),Q.distance=R.distance,Q.decay=R.decay,R.castShadow){const H=R.shadow,ie=e.get(R);ie.shadowIntensity=H.intensity,ie.shadowBias=H.bias,ie.shadowNormalBias=H.normalBias,ie.shadowRadius=H.radius,ie.shadowMapSize=H.mapSize,ie.shadowCameraNear=H.camera.near,ie.shadowCameraFar=H.camera.far,n.pointShadow[u]=ie,n.pointShadowMap[u]=ae,n.pointShadowMatrix[u]=R.shadow.matrix,y++}n.point[u]=Q,u++}else if(R.isHemisphereLight){const Q=t.get(R);Q.skyColor.copy(R.color).multiplyScalar(Z),Q.groundColor.copy(R.groundColor).multiplyScalar(Z),n.hemi[w]=Q,w++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=x,n.ambient[1]=_,n.ambient[2]=f;const L=n.hash;(L.sunLength!==l||L.directionalLength!==c||L.pointLength!==u||L.spotLength!==M||L.rectAreaLength!==T||L.hemiLength!==w||L.numSunShadows!==S||L.numDirectionalShadows!==P||L.numPointShadows!==y||L.numSpotShadows!==m||L.numSpotMaps!==A||L.numLightProbes!==I)&&(n.sun.length=l,n.directional.length=c,n.spot.length=M,n.rectArea.length=T,n.point.length=u,n.hemi.length=w,n.sunShadow.length=S,n.sunShadowMap.length=S,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+A-z,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=z,n.numLightProbes=I,L.sunLength=l,L.directionalLength=c,L.pointLength=u,L.spotLength=M,L.rectAreaLength=T,L.hemiLength=w,L.numSunShadows=S,L.numDirectionalShadows=P,L.numPointShadows=y,L.numSpotShadows=m,L.numSpotMaps=A,L.numLightProbes=I,n.version=Uf++)}function h(d,x){let _=0,f=0,l=0,S=0,b=0,c=0;const u=x.matrixWorldInverse;for(let M=0,T=d.length;M<T;M++){const w=d[M];if(w.isSunLight){const P=n.sun[_];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(u),_++}else if(w.isDirectionalLight){const P=n.directional[f];P.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(u),f++}else if(w.isSpotLight){const P=n.spot[S];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(u),P.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(u),S++}else if(w.isRectAreaLight){const P=n.rectArea[b];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(u),o.identity(),a.copy(w.matrixWorld),a.premultiply(u),o.extractRotation(a),P.halfWidth.set(w.width*.5,0,0),P.halfHeight.set(0,w.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),b++}else if(w.isPointLight){const P=n.point[l];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(u),l++}else if(w.isHemisphereLight){const P=n.hemi[c];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(u),c++}}}return{setup:r,setupView:h,state:n}}function Po(i){const t=new kf(i),e=[],n=[],s=[];function a(_){x.camera=_,e.length=0,n.length=0,s.length=0}function o(_){_.isLightProbeGrid?s.push(_):e.push(_)}function r(_){n.push(_)}function h(){t.setup(e),s.sort((_,f)=>_.priority-f.priority||_.id-f.id)}function d(_){t.setupView(e,_)}const x={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:x,setupLights:h,setupLightsView:d,pushLight:o,pushShadow:r}}function Ff(i){let t=new WeakMap;function e(s,a=0){const o=t.get(s);let r;return o===void 0?(r=new Po(i),t.set(s,[r])):a>=o.length?(r=new Po(i),o.push(r)):r=o[a],r}function n(){t=new WeakMap}return{get:e,dispose:n}}const Of=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gf=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Bf=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Hf=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Ro=new li,Nn=new U,Ns=new U;function zf(i,t,e){let n=new Oo;const s=new xt,a=new xt,o=new $t,r=new dl,h=new ul,d={},x=e.maxTextureSize,_={[rn]:ui,[ui]:rn,[Fi]:Fi},f=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:Of,fragmentShader:Gf}),l=f.clone();l.defines.HORIZONTAL_PASS=1;const S=new en;S.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new Ae(S,f),c=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=os;let u=this.type;this.render=function(y,m,A){if(c.enabled===!1||c.autoUpdate===!1&&c.needsUpdate===!1||y.length===0)return;this.type===fl&&(ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=os);const z=i.getRenderTarget(),I=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(bn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const B=u!==this.type;B&&m.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(q=>q.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,q=y.length;R<q;R++){const Z=y[R],X=Z.shadow;if(X===void 0){ht("WebGLShadowMap:",Z,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const ae=X.getFrameExtents();s.multiply(ae),a.copy(X.mapSize),(s.x>x||s.y>x)&&(s.x>x&&(a.x=Math.floor(x/ae.x),s.x=a.x*ae.x,X.mapSize.x=a.x),s.y>x&&(a.y=Math.floor(x/ae.y),s.y=a.y*ae.y,X.mapSize.y=a.y));const Q=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Q,X.map===null||B===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Fn){if(Z.isPointLight){ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new xi(s.x,s.y,{format:wn,type:Gi,minFilter:vi,magFilter:vi,generateMipmaps:!1}),X.map.texture.name=Z.name+".shadowMap",X.map.depthTexture=new Bn(s.x,s.y,Xi),X.map.depthTexture.name=Z.name+".shadowMapDepth",X.map.depthTexture.format=Hn,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=nn,X.map.depthTexture.magFilter=nn}else Z.isPointLight?(X.map=new Zs(s.x),X.map.depthTexture=new Vo(s.x,ln)):(X.map=new xi(s.x,s.y),X.map.depthTexture=new Bn(s.x,s.y,ln)),X.map.depthTexture.name=Z.name+".shadowMap",X.map.depthTexture.format=Hn,this.type===os?(X.map.depthTexture.compareFunction=Q?Go:Bo,X.map.depthTexture.minFilter=vi,X.map.depthTexture.magFilter=vi):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=nn,X.map.depthTexture.magFilter=nn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);const H=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Z.isPointLight!==!0&&X.updateMatrices(Z,A);const ie=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:A.layers;for(let ue=0;ue<H;ue++){const Ee=X.getCamera(ue);if(Z.isPointLight){const V=X.camera,j=X.matrix,se=Z.distance||V.far;se!==V.far&&(V.far=se,V.updateProjectionMatrix()),Nn.setFromMatrixPosition(Z.matrixWorld),V.position.copy(Nn),Ns.copy(V.position),Ns.add(Bf[ue]),V.up.copy(Hf[ue]),V.lookAt(Ns),V.updateMatrixWorld(),j.makeTranslation(-Nn.x,-Nn.y,-Nn.z),Ro.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Ro,V.coordinateSystem,V.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,ue),i.clear();else{ue===0&&(i.setRenderTarget(X.map),i.clear());const V=X.getViewport(ue);o.set(a.x*V.x,a.y*V.y,a.x*V.z,a.y*V.w),N.viewport(o)}n=X.getFrustum(ue),w(m,A,Ee,Z,ie,this.type)}X.isPointLightShadow!==!0&&this.type===Fn&&M(X,A),X.needsUpdate=!1}u=this.type,c.needsUpdate=!1,i.setRenderTarget(z,I,L)};function M(y,m){const A=t.update(b);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,l.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,l.needsUpdate=!0),y.mapPass===null?y.mapPass=new xi(s.x,s.y,{format:wn,type:Gi}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(m,null,A,f,b,null),l.uniforms.shadow_pass.value=y.mapPass.texture,l.uniforms.resolution.value.set(y.map.width,y.map.height),l.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(m,null,A,l,b,null)}function T(y,m,A,z){let I=null;const L=A.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)I=L;else if(I=A.isPointLight===!0?h:r,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){const N=I.uuid,B=m.uuid;let R=d[N];R===void 0&&(R={},d[N]=R);let q=R[B];q===void 0&&(q=I.clone(),R[B]=q,m.addEventListener("dispose",P)),I=q}if(I.visible=m.visible,I.wireframe=m.wireframe,z===Fn?I.side=m.shadowSide!==null?m.shadowSide:m.side:I.side=m.shadowSide!==null?m.shadowSide:_[m.side],I.alphaMap=m.alphaMap,I.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,I.map=m.map,I.clipShadows=m.clipShadows,I.clippingPlanes=m.clippingPlanes,I.clipIntersection=m.clipIntersection,I.displacementMap=m.displacementMap,I.displacementScale=m.displacementScale,I.displacementBias=m.displacementBias,I.wireframeLinewidth=m.wireframeLinewidth,I.linewidth=m.linewidth,A.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const N=i.properties.get(I);N.light=A}return I}function w(y,m,A,z,I,L){if(y.visible===!1)return;if(y.layers.test(I)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&L===Fn)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,y.matrixWorld);const R=t.update(y),q=y.material;if(Array.isArray(q)){const Z=R.groups;for(let X=0,ae=Z.length;X<ae;X++){const Q=Z[X],H=q[Q.materialIndex];if(H&&H.visible){const ie=T(y,H,z,L);y.onBeforeShadow(i,y,m,A,R,ie,Q),i.renderBufferDirect(A,null,R,ie,y,Q),y.onAfterShadow(i,y,m,A,R,ie,Q)}}}else if(q.visible){const Z=T(y,q,z,L);y.onBeforeShadow(i,y,m,A,R,Z,null),i.renderBufferDirect(A,null,R,Z,y,null),y.onAfterShadow(i,y,m,A,R,Z,null)}}const B=y.children;for(let R=0,q=B.length;R<q;R++)w(B[R],m,A,z,I,L)}function P(y){y.target.removeEventListener("dispose",P);for(const A in d){const z=d[A],I=y.target.uuid;I in z&&(z[I].dispose(),delete z[I])}}}function Vf(i,t){function e(){let C=!1;const te=new $t;let Y=null;const ve=new $t(0,0,0,0);return{setMask:function(he){Y!==he&&!C&&(i.colorMask(he,he,he,he),Y=he)},setLocked:function(he){C=he},setClear:function(he,pe,Le,Ye,ce){ce===!0&&(he*=Ye,pe*=Ye,Le*=Ye),te.set(he,pe,Le,Ye),ve.equals(te)===!1&&(i.clearColor(he,pe,Le,Ye),ve.copy(te))},reset:function(){C=!1,Y=null,ve.set(-1,0,0,0)}}}function n(){let C=!1,te=!1,Y=null,ve=null,he=null;return{setReversed:function(pe){if(te!==pe){const Le=t.get("EXT_clip_control");pe?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),te=pe;const Ye=he;he=null,this.setClear(Ye)}},getReversed:function(){return te},setTest:function(pe){pe?Se(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(pe){Y!==pe&&!C&&(i.depthMask(pe),Y=pe)},setFunc:function(pe){if(te&&(pe=$l[pe]),ve!==pe){switch(pe){case yl:i.depthFunc(i.NEVER);break;case El:i.depthFunc(i.ALWAYS);break;case Tl:i.depthFunc(i.LESS);break;case wa:i.depthFunc(i.LEQUAL);break;case wl:i.depthFunc(i.EQUAL);break;case Al:i.depthFunc(i.GEQUAL);break;case bl:i.depthFunc(i.GREATER);break;case xl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=pe}},setLocked:function(pe){C=pe},setClear:function(pe){he!==pe&&(he=pe,te&&(pe=1-pe),i.clearDepth(pe))},reset:function(){C=!1,Y=null,ve=null,he=null,te=!1}}}function s(){let C=!1,te=null,Y=null,ve=null,he=null,pe=null,Le=null,Ye=null,ce=null;return{setTest:function(ke){C||(ke?Se(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(ke){te!==ke&&!C&&(i.stencilMask(ke),te=ke)},setFunc:function(ke,Xe,be){(Y!==ke||ve!==Xe||he!==be)&&(i.stencilFunc(ke,Xe,be),Y=ke,ve=Xe,he=be)},setOp:function(ke,Xe,be){(pe!==ke||Le!==Xe||Ye!==be)&&(i.stencilOp(ke,Xe,be),pe=ke,Le=Xe,Ye=be)},setLocked:function(ke){C=ke},setClear:function(ke){ce!==ke&&(i.clearStencil(ke),ce=ke)},reset:function(){C=!1,te=null,Y=null,ve=null,he=null,pe=null,Le=null,Ye=null,ce=null}}}const a=new e,o=new n,r=new s;let h={};const d=new WeakMap;let x={},_={},f={},l=new WeakMap,S=[],b=null,c=!1,u=null,M=null,T=null,w=null,P=null,y=null,m=null,A=new Ue(0,0,0),z=0,I=!1,L=null,N=null,B=null,R=null,q=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,ae=0;const Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(Q)[1]),X=ae>=1):Q.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),X=ae>=2);let H=null,ie={};const ue=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),V=new $t().fromArray(ue),j=new $t().fromArray(Ee);function se(C,te,Y,ve){const he=new Uint8Array(4),pe=i.createTexture();i.bindTexture(C,pe),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<Y;Le++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(te+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return pe}const xe={};xe[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),xe[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xe[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),r.setClear(0),Se(i.DEPTH_TEST),o.setFunc(wa),Qt(!1),ft(Ta),Se(i.CULL_FACE),Ot(bn);function Se(C){x[C]!==!0&&(i.enable(C),x[C]=!0)}function Ne(C){x[C]!==!1&&(i.disable(C),x[C]=!1)}function rt(C,te){return f[C]!==te?(i.bindFramebuffer(C,te),f[C]=te,C===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=te),C===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=te),!0):!1}function Be(C,te){let Y=S,ve=!1;if(C){Y=l.get(te),Y===void 0&&(Y=[],l.set(te,Y));const he=C.textures;if(Y.length!==he.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Le=he.length;pe<Le;pe++)Y[pe]=i.COLOR_ATTACHMENT0+pe;Y.length=he.length,ve=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,ve=!0);ve&&i.drawBuffers(Y)}function dt(C){return b!==C?(i.useProgram(C),b=C,!0):!1}const at={[Un]:i.FUNC_ADD,[zr]:i.FUNC_SUBTRACT,[Hr]:i.FUNC_REVERSE_SUBTRACT};at[Ql]=i.MIN,at[jl]=i.MAX;const $e={[nl]:i.ZERO,[il]:i.ONE,[tl]:i.SRC_COLOR,[el]:i.SRC_ALPHA,[Jr]:i.SRC_ALPHA_SATURATE,[jr]:i.DST_COLOR,[Qr]:i.DST_ALPHA,[$r]:i.ONE_MINUS_SRC_COLOR,[Zr]:i.ONE_MINUS_SRC_ALPHA,[Kr]:i.ONE_MINUS_DST_COLOR,[qr]:i.ONE_MINUS_DST_ALPHA,[Yr]:i.CONSTANT_COLOR,[Xr]:i.ONE_MINUS_CONSTANT_COLOR,[Wr]:i.CONSTANT_ALPHA,[Vr]:i.ONE_MINUS_CONSTANT_ALPHA};function Ot(C,te,Y,ve,he,pe,Le,Ye,ce,ke){if(C===bn){c===!0&&(Ne(i.BLEND),c=!1);return}if(c===!1&&(Se(i.BLEND),c=!0),C!==Cl){if(C!==u||ke!==I){if((M!==Un||P!==Un)&&(i.blendEquation(i.FUNC_ADD),M=Un,P=Un),ke)switch(C){case ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pa:i.blendFunc(i.ONE,i.ONE);break;case ya:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ea:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:At("WebGLState: Invalid blending: ",C);break}else switch(C){case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ya:At("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ea:At("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:At("WebGLState: Invalid blending: ",C);break}T=null,w=null,y=null,m=null,A.set(0,0,0),z=0,u=C,I=ke}return}he=he||te,pe=pe||Y,Le=Le||ve,(te!==M||he!==P)&&(i.blendEquationSeparate(at[te],at[he]),M=te,P=he),(Y!==T||ve!==w||pe!==y||Le!==m)&&(i.blendFuncSeparate($e[Y],$e[ve],$e[pe],$e[Le]),T=Y,w=ve,y=pe,m=Le),(Ye.equals(A)===!1||ce!==z)&&(i.blendColor(Ye.r,Ye.g,Ye.b,ce),A.copy(Ye),z=ce),u=C,I=!1}function Rt(C,te){C.side===Fi?Ne(i.CULL_FACE):Se(i.CULL_FACE);let Y=C.side===ui;te&&(Y=!Y),Qt(Y),C.blending===ls&&C.transparent===!1?Ot(bn):Ot(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),a.setMask(C.colorWrite);const ve=C.stencilWrite;r.setTest(ve),ve&&(r.setMask(C.stencilWriteMask),r.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),r.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Gt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?Se(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(C){L!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),L=C)}function ft(C){C!==Pl?(Se(i.CULL_FACE),C!==N&&(C===Ta?i.cullFace(i.BACK):C===Rl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),N=C}function ti(C){C!==B&&(X&&i.lineWidth(C),B=C)}function Gt(C,te,Y){C?(Se(i.POLYGON_OFFSET_FILL),(R!==te||q!==Y)&&(R=te,q=Y,o.getReversed()&&(te=-te,Y=-Y),i.polygonOffset(te,Y))):Ne(i.POLYGON_OFFSET_FILL)}function wt(C){C?Se(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function jt(C){C===void 0&&(C=i.TEXTURE0+Z-1),H!==C&&(i.activeTexture(C),H=C)}function Jt(C,te,Y){Y===void 0&&(H===null?Y=i.TEXTURE0+Z-1:Y=H);let ve=ie[Y];ve===void 0&&(ve={type:void 0,texture:void 0},ie[Y]=ve),(ve.type!==C||ve.texture!==te)&&(H!==Y&&(i.activeTexture(Y),H=Y),i.bindTexture(C,te||xe[C]),ve.type=C,ve.texture=te)}function k(){const C=ie[H];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function qt(){try{i.compressedTexImage2D(...arguments)}catch(C){At("WebGLState:",C)}}function st(){try{i.compressedTexImage3D(...arguments)}catch(C){At("WebGLState:",C)}}function We(){try{i.texSubImage2D(...arguments)}catch(C){At("WebGLState:",C)}}function Me(){try{i.texSubImage3D(...arguments)}catch(C){At("WebGLState:",C)}}function bt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){At("WebGLState:",C)}}function Pe(){try{i.compressedTexSubImage3D(...arguments)}catch(C){At("WebGLState:",C)}}function Ve(){try{i.texStorage2D(...arguments)}catch(C){At("WebGLState:",C)}}function E(){try{i.texStorage3D(...arguments)}catch(C){At("WebGLState:",C)}}function g(){try{i.texImage2D(...arguments)}catch(C){At("WebGLState:",C)}}function F(){try{i.texImage3D(...arguments)}catch(C){At("WebGLState:",C)}}function re(C){return _[C]!==void 0?_[C]:i.getParameter(C)}function ne(C,te){_[C]!==te&&(i.pixelStorei(C,te),_[C]=te)}function fe(C){V.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),V.copy(C))}function me(C){j.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),j.copy(C))}function J(C,te){let Y=d.get(te);Y===void 0&&(Y=new WeakMap,d.set(te,Y));let ve=Y.get(C);ve===void 0&&(ve=i.getUniformBlockIndex(te,C.name),i.uniformBlockBinding(te,ve,ve),Y.set(C,ve))}function ee(C,te,Y){const he=d.get(te).get(C);h[he]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,he,Y),h[he]=Y)}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),x={},_={},H=null,ie={},f={},h={},l=new WeakMap,S=[],b=null,c=!1,u=null,M=null,T=null,w=null,P=null,y=null,m=null,A=new Ue(0,0,0),z=0,I=!1,L=null,N=null,B=null,R=null,q=null,V.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),a.reset(),o.reset(),r.reset()}return{buffers:{color:a,depth:o,stencil:r},enable:Se,disable:Ne,bindFramebuffer:rt,drawBuffers:Be,useProgram:dt,setBlending:Ot,setMaterial:Rt,setFlipSided:Qt,setCullFace:ft,setLineWidth:ti,setPolygonOffset:Gt,setScissorTest:wt,activeTexture:jt,bindTexture:Jt,unbindTexture:k,compressedTexImage2D:qt,compressedTexImage3D:st,texImage2D:g,texImage3D:F,pixelStorei:ne,getParameter:re,updateUBOMapping:J,uniformBlockBinding:ee,texStorage2D:Ve,texStorage3D:E,texSubImage2D:We,texSubImage3D:Me,compressedTexSubImage2D:bt,compressedTexSubImage3D:Pe,scissor:fe,viewport:me,reset:ge}}function Wf(i,t,e,n,s,a,o){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new xt,x=new WeakMap,_=new Set;let f;const l=new WeakMap,S=new Set,b=new FinalizationRegistry(E=>S.delete(E));let c=!1;try{c=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(E,g){return c?new OffscreenCanvas(E,g):Wl("canvas")}function M(E,g,F){let re=1;const ne=Ve(E);if((ne.width>F||ne.height>F)&&(re=F/Math.max(ne.width,ne.height)),re<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const fe=Math.floor(re*ne.width),me=Math.floor(re*ne.height);f===void 0&&(f=u(fe,me));const J=g?u(fe,me):f;return J.width=fe,J.height=me,J.getContext("2d").drawImage(E,0,0,fe,me),ht("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+fe+"x"+me+")."),J}else return"data"in E&&ht("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),E;return E}function T(E){return E.generateMipmaps}function w(E){i.generateMipmap(E)}function P(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(E,g,F,re,ne,fe=!1){if(E!==null){if(i[E]!==void 0)return i[E];ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let me;re&&(me=t.get("EXT_texture_norm16"),me||ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=g;if(g===i.RED&&(F===i.FLOAT&&(J=i.R32F),F===i.HALF_FLOAT&&(J=i.R16F),F===i.UNSIGNED_BYTE&&(J=i.R8),F===i.UNSIGNED_SHORT&&me&&(J=me.R16_EXT),F===i.SHORT&&me&&(J=me.R16_SNORM_EXT)),g===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.R8UI),F===i.UNSIGNED_SHORT&&(J=i.R16UI),F===i.UNSIGNED_INT&&(J=i.R32UI),F===i.BYTE&&(J=i.R8I),F===i.SHORT&&(J=i.R16I),F===i.INT&&(J=i.R32I)),g===i.RG&&(F===i.FLOAT&&(J=i.RG32F),F===i.HALF_FLOAT&&(J=i.RG16F),F===i.UNSIGNED_BYTE&&(J=i.RG8),F===i.UNSIGNED_SHORT&&me&&(J=me.RG16_EXT),F===i.SHORT&&me&&(J=me.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.RG8UI),F===i.UNSIGNED_SHORT&&(J=i.RG16UI),F===i.UNSIGNED_INT&&(J=i.RG32UI),F===i.BYTE&&(J=i.RG8I),F===i.SHORT&&(J=i.RG16I),F===i.INT&&(J=i.RG32I)),g===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.RGB8UI),F===i.UNSIGNED_SHORT&&(J=i.RGB16UI),F===i.UNSIGNED_INT&&(J=i.RGB32UI),F===i.BYTE&&(J=i.RGB8I),F===i.SHORT&&(J=i.RGB16I),F===i.INT&&(J=i.RGB32I)),g===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),F===i.UNSIGNED_INT&&(J=i.RGBA32UI),F===i.BYTE&&(J=i.RGBA8I),F===i.SHORT&&(J=i.RGBA16I),F===i.INT&&(J=i.RGBA32I)),g===i.RGB&&(F===i.UNSIGNED_SHORT&&me&&(J=me.RGB16_EXT),F===i.SHORT&&me&&(J=me.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),g===i.RGBA){const ee=fe?er:Pt.getTransfer(ne);F===i.FLOAT&&(J=i.RGBA32F),F===i.HALF_FLOAT&&(J=i.RGBA16F),F===i.UNSIGNED_BYTE&&(J=ee===Mt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&me&&(J=me.RGBA16_EXT),F===i.SHORT&&me&&(J=me.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function m(E,g){let F;return E?g===null||g===ln||g===Tn?F=i.DEPTH24_STENCIL8:g===Xi?F=i.DEPTH32F_STENCIL8:g===ps&&(F=i.DEPTH24_STENCIL8,ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===ln||g===Tn?F=i.DEPTH_COMPONENT24:g===Xi?F=i.DEPTH_COMPONENT32F:g===ps&&(F=i.DEPTH_COMPONENT16),F}function A(E,g){return T(E)===!0||E.isFramebufferTexture&&E.minFilter!==nn&&E.minFilter!==vi?Math.log2(Math.max(g.width,g.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?g.mipmaps.length:1}function z(E){const g=new WeakRef(E);n.get(E).__ref=g,S.add(g),b.register(E,g,g)}function I(E){const g=n.get(E).__ref;g!==void 0&&(S.delete(g),b.unregister(g))}function L(E){B(E.target)}function N(E){R(E.target)}function B(E){E.removeEventListener("dispose",L),I(E),Z(E),E.isVideoTexture&&x.delete(E),E.isHTMLTexture&&_.delete(E)}function R(E){E.removeEventListener("dispose",N),I(E),ae(E)}function q(){for(const E of S){const g=E.deref();g!==void 0&&(g.isRenderTarget===!0?R(g):B(g))}S.clear(),_.clear()}function Z(E){const g=n.get(E);if(g.__webglInit===void 0)return;const F=E.source,re=l.get(F);if(re){const ne=re[g.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&X(E),Object.keys(re).length===0&&l.delete(F)}n.remove(E)}function X(E){const g=n.get(E);i.deleteTexture(g.__webglTexture);const F=E.source,re=l.get(F);delete re[g.__cacheKey],o.memory.textures--}function ae(E){const g=n.get(E);g.__depthDisposeCallback&&g.__depthDisposeCallback();const F=E.depthTexture;if(F&&F.renderTarget===E&&B(F),E.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(g.__webglFramebuffer[ne]))for(let fe=0;fe<g.__webglFramebuffer[ne].length;fe++)i.deleteFramebuffer(g.__webglFramebuffer[ne][fe]);else i.deleteFramebuffer(g.__webglFramebuffer[ne]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[ne])}else{if(Array.isArray(g.__webglFramebuffer))for(let ne=0;ne<g.__webglFramebuffer.length;ne++)i.deleteFramebuffer(g.__webglFramebuffer[ne]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let ne=0;ne<g.__webglColorRenderbuffer.length;ne++)g.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[ne]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}const re=E.textures;for(let ne=0,fe=re.length;ne<fe;ne++){const me=n.get(re[ne]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),o.memory.textures--),n.remove(re[ne])}n.remove(E)}let Q=0;function H(){Q=0}function ie(){return Q}function ue(E){Q=E}function Ee(){const E=Q;return E>=s.maxTextures&&ht("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,E}function V(E){const g=[];return g.push(E.wrapS),g.push(E.wrapT),g.push(E.wrapR||0),g.push(E.magFilter),g.push(E.minFilter),g.push(E.anisotropy),g.push(E.internalFormat),g.push(E.format),g.push(E.type),g.push(E.generateMipmaps),g.push(E.mipmapsAutoUpdate),g.push(E.premultiplyAlpha),g.push(E.flipY),g.push(E.unpackAlignment),g.push(E.colorSpace),g.join()}function j(E,g){const F=n.get(E);if(E.isVideoTexture&&bt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&F.__version!==E.version){const re=E.image;if(re===null)ht("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)ht("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(F,E,g);return}}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+g)}function se(E,g){const F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){Rt(F,E,g);return}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+g)}function xe(E,g){const F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){Rt(F,E,g);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+g)}function Se(E,g){const F=n.get(E);if(E.version>0&&F.__version!==E.version){Qt(F,E,g);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+g)}const Ne={[Hs]:i.REPEAT,[Bs]:i.CLAMP_TO_EDGE,[sl]:i.MIRRORED_REPEAT},rt={[nn]:i.NEAREST,[al]:i.NEAREST_MIPMAP_NEAREST,[Qn]:i.NEAREST_MIPMAP_LINEAR,[vi]:i.LINEAR,[As]:i.LINEAR_MIPMAP_NEAREST,[tn]:i.LINEAR_MIPMAP_LINEAR},Be={[hl]:i.NEVER,[Ho]:i.ALWAYS,[cl]:i.LESS,[Bo]:i.LEQUAL,[ll]:i.EQUAL,[Go]:i.GEQUAL,[rl]:i.GREATER,[ol]:i.NOTEQUAL};function dt(E,g){if(g.type===Xi&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===vi||g.magFilter===As||g.magFilter===Qn||g.magFilter===tn||g.minFilter===vi||g.minFilter===As||g.minFilter===Qn||g.minFilter===tn)&&ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Ne[g.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Ne[g.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Ne[g.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,rt[g.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,rt[g.minFilter]),g.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Be[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===nn||g.minFilter!==Qn&&g.minFilter!==tn||g.type===Xi&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function at(E,g){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,g.addEventListener("dispose",L),z(g));const re=g.source;let ne=l.get(re);ne===void 0&&(ne={},l.set(re,ne));const fe=V(g);if(fe!==E.__cacheKey){ne[fe]===void 0&&(ne[fe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),ne[fe].usedTimes++;const me=ne[E.__cacheKey];me!==void 0&&(ne[E.__cacheKey].usedTimes--,me.usedTimes===0&&X(g)),E.__cacheKey=fe,E.__webglTexture=ne[fe].texture}return F}function $e(E,g,F){return Math.floor(Math.floor(E/F)/g)}function Ot(E,g,F,re){const fe=E.updateRanges;if(fe.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,F,re,g.data);else{fe.sort((C,te)=>C.start-te.start);let me=0;for(let C=1;C<fe.length;C++){const te=fe[me],Y=fe[C],ve=te.start+te.count,he=$e(Y.start,g.width,4),pe=$e(te.start,g.width,4);Y.start<=ve+1&&he===pe&&$e(Y.start+Y.count-1,g.width,4)===he?te.count=Math.max(te.count,Y.start+Y.count-te.start):(++me,fe[me]=Y)}fe.length=me+1;const J=e.getParameter(i.UNPACK_ROW_LENGTH),ee=e.getParameter(i.UNPACK_SKIP_PIXELS),ge=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let C=0,te=fe.length;C<te;C++){const Y=fe[C],ve=Math.floor(Y.start/4),he=Math.ceil(Y.count/4),pe=ve%g.width,Le=Math.floor(ve/g.width),Ye=he,ce=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),e.pixelStorei(i.UNPACK_SKIP_ROWS,Le),e.texSubImage2D(i.TEXTURE_2D,0,pe,Le,Ye,ce,F,re,g.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),e.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function Rt(E,g,F){let re=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(re=i.TEXTURE_3D);const ne=at(E,g),fe=g.source;e.bindTexture(re,E.__webglTexture,i.TEXTURE0+F);const me=n.get(fe);if(fe.version!==me.__version||ne===!0){if(e.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){const ce=Pt.getPrimaries(Pt.workingColorSpace),ke=g.colorSpace===Mn?null:Pt.getPrimaries(g.colorSpace),Xe=g.colorSpace===Mn||ce===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}e.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let ee=M(g.image,!1,s.maxTextureSize);ee=Pe(g,ee);const ge=a.convert(g.format,g.colorSpace),C=a.convert(g.type);let te=y(g.internalFormat,ge,C,g.normalized,g.colorSpace,g.isVideoTexture);dt(re,g);let Y;const ve=g.mipmaps,he=g.isVideoTexture!==!0,pe=me.__version===void 0||ne===!0,Le=fe.dataReady,Ye=A(g,ee);if(g.isDepthTexture)te=m(g.format===sn,g.type),pe&&(he?e.texStorage2D(i.TEXTURE_2D,1,te,ee.width,ee.height):e.texImage2D(i.TEXTURE_2D,0,te,ee.width,ee.height,0,ge,C,null));else if(g.isDataTexture)if(ve.length>0){he&&pe&&e.texStorage2D(i.TEXTURE_2D,Ye,te,ve[0].width,ve[0].height);for(let ce=0,ke=ve.length;ce<ke;ce++)Y=ve[ce],he?Le&&e.texSubImage2D(i.TEXTURE_2D,ce,0,0,Y.width,Y.height,ge,C,Y.data):e.texImage2D(i.TEXTURE_2D,ce,te,Y.width,Y.height,0,ge,C,Y.data);g.generateMipmaps=!1}else he?(pe&&e.texStorage2D(i.TEXTURE_2D,Ye,te,ee.width,ee.height),Le&&Ot(g,ee,ge,C)):e.texImage2D(i.TEXTURE_2D,0,te,ee.width,ee.height,0,ge,C,ee.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){he&&pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,te,ve[0].width,ve[0].height,ee.depth);for(let ce=0,ke=ve.length;ce<ke;ce++)if(Y=ve[ce],g.format!==Yi)if(ge!==null)if(he){if(Le)if(g.layerUpdates.size>0){const Xe=oo(Y.width,Y.height,g.format,g.type);for(const be of g.layerUpdates){const nt=Y.data.subarray(be*Xe/Y.data.BYTES_PER_ELEMENT,(be+1)*Xe/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,be,Y.width,Y.height,1,ge,nt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Y.width,Y.height,ee.depth,ge,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,te,Y.width,Y.height,ee.depth,0,Y.data,0,0);else ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Le&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Y.width,Y.height,ee.depth,ge,C,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ce,te,Y.width,Y.height,ee.depth,0,ge,C,Y.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{he&&pe&&e.texStorage2D(i.TEXTURE_2D,Ye,te,ve[0].width,ve[0].height);for(let ce=0,ke=ve.length;ce<ke;ce++)Y=ve[ce],g.format!==Yi?ge!==null?he?Le&&e.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,Y.width,Y.height,ge,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,ce,te,Y.width,Y.height,0,Y.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Le&&e.texSubImage2D(i.TEXTURE_2D,ce,0,0,Y.width,Y.height,ge,C,Y.data):e.texImage2D(i.TEXTURE_2D,ce,te,Y.width,Y.height,0,ge,C,Y.data)}else if(g.isDataArrayTexture)if(he){if(pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,te,ee.width,ee.height,ee.depth),Le)if(g.layerUpdates.size>0){const ce=oo(ee.width,ee.height,g.format,g.type);for(const ke of g.layerUpdates){const Xe=ee.data.subarray(ke*ce/ee.data.BYTES_PER_ELEMENT,(ke+1)*ce/ee.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ke,ee.width,ee.height,1,ge,C,Xe)}g.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ge,C,ee.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,ge,C,ee.data);else if(g.isData3DTexture)he?(pe&&e.texStorage3D(i.TEXTURE_3D,Ye,te,ee.width,ee.height,ee.depth),Le&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ge,C,ee.data)):e.texImage3D(i.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,ge,C,ee.data);else if(g.isFramebufferTexture){if(pe)if(he)e.texStorage2D(i.TEXTURE_2D,Ye,te,ee.width,ee.height);else{let ce=ee.width,ke=ee.height;for(let Xe=0;Xe<Ye;Xe++)e.texImage2D(i.TEXTURE_2D,Xe,te,ce,ke,0,ge,C,null),ce>>=1,ke>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in i){const ce=i.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),ee.parentNode!==ce){ce.appendChild(ee),_.add(g),ce.onpaint=ke=>{const Xe=ke.changedElements;for(const be of _)Xe.includes(be.image)&&(be.needsUpdate=!0)},ce.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ee);else{const Xe=i.RGBA,be=i.RGBA,nt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Xe,be,nt,ee)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ve.length>0){if(he&&pe){const ce=Ve(ve[0]);e.texStorage2D(i.TEXTURE_2D,Ye,te,ce.width,ce.height)}for(let ce=0,ke=ve.length;ce<ke;ce++)Y=ve[ce],he?Le&&e.texSubImage2D(i.TEXTURE_2D,ce,0,0,ge,C,Y):e.texImage2D(i.TEXTURE_2D,ce,te,ge,C,Y);g.generateMipmaps=!1}else if(he){if(pe){const ce=Ve(ee);e.texStorage2D(i.TEXTURE_2D,Ye,te,ce.width,ce.height)}Le&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,C,ee)}else e.texImage2D(i.TEXTURE_2D,0,te,ge,C,ee);T(g)&&g.mipmapsAutoUpdate===!0&&w(re),me.__version=fe.version,g.onUpdate&&g.onUpdate(g)}E.__version=g.version}function Qt(E,g,F){if(g.image.length!==6)return;const re=at(E,g),ne=g.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+F);const fe=n.get(ne);if(ne.version!==fe.__version||re===!0){e.activeTexture(i.TEXTURE0+F);const me=Pt.getPrimaries(Pt.workingColorSpace),J=g.colorSpace===Mn?null:Pt.getPrimaries(g.colorSpace),ee=g.colorSpace===Mn||me===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const ge=g.isCompressedTexture||g.image[0].isCompressedTexture,C=g.image[0]&&g.image[0].isDataTexture,te=[];for(let be=0;be<6;be++)!ge&&!C?te[be]=M(g.image[be],!0,s.maxCubemapSize):te[be]=C?g.image[be].image:g.image[be],te[be]=Pe(g,te[be]);const Y=te[0],ve=a.convert(g.format,g.colorSpace),he=a.convert(g.type);let pe=y(g.internalFormat,ve,he,g.normalized,g.colorSpace);const Le=g.isVideoTexture!==!0,Ye=fe.__version===void 0||re===!0,ce=ne.dataReady;let ke=A(g,Y);dt(i.TEXTURE_CUBE_MAP,g);let Xe;if(g.isDepthTexture){if(pe=m(g.format===sn,g.type),Ye)if(Le)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,pe,Y.width,Y.height);else for(let be=0;be<6;be++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,Y.width,Y.height,0,ve,he,null)}else if(ge){Le&&Ye&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ke,pe,Y.width,Y.height);for(let be=0;be<6;be++){Xe=te[be].mipmaps;for(let nt=0;nt<Xe.length;nt++){const Ut=Xe[nt];g.format!==Yi?ve!==null?Le?ce&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt,0,0,Ut.width,Ut.height,ve,Ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt,pe,Ut.width,Ut.height,0,Ut.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?ce&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt,0,0,Ut.width,Ut.height,ve,he,Ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt,pe,Ut.width,Ut.height,0,ve,he,Ut.data)}}}else{if(Xe=g.mipmaps,Le&&Ye){Xe.length>0&&ke++;const be=Ve(te[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ke,pe,be.width,be.height)}for(let be=0;be<6;be++)if(C){Le?ce&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,te[be].width,te[be].height,ve,he,te[be].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,te[be].width,te[be].height,0,ve,he,te[be].data);for(let nt=0;nt<Xe.length;nt++){const ai=Xe[nt].image[be].image;Le?ce&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt+1,0,0,ai.width,ai.height,ve,he,ai.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt+1,pe,ai.width,ai.height,0,ve,he,ai.data)}}else{Le?ce&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ve,he,te[be]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,ve,he,te[be]);for(let nt=0;nt<Xe.length;nt++){const Ut=Xe[nt];Le?ce&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt+1,0,0,ve,he,Ut.image[be]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt+1,pe,ve,he,Ut.image[be])}}}T(g)&&g.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),fe.__version=ne.version,g.onUpdate&&g.onUpdate(g)}E.__version=g.version}function ft(E,g,F,re,ne,fe){const me=a.convert(F.format,F.colorSpace),J=a.convert(F.type),ee=y(F.internalFormat,me,J,F.normalized,F.colorSpace),ge=n.get(g),C=n.get(F);if(C.__renderTarget=g,!ge.__hasExternalTextures){const te=Math.max(1,g.width>>fe),Y=Math.max(1,g.height>>fe);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?e.texImage3D(ne,fe,ee,te,Y,g.depth,0,me,J,null):e.texImage2D(ne,fe,ee,te,Y,0,me,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),Me(g)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,ne,C.__webglTexture,0,We(g)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,ne,C.__webglTexture,fe),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ti(E,g,F){if(i.bindRenderbuffer(i.RENDERBUFFER,E),g.depthBuffer){const re=g.depthTexture,ne=re&&re.isDepthTexture?re.type:null,fe=m(g.stencilBuffer,ne),me=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(g)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We(g),fe,g.width,g.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,We(g),fe,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,fe,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,E)}else{const re=g.textures;for(let ne=0;ne<re.length;ne++){const fe=re[ne],me=a.convert(fe.format,fe.colorSpace),J=a.convert(fe.type),ee=y(fe.internalFormat,me,J,fe.normalized,fe.colorSpace);Me(g)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We(g),ee,g.width,g.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,We(g),ee,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,ee,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(E,g,F){const re=g.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=n.get(g.depthTexture);ne.__renderTarget=g;const fe=re?g.depthTexture.image[0]:g.depthTexture.image;(!ne.__webglTexture||fe.width!==g.width||fe.height!==g.height)&&(fe.width=g.width,fe.height=g.height,g.depthTexture.needsUpdate=!0),re?Se(g.depthTexture,0):j(g.depthTexture,0);const me=ne.__webglTexture,J=We(g),ee=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,ge=g.depthTexture.format===sn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===Hn)Me(g)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ee,me,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ge,ee,me,0);else if(g.depthTexture.format===sn)Me(g)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ee,me,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ge,ee,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wt(E){const g=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==E.depthTexture){const re=E.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),re){const ne=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,re.removeEventListener("dispose",ne)};re.addEventListener("dispose",ne),g.__depthDisposeCallback=ne}g.__boundDepthTexture=re}if(E.depthTexture&&!g.__autoAllocateDepthBuffer)if(F)for(let re=0;re<6;re++)Gt(g.__webglFramebuffer[re],E,re);else E.texture.mipmaps.length>0?Gt(g.__webglFramebuffer[0],E,0):Gt(g.__webglFramebuffer,E,0);else if(F){g.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[re]),g.__webglDepthbuffer[re]===void 0)g.__webglDepthbuffer[re]=i.createRenderbuffer(),ti(g.__webglDepthbuffer[re],E,!1);else{const ne=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=g.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,fe)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),ti(g.__webglDepthbuffer,E,!1);else{const ne=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,fe)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(E,g,F){const re=n.get(E);g!==void 0&&ft(re.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&wt(E)}function Jt(E){const g=E.texture,F=n.get(E),re=n.get(g);E.addEventListener("dispose",N),z(E);const ne=E.textures,fe=E.isWebGLCubeRenderTarget===!0,me=ne.length>1;if(me||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=g.version,o.memory.textures++),fe){F.__webglFramebuffer=[];for(let J=0;J<6;J++)if(g.mipmaps.length>0){F.__webglFramebuffer[J]=[];for(let ee=0;ee<g.mipmaps.length;ee++)F.__webglFramebuffer[J][ee]=i.createFramebuffer()}else F.__webglFramebuffer[J]=i.createFramebuffer()}else{if(g.mipmaps.length>0){F.__webglFramebuffer=[];for(let J=0;J<g.mipmaps.length;J++)F.__webglFramebuffer[J]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(me)for(let J=0,ee=ne.length;J<ee;J++){const ge=n.get(ne[J]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&Me(E)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let J=0;J<ne.length;J++){const ee=ne[J];F.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[J]);const ge=a.convert(ee.format,ee.colorSpace),C=a.convert(ee.type),te=y(ee.internalFormat,ge,C,ee.normalized,ee.colorSpace,E.isXRRenderTarget===!0),Y=We(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,te,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,F.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),ti(F.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){e.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),dt(i.TEXTURE_CUBE_MAP,g);for(let J=0;J<6;J++)if(g.mipmaps.length>0)for(let ee=0;ee<g.mipmaps.length;ee++)ft(F.__webglFramebuffer[J][ee],E,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ee);else ft(F.__webglFramebuffer[J],E,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);T(g)?w(i.TEXTURE_CUBE_MAP):g.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),e.unbindTexture()}else if(me){for(let J=0,ee=ne.length;J<ee;J++){const ge=ne[J],C=n.get(ge);let te=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(te=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(te,C.__webglTexture),dt(te,ge),ft(F.__webglFramebuffer,E,ge,i.COLOR_ATTACHMENT0+J,te,0),T(ge)&&w(te)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(J=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,re.__webglTexture),dt(J,g),g.mipmaps.length>0)for(let ee=0;ee<g.mipmaps.length;ee++)ft(F.__webglFramebuffer[ee],E,g,i.COLOR_ATTACHMENT0,J,ee);else ft(F.__webglFramebuffer,E,g,i.COLOR_ATTACHMENT0,J,0);T(g)?w(J):g.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&wt(E)}function k(E){const g=E.textures;for(let F=0,re=g.length;F<re;F++){const ne=g[F];if(T(ne)&&ne.mipmapsAutoUpdate===!0){const fe=P(E),me=n.get(ne).__webglTexture;e.bindTexture(fe,me),w(fe),e.unbindTexture()}}}const qt=[];function st(E){if(E.samples>0){if(Me(E)===!1){const g=E.textures,F=E.width,re=E.height;let ne=i.COLOR_BUFFER_BIT;const fe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(E),J=g.length>1;if(J)for(let ge=0;ge<g.length;ge++)e.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let ge=0;ge<g.length;ge++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[ge]);const C=n.get(g[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,F,re,0,0,F,re,ne,i.NEAREST),h===!0&&(qt.length=0,qt.push(i.COLOR_ATTACHMENT0+ge),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&qt.push(fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ge=0;ge<g.length;ge++){e.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,me.__webglColorRenderbuffer[ge]);const C=n.get(g[ge]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,C,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&h){const g=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function We(E){return Math.min(s.maxSamples,E.samples)}function Me(E){const g=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function bt(E){const g=o.render.frame;x.get(E)!==g&&(x.set(E,g),E.update())}function Pe(E,g){const F=E.colorSpace,re=E.format,ne=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==lr&&F!==Mn&&(Pt.getTransfer(F)===Mt?(re!==Yi||ne!==Ri)&&ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):At("WebGLTextures: Unsupported texture color space:",F)),g}function Ve(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(d.width=E.naturalWidth||E.width,d.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(d.width=E.displayWidth,d.height=E.displayHeight):(d.width=E.width,d.height=E.height),d}this.allocateTextureUnit=Ee,this.resetTextureUnits=H,this.getTextureUnits=ie,this.setTextureUnits=ue,this.setTexture2D=j,this.setTexture2DArray=se,this.setTexture3D=xe,this.setTextureCube=Se,this.rebindTextures=jt,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Me,this.dispose=q}function Xf(i,t){function e(n,s=Mn){let a;const o=Pt.getTransfer(s);if(n===Ri)return i.UNSIGNED_BYTE;if(n===qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ko)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Il)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ul)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nl)return i.BYTE;if(n===kl)return i.SHORT;if(n===ps)return i.UNSIGNED_SHORT;if(n===jo)return i.INT;if(n===ln)return i.UNSIGNED_INT;if(n===Xi)return i.FLOAT;if(n===Gi)return i.HALF_FLOAT;if(n===Fl)return i.ALPHA;if(n===Ol)return i.RGB;if(n===Yi)return i.RGBA;if(n===Hn)return i.DEPTH_COMPONENT;if(n===sn)return i.DEPTH_STENCIL;if(n===Gl)return i.RED;if(n===Yo)return i.RED_INTEGER;if(n===wn)return i.RG;if(n===Xo)return i.RG_INTEGER;if(n===Wo)return i.RGBA_INTEGER;if(n===Ts||n===Es||n===ys||n===Ps)if(o===Mt)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Ts)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Es)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ys)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ps)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Ts)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Es)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ys)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ps)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ca||n===La||n===Da||n===Ia)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Ca)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===La)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Da)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ia)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ua||n===Na||n===ka||n===Fa||n===Oa||n===Ws||n===Ga)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Ua||n===Na)return o===Mt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===ka)return o===Mt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fa)return a.COMPRESSED_R11_EAC;if(n===Oa)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Ws)return a.COMPRESSED_RG11_EAC;if(n===Ga)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ba||n===Ha||n===za||n===Va||n===Wa||n===Xa||n===Ya||n===qa||n===Ka||n===Za||n===$a||n===Qa||n===ja||n===Ja)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Ba)return o===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ha)return o===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===za)return o===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Va)return o===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wa)return o===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xa)return o===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ya)return o===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qa)return o===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ka)return o===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Za)return o===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$a)return o===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qa)return o===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ja)return o===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ja)return o===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===eo||n===to||n===io)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===eo)return o===Mt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===to)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===io)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===no||n===so||n===Xs||n===ao)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===no)return a.COMPRESSED_RED_RGTC1_EXT;if(n===so)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xs)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ao)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tn?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Yf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qf=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Kf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Qo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ni({vertexShader:Yf,fragmentShader:qf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new Ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zf extends gl{constructor(t,e){super();const n=this;let s=null,a=1,o=null,r="local-floor",h=1,d=null,x=null,_=null,f=null,l=null,S=null;const b=typeof XRWebGLBinding<"u",c=new Kf,u={},M=e.getContextAttributes();let T=null,w=null;const P=[],y=[],m=new xt;let A=null,z=null;const I=new rs;I.viewport=new $t;const L=new rs;L.viewport=new $t;const N=[I,L],B=new vl;let R=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let j=P[V];return j===void 0&&(j=new ws,P[V]=j),j.getTargetRaySpace()},this.getControllerGrip=function(V){let j=P[V];return j===void 0&&(j=new ws,P[V]=j),j.getGripSpace()},this.getHand=function(V){let j=P[V];return j===void 0&&(j=new ws,P[V]=j),j.getHandSpace()};function Z(V){const j=y.indexOf(V.inputSource);if(j===-1)return;const se=P[j];se!==void 0&&(se.update(V.inputSource,V.frame,d||o),se.dispatchEvent({type:V.type,data:V.inputSource}))}function X(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ae);for(let V=0;V<P.length;V++){const j=y[V];j!==null&&(y[V]=null,P[V].disconnect(j))}R=null,q=null,c.reset();for(const V in u)delete u[V];if(t.setRenderTarget(T),l=null,f=null,_=null,s=null,w=null,Ee.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(m.width,m.height,!1),z!==null){const V=z.camera;V.fov=z.fov,V.zoom=z.zoom,V.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){a=V,n.isPresenting===!0&&ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){r=V,n.isPresenting===!0&&ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(V){d=V},this.getBaseLayer=function(){return f!==null?f:l},this.getBinding=function(){return _===null&&b&&(_=new XRWebGLBinding(s,e)),_},this.getFrame=function(){return S},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ae),M.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(m),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,xe=null,Se=null;M.depth&&(Se=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,se=M.stencil?sn:Hn,xe=M.stencil?Tn:ln);const Ne={colorFormat:e.RGBA8,depthFormat:Se,scaleFactor:a};_=this.getBinding(),f=_.createProjectionLayer(Ne),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new xi(f.textureWidth,f.textureHeight,{format:Yi,type:Ri,depthTexture:new Bn(f.textureWidth,f.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const se={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};l=new XRWebGLLayer(s,e,se),s.updateRenderState({baseLayer:l}),t.setPixelRatio(1),t.setSize(l.framebufferWidth,l.framebufferHeight,!1),w=new xi(l.framebufferWidth,l.framebufferHeight,{format:Yi,type:Ri,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1,storeMultisampledDepthBuffer:l.ignoreDepthValues===!1,storeMultisampledStencilBuffer:l.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(h),d=null,o=await s.requestReferenceSpace(r),Ee.setContext(s),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return c.getDepthTexture()};function ae(V){for(let j=0;j<V.removed.length;j++){const se=V.removed[j],xe=y.indexOf(se);xe>=0&&(y[xe]=null,P[xe].disconnect(se))}for(let j=0;j<V.added.length;j++){const se=V.added[j];let xe=y.indexOf(se);if(xe===-1){for(let Ne=0;Ne<P.length;Ne++)if(Ne>=y.length){y.push(se),xe=Ne;break}else if(y[Ne]===null){y[Ne]=se,xe=Ne;break}if(xe===-1)break}const Se=P[xe];Se&&Se.connect(se)}}function Q(V,j){j===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(j.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let j=V.near,se=V.far;c.texture!==null&&(c.depthNear>0&&(j=c.depthNear),c.depthFar>0&&(se=c.depthFar)),B.near=L.near=I.near=j,B.far=L.far=I.far=se,(R!==B.near||q!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),R=B.near,q=B.far),B.layers.mask=V.layers.mask|6,I.layers.mask=B.layers.mask&-5,L.layers.mask=B.layers.mask&-3;const xe=V.parent,Se=B.cameras;Q(B,xe);for(let Ne=0;Ne<Se.length;Ne++)Q(Se[Ne],xe);B.projectionMatrix.copy(I.projectionMatrix),B.projectionMatrixInverse.copy(I.projectionMatrixInverse),z===null&&V.isPerspectiveCamera&&(z={camera:V,fov:V.fov,zoom:V.zoom}),H(V,B,xe)};function H(V,j,se){se===null?V.matrix.copy(j.matrixWorld):(V.matrix.copy(se.matrixWorld),V.matrix.invert(),V.matrix.multiply(j.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(j.projectionMatrix),V.projectionMatrixInverse.copy(j.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Sl*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&l===null))return h},this.setFoveation=function(V){h=V,f!==null&&(f.fixedFoveation=V),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=V)},this.hasDepthSensing=function(){return c.texture!==null},this.getDepthSensingMesh=function(){return c.getMesh(B)},this.getCameraTexture=function(V){return u[V]};let ie=null;function ue(V,j){if(x=j.getViewerPose(d||o),S=j,x!==null){const se=x.views;l!==null&&(t.setRenderTargetFramebuffer(w,l.framebuffer),t.setRenderTarget(w));let xe=!1;se.length!==B.cameras.length&&(B.cameras.length=0,xe=!0);for(let Be=0;Be<se.length;Be++){const dt=se[Be];let at=null;if(l!==null)at=l.getViewport(dt);else{const Ot=_.getViewSubImage(f,dt);at=Ot.viewport,Be===0&&(t.setRenderTargetTextures(w,Ot.colorTexture,Ot.depthStencilTexture),t.setRenderTarget(w))}let $e=N[Be];$e===void 0&&($e=new rs,$e.layers.enable(Be),$e.viewport=new $t,N[Be]=$e),$e.matrix.fromArray(dt.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(dt.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(at.x,at.y,at.width,at.height),Be===0&&(B.matrix.copy($e.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),xe===!0&&B.cameras.push($e)}const Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){_=n.getBinding();const Be=_.getDepthInformation(se[0]);Be&&Be.isValid&&Be.texture&&c.init(Be,s.renderState)}if(Se&&Se.includes("camera-access")&&b){t.state.unbindTexture(),_=n.getBinding();for(let Be=0;Be<se.length;Be++){const dt=se[Be].camera;if(dt){let at=u[dt];at||(at=new Qo,u[dt]=at);const $e=_.getCameraImage(dt);at.sourceTexture=$e}}}}for(let se=0;se<P.length;se++){const xe=y[se],Se=P[se];xe!==null&&Se!==void 0&&Se.update(xe,j,d||o)}ie&&ie(V,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),S=null}const Ee=new cr;Ee.setAnimationLoop(ue),this.setAnimationLoop=function(V){ie=V},this.dispose=function(){}}}const $f=new li,_r=new et;_r.set(-1,0,0,0,1,0,0,0,1);function Qf(i,t){function e(c,u){c.matrixAutoUpdate===!0&&c.updateMatrix(),u.value.copy(c.matrix)}function n(c,u){u.color.getRGB(c.fogColor.value,Zo(i)),u.isFog?(c.fogNear.value=u.near,c.fogFar.value=u.far):u.isFogExp2&&(c.fogDensity.value=u.density)}function s(c,u,M,T,w){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?a(c,u):u.isMeshLambertMaterial?(a(c,u),u.envMap&&(c.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(a(c,u),_(c,u)):u.isMeshPhongMaterial?(a(c,u),x(c,u),u.envMap&&(c.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(a(c,u),f(c,u),u.isMeshPhysicalMaterial&&l(c,u,w)):u.isMeshMatcapMaterial?(a(c,u),S(c,u)):u.isMeshDepthMaterial?a(c,u):u.isMeshDistanceMaterial?(a(c,u),b(c,u)):u.isMeshNormalMaterial?a(c,u):u.isLineBasicMaterial?(o(c,u),u.isLineDashedMaterial&&r(c,u)):u.isPointsMaterial?h(c,u,M,T):u.isSpriteMaterial?d(c,u):u.isShadowMaterial?(c.color.value.copy(u.color),c.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(c,u){c.opacity.value=u.opacity,u.color&&c.diffuse.value.copy(u.color),u.emissive&&c.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(c.map.value=u.map,e(u.map,c.mapTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,e(u.alphaMap,c.alphaMapTransform)),u.bumpMap&&(c.bumpMap.value=u.bumpMap,e(u.bumpMap,c.bumpMapTransform),c.bumpScale.value=u.bumpScale,u.side===ui&&(c.bumpScale.value*=-1)),u.normalMap&&(c.normalMap.value=u.normalMap,e(u.normalMap,c.normalMapTransform),c.normalScale.value.copy(u.normalScale),u.side===ui&&c.normalScale.value.negate()),u.displacementMap&&(c.displacementMap.value=u.displacementMap,e(u.displacementMap,c.displacementMapTransform),c.displacementScale.value=u.displacementScale,c.displacementBias.value=u.displacementBias),u.emissiveMap&&(c.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,c.emissiveMapTransform)),u.specularMap&&(c.specularMap.value=u.specularMap,e(u.specularMap,c.specularMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest);const M=t.get(u),T=M.envMap,w=M.envMapRotation;T&&(c.envMap.value=T,c.envMapRotation.value.setFromMatrix4($f.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&c.envMapRotation.value.premultiply(_r),c.reflectivity.value=u.reflectivity,c.ior.value=u.ior,c.refractionRatio.value=u.refractionRatio),u.lightMap&&(c.lightMap.value=u.lightMap,c.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,c.lightMapTransform)),u.aoMap&&(c.aoMap.value=u.aoMap,c.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,c.aoMapTransform))}function o(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,u.map&&(c.map.value=u.map,e(u.map,c.mapTransform))}function r(c,u){c.dashSize.value=u.dashSize,c.totalSize.value=u.dashSize+u.gapSize,c.scale.value=u.scale}function h(c,u,M,T){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.size.value=u.size*M,c.scale.value=T*.5,u.map&&(c.map.value=u.map,e(u.map,c.uvTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,e(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)}function d(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.rotation.value=u.rotation,u.map&&(c.map.value=u.map,e(u.map,c.mapTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,e(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)}function x(c,u){c.specular.value.copy(u.specular),c.shininess.value=Math.max(u.shininess,1e-4)}function _(c,u){u.gradientMap&&(c.gradientMap.value=u.gradientMap)}function f(c,u){c.metalness.value=u.metalness,u.metalnessMap&&(c.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,c.metalnessMapTransform)),c.roughness.value=u.roughness,u.roughnessMap&&(c.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,c.roughnessMapTransform)),u.envMap&&(c.envMapIntensity.value=u.envMapIntensity)}function l(c,u,M){c.ior.value=u.ior,u.diffuseRoughness>0&&(c.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=u.diffuseRoughnessMap,e(u.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),u.sheen>0&&(c.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),c.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(c.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,c.sheenColorMapTransform)),u.sheenRoughnessMap&&(c.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,c.sheenRoughnessMapTransform))),u.clearcoat>0&&(c.clearcoat.value=u.clearcoat,c.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(c.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,c.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(c.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===ui&&c.clearcoatNormalScale.value.negate())),u.dispersion>0&&(c.dispersion.value=u.dispersion),u.retroreflectivity>0&&(c.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(c.iridescence.value=u.iridescence,c.iridescenceIOR.value=u.iridescenceIOR,c.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(c.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,c.iridescenceMapTransform)),u.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),u.transmission>0&&(c.transmission.value=u.transmission,c.transmissionSamplerMap.value=M.texture,c.transmissionSamplerSize.value.set(M.width,M.height),u.transmissionMap&&(c.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,c.transmissionMapTransform)),c.thickness.value=u.thickness,u.thicknessMap&&(c.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=u.attenuationDistance,c.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(c.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(c.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=u.specularIntensity,c.specularColor.value.copy(u.specularColor),u.specularColorMap&&(c.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,c.specularColorMapTransform)),u.specularIntensityMap&&(c.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,c.specularIntensityMapTransform))}function S(c,u){u.matcap&&(c.matcap.value=u.matcap)}function b(c,u){const M=t.get(u).light;c.referencePosition.value.setFromMatrixPosition(M.matrixWorld),c.nearDistance.value=M.shadow.camera.near,c.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jf(i,t,e,n){let s={},a={};function o(M,T){const w=T.program;n.uniformBlockBinding(M,w,s[M.id])}function r(M,T){let w=s[M.id];w===void 0&&(S(M),w=h(M),s[M.id]=w,M.addEventListener("dispose",c));const P=T.program;n.updateUBOMapping(M,P);const y=t.render.frame;a[M.id]!==y&&(d(M),a[M.id]=y)}function h(M){const T=i.createBuffer(),w=M.__size,P=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,w,P),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function d(M){const T=s[M.id],w=M.uniforms,P=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let y=0,m=w.length;y<m;y++){const A=w[y];if(Array.isArray(A))for(let z=0,I=A.length;z<I;z++)x(A[z],y,z,P);else x(A,y,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function x(M,T,w,P){if(f(M,T,w,P)===!0){const y=M.__offset,m=M.value;if(Array.isArray(m)){let A=0;for(let z=0;z<m.length;z++){const I=m[z],L=b(I,!0);_(I,M.__data,A),A+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else _(m,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,M.__data)}}function _(M,T,w){typeof M=="number"||typeof M=="boolean"?T[w]=M:M.isMatrix3?(T[w]=M.elements[0],T[w+1]=M.elements[1],T[w+2]=M.elements[2],T[w+3]=0,T[w+4]=M.elements[3],T[w+5]=M.elements[4],T[w+6]=M.elements[5],T[w+7]=0,T[w+8]=M.elements[6],T[w+9]=M.elements[7],T[w+10]=M.elements[8],T[w+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-w),w):M.toArray(T,w)}function f(M,T,w,P){const y=M.value,m=T+"_"+w;if(Array.isArray(y)){P[m]===void 0&&(P[m]=[]);const A=P[m];let z=!1;for(let I=0;I<y.length;I++)l(y[I],A,I)===!0&&(z=!0);return z}return l(y,P,m)}function l(M,T,w){if(T[w]===void 0)return typeof M=="number"||typeof M=="boolean"?T[w]=M:ArrayBuffer.isView(M)?T[w]=M.slice():T[w]=M.clone(),!0;{const P=T[w];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return T[w]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(P.equals(M)===!1)return P.copy(M),!0}}return!1}function S(M){const T=M.uniforms;let w=0;const P=16;for(let m=0,A=T.length;m<A;m++){const z=Array.isArray(T[m])?T[m]:[T[m]];for(let I=0,L=z.length;I<L;I++){const N=z[I],B=Array.isArray(N.value)?N.value:[N.value],R=Array.isArray(T[m])||Array.isArray(N.value);let q=w;for(let X=0,ae=B.length;X<ae;X++){const Q=B[X],H=b(Q,R),ie=w%P,ue=ie%H.boundary,Ee=ie+ue;w+=ue,Ee!==0&&P-Ee<H.storage&&(w+=P-Ee),X===0&&(q=w),w+=H.storage}const Z=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new Z((w-q)/Float32Array.BYTES_PER_ELEMENT),N.__offset=q}}const y=w%P;return y>0&&(w+=P-y),M.__size=w,M.__cache={},this}function b(M,T){const w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=16,w.storage=48):M.isMatrix4?(w.boundary=16,w.storage=64):M.isTexture?ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(w.boundary=16,w.storage=M.byteLength):ht("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function c(M){const T=M.target;T.removeEventListener("dispose",c),i.deleteBuffer(s[T.id]),delete s[T.id],delete a[T.id]}function u(){for(const M in s)i.deleteBuffer(s[M]);s={},a={}}return{bind:o,update:r,dispose:u}}const Jf=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ei=null;function ep(){return Ei===null&&(Ei=new _l(Jf,16,16,wn,Gi),Ei.name="DFG_LUT",Ei.minFilter=vi,Ei.magFilter=vi,Ei.wrapS=Bs,Ei.wrapT=Bs,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}class tp{constructor(t={}){const{canvas:e=Or(),context:n=null,depth:s=!0,stencil:a=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:d=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:f=!1,outputBufferType:l=Ri}=t;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=n.getContextAttributes().alpha}else S=o;const b=l,c=new Set([Wo,Xo,Yo]),u=new Set([Ri,ln,ps,Tn,qo,Ko]),M=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]};let P=null,y=null;const m=[],A=[];let z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let L=!1,N=null,B=null,R=null,q=null;this._outputColorSpace=fi;let Z=0,X=0,ae=null,Q=-1,H=null;const ie=new $t,ue=new $t;let Ee=null;const V=new Ue(0);let j=0,se=e.width,xe=e.height,Se=1,Ne=null,rt=null;const Be=new $t(0,0,se,xe),dt=new $t(0,0,se,xe);let at=!1;const $e=new Oo,Ot=new Gr;let Rt=!1,Qt=!1;const ft=new li,ti=new U,Gt=new $t,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let jt=!1;function Jt(){return ae===null?Se:1}let k=n;function qt(v,D){return e.getContext(v,D)}let st,We,Me,bt,Pe,Ve,E,g,F,re,ne,fe,me,J,ee,ge,C,te,Y,ve,he,pe,Le;try{const v={alpha:!0,depth:s,stencil:a,antialias:r,premultipliedAlpha:h,preserveDrawingBuffer:d,powerPreference:x,failIfMajorPerformanceCaveat:_};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Gs}`),e.addEventListener("webglcontextlost",ke,!1),e.addEventListener("webglcontextrestored",Xe,!1),e.addEventListener("webglcontextcreationerror",be,!1),k===null){const D="webgl2";if(k=qt(D,v),k===null)throw qt(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(v){throw e.removeEventListener("webglcontextlost",ke,!1),e.removeEventListener("webglcontextrestored",Xe,!1),e.removeEventListener("webglcontextcreationerror",be,!1),At("WebGLRenderer: "+v.message),v}function Ye(){st=new nu(k),st.init(),he=new Xf(k,st),We=new Yd(k,st,t,he),Me=new Vf(k,st),We.reversedDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),B=k.createFramebuffer(),R=k.createFramebuffer(),q=k.createFramebuffer(),bt=new ou(k),Pe=new Rf,Ve=new Wf(k,st,Me,Pe,We,he,bt),E=new iu(I),g=new lc(k),pe=new Wd(k,g),F=new su(k,g,bt,pe),re=new lu(k,F,g,pe,bt),te=new ru(k,We,Ve),ee=new qd(Pe),ne=new Pf(I,E,st,We,pe,ee),fe=new Qf(I,Pe),me=new Lf,J=new Ff(st),C=new Vd(I,E,Me,re,S,h),ge=new zf(I,re,We),Le=new jf(k,bt,We,Me),Y=new Xd(k,st,bt),ve=new au(k,st,bt),bt.programs=ne.programs,I.capabilities=We,I.extensions=st,I.properties=Pe,I.renderLists=me,I.shadowMap=ge,I.state=Me,I.info=bt}b!==Ri&&(z=new hu(b,e.width,e.height,r,s,a));const ce=new Zf(I,k);this.xr=ce,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const v=st.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){const v=st.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(v){v!==void 0&&(Se=v,this.setSize(se,xe,!1))},this.getSize=function(v){return v.set(se,xe)},this.setSize=function(v,D,W=!0){if(ce.isPresenting){ht("WebGLRenderer: Can't change size while VR device is presenting.");return}se=v,xe=D,e.width=Math.floor(v*Se),e.height=Math.floor(D*Se),W===!0&&(e.style.width=v+"px",e.style.height=D+"px"),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,v,D)},this.getDrawingBufferSize=function(v){return v.set(se*Se,xe*Se).floor()},this.setDrawingBufferSize=function(v,D,W){se=v,xe=D,Se=W,e.width=Math.floor(v*W),e.height=Math.floor(D*W),this.setViewport(0,0,v,D)},this.setEffects=function(v){if(b===Ri){At("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let D=0;D<v.length;D++)if(v[D].isOutputPass===!0){ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(ie)},this.getViewport=function(v){return v.copy(Be)},this.setViewport=function(v,D,W,O){v.isVector4?Be.set(v.x,v.y,v.z,v.w):Be.set(v,D,W,O),Me.viewport(ie.copy(Be).multiplyScalar(Jt()).round())},this.getScissor=function(v){return v.copy(dt)},this.setScissor=function(v,D,W,O){v.isVector4?dt.set(v.x,v.y,v.z,v.w):dt.set(v,D,W,O),Me.scissor(ue.copy(dt).multiplyScalar(Jt()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(v){Me.setScissorTest(at=v)},this.setOpaqueSort=function(v){Ne=v},this.setTransparentSort=function(v){rt=v},this.getClearColor=function(v){return v.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(v=!0,D=!0,W=!0){let O=0;if(v){let G=!1;if(ae!==null){const de=ae.texture.format;G=c.has(de)}if(G){const de=ae.texture.type,Re=u.has(de),_e=C.getClearColor(),we=C.getClearAlpha(),Ie=_e.r,He=_e.g,qe=_e.b;Re?(M[0]=Ie,M[1]=He,M[2]=qe,M[3]=we,k.clearBufferuiv(k.COLOR,0,M)):(T[0]=Ie,T[1]=He,T[2]=qe,T[3]=we,k.clearBufferiv(k.COLOR,0,T))}else O|=k.COLOR_BUFFER_BIT}D&&(O|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(O|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&k.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),N=v},this.dispose=function(){e.removeEventListener("webglcontextlost",ke,!1),e.removeEventListener("webglcontextrestored",Xe,!1),e.removeEventListener("webglcontextcreationerror",be,!1),C.dispose(),me.dispose(),J.dispose(),Ve.dispose(),Pe.dispose(),E.dispose(),re.dispose(),F.dispose(),pe.dispose(),Le.dispose(),ne.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",pt),ce.removeEventListener("sessionend",vt),mt.stop()};function ke(v){v.preventDefault(),ba("WebGLRenderer: Context Lost."),L=!0}function Xe(){ba("WebGLRenderer: Context Restored."),L=!1;const v=bt.autoReset,D=ge.enabled,W=ge.autoUpdate,O=ge.needsUpdate,G=ge.type;Ye(),bt.autoReset=v,ge.enabled=D,ge.autoUpdate=W,ge.needsUpdate=O,ge.type=G}function be(v){At("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function nt(v){const D=v.target;D.removeEventListener("dispose",nt),Ut(D)}function Ut(v){ai(v),Pe.remove(v)}function ai(v){const D=Pe.get(v).programs;D!==void 0&&(D.forEach(function(W){ne.releaseProgram(W)}),v.isShaderMaterial&&ne.releaseShaderCache(v))}this.renderBufferDirect=function(v,D,W,O,G,de){D===null&&(D=wt);const Re=G.isMesh&&G.matrixWorld.determinantAffine()<0,_e=Rn(v,D,W,O,G);Me.setMaterial(O,Re);let we=W.index,Ie=1;if(O.wireframe===!0){if(we=F.getWireframeAttribute(W),we===void 0)return;Ie=2}const He=W.drawRange,qe=W.attributes.position;let ye=He.start*Ie,Ke=(He.start+He.count)*Ie;de!==null&&(ye=Math.max(ye,de.start*Ie),Ke=Math.min(Ke,(de.start+de.count)*Ie)),we!==null?(ye=Math.max(ye,0),Ke=Math.min(Ke,we.count)):qe!=null&&(ye=Math.max(ye,0),Ke=Math.min(Ke,qe.count));const Tt=Ke-ye;if(Tt<0||Tt===1/0)return;pe.setup(G,O,_e,W,we);let lt,ct=Y;if(we!==null&&(lt=g.get(we),ct=ve,ct.setIndex(lt)),G.isMesh)O.wireframe===!0?(Me.setLineWidth(O.wireframeLinewidth*Jt()),ct.setMode(k.LINES)):ct.setMode(k.TRIANGLES);else if(G.isLine){let Vt=O.linewidth;Vt===void 0&&(Vt=1),Me.setLineWidth(Vt*Jt()),G.isLineSegments?ct.setMode(k.LINES):G.isLineLoop?ct.setMode(k.LINE_LOOP):ct.setMode(k.LINE_STRIP)}else G.isPoints?ct.setMode(k.POINTS):G.isSprite&&ct.setMode(k.TRIANGLES);if(G.isBatchedMesh)if(st.get("WEBGL_multi_draw"))ct.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Vt=G._multiDrawStarts,Ce=G._multiDrawCounts,Ct=G._multiDrawCount,tt=we?g.get(we).bytesPerElement:1,pi=Pe.get(O).currentProgram.getUniforms();for(let Kt=0;Kt<Ct;Kt++)pi.setValue(k,"_gl_DrawID",Kt),ct.render(Vt[Kt]/tt,Ce[Kt])}else if(G.isInstancedMesh)ct.renderInstances(ye,Tt,G.count);else if(W.isInstancedBufferGeometry){const Vt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ce=Math.min(W.instanceCount,Vt);ct.renderInstances(ye,Tt,Ce)}else ct.render(ye,Tt)};function qi(v,D,W,O){N!==null&&v.isNodeMaterial&&N.setObject(O,v),Rt===!0&&ee.setState(v,W,!1),v.transparent===!0&&v.side===Fi&&v.forceSinglePass===!1?(v.side=ui,v.needsUpdate=!0,Bi(v,D,O),v.side=rn,v.needsUpdate=!0,Bi(v,D,O),v.side=Fi):Bi(v,D,O)}this.compile=function(v,D,W=null){W===null&&(W=v),N!==null&&N.renderStart(v,D,W),y=J.get(W),y.init(D),A.push(y),W.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(y.pushLight(G),G.castShadow&&y.pushShadow(G))}),v!==W&&v.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(y.pushLight(G),G.castShadow&&y.pushShadow(G))}),y.setupLights(),N!==null&&N.updateLights(y.state.lightsArray),Qt=this.localClippingEnabled,Rt=ee.init(this.clippingPlanes,Qt),Rt===!0&&ee.setGlobalState(this.clippingPlanes,D),N!==null&&ge.render(y.state.shadowsArray,W,D);const O=new Set;return v.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const de=G.material;if(de)if(Array.isArray(de))for(let Re=0;Re<de.length;Re++){const _e=de[Re];qi(_e,W,D,G),O.add(_e)}else qi(de,W,D,G),O.add(de)}),y=A.pop(),N!==null&&N.renderEnd(),O},this.compileAsync=function(v,D,W=null){const O=this.compile(v,D,W);return new Promise(G=>{function de(){if(O.forEach(function(Re){const we=Pe.get(Re).currentProgram;(we===void 0||we.isReady())&&O.delete(Re)}),O.size===0){G(v);return}setTimeout(de,10)}st.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let yn=null;function zt(v){yn&&yn(v)}function pt(){mt.stop()}function vt(){mt.start()}const mt=new cr;mt.setAnimationLoop(zt),typeof self<"u"&&mt.setContext(self),this.setAnimationLoop=function(v){yn=v,ce.setAnimationLoop(v),v===null?mt.stop():mt.start()},ce.addEventListener("sessionstart",pt),ce.addEventListener("sessionend",vt),this.render=function(v,D){if(D!==void 0&&D.isCamera!==!0){At("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(v,D);const W=ce.enabled===!0&&ce.isPresenting===!0,O=z!==null&&(ae===null||W)&&z.begin(I,ae);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(D),D=ce.getCamera()),v.isScene===!0&&v.onBeforeRender(I,v,D,ae),y=J.get(v,A.length),y.init(D),y.state.textureUnits=Ve.getTextureUnits(),A.push(y),ft.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Ot.setFromArrayCamera(D):$e.setFromProjectionMatrix(ft,Aa,D.reversedDepth),Qt=this.localClippingEnabled,Rt=ee.init(this.clippingPlanes,Qt),P=me.get(v,m.length),P.init(),m.push(P),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){const Re=I.xr.getDepthSensingMesh();Re!==null&&Nt(Re,D,-1/0,I.sortObjects)}Nt(v,D,0,I.sortObjects),P.finish(),N!==null&&N.updateLights(y.state.lightsArray),I.sortObjects===!0&&P.sort(Ne,rt),jt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,jt&&C.addToRenderList(P,v),this.info.autoReset===!0&&this.info.reset(),Rt===!0&&ee.beginShadows();const G=y.state.shadowsArray;if(ge.render(G,v,D),Rt===!0&&ee.endShadows(),(O&&z.hasRenderPass())===!1){const Re=P.opaque,_e=P.transmissive;if(y.setupLights(),D.isArrayCamera){const we=D.cameras;if(_e.length>0)for(let Ie=0,He=we.length;Ie<He;Ie++){const qe=we[Ie];Wn(Re,_e,v,qe)}jt&&C.render(v);for(let Ie=0,He=we.length;Ie<He;Ie++){const qe=we[Ie];Ki(P,v,qe,qe.viewport)}}else _e.length>0&&Wn(Re,_e,v,D),jt&&C.render(v),Ki(P,v,D)}ae!==null&&X===0&&(Ve.updateMultisampleRenderTarget(ae),Ve.updateRenderTargetMipmap(ae)),O&&z.end(I),v.isScene===!0&&v.onAfterRender(I,v,D),pe.resetDefaultState(),Q=-1,H=null,A.pop(),A.length>0?(y=A[A.length-1],Ve.setTextureUnits(y.state.textureUnits),Rt===!0&&ee.setGlobalState(I.clippingPlanes,y.state.camera)):y=null,m.pop(),m.length>0?P=m[m.length-1]:P=null,N!==null&&N.renderEnd()};function Nt(v,D,W,O){if(v.visible===!1)return;if(v.layers.test(D.layers)){if(v.isGroup)W=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(D);else if(v.isLight)y.pushLight(v),v.castShadow&&y.pushShadow(v);else if(v.isSprite){const Re=D.isArrayCamera?Ot:$e;if(!v.frustumCulled||v.intersectsFrustum(Re)){O&&Gt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ft);const _e=re.update(v),we=v.material;we.visible&&P.push(v,_e,we,W,Gt.z,null,D)}}else if(v.isMesh||v.isLine||v.isPoints){const Re=D.isArrayCamera?Ot:$e;if(!v.frustumCulled||v.intersectsFrustum(Re)){const _e=re.update(v),we=v.material;if(O&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Gt.copy(v.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Gt.copy(_e.boundingSphere.center)),Gt.applyMatrix4(v.matrixWorld).applyMatrix4(ft)),Array.isArray(we)){const Ie=_e.groups;for(let He=0,qe=Ie.length;He<qe;He++){const ye=Ie[He],Ke=we[ye.materialIndex];Ke&&Ke.visible&&P.push(v,_e,Ke,W,Gt.z,ye,D)}}else we.visible&&P.push(v,_e,we,W,Gt.z,null,D)}}}const de=v.children;for(let Re=0,_e=de.length;Re<_e;Re++)Nt(de[Re],D,W,O)}function Ki(v,D,W,O){const{opaque:G,transmissive:de,transparent:Re}=v;y.setupLightsView(W),Rt===!0&&ee.setGlobalState(I.clippingPlanes,W),O&&Me.viewport(ie.copy(O)),G.length>0&&Di(G,D,W),de.length>0&&Di(de,D,W),Re.length>0&&Di(Re,D,W),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Wn(v,D,W,O){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[O.id]===void 0){const ye=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[O.id]=new xi(1,1,{generateMipmaps:!0,type:ye?Gi:Ri,minFilter:tn,samples:Math.max(4,We.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pt.workingColorSpace})}const de=y.state.transmissionRenderTarget[O.id],Re=O.viewport||ie;de.setSize(Re.z*I.transmissionResolutionScale,Re.w*I.transmissionResolutionScale);const _e=I.getRenderTarget(),we=I.getActiveCubeFace(),Ie=I.getActiveMipmapLevel();I.setRenderTarget(de),I.getClearColor(V),j=I.getClearAlpha(),j<1&&I.setClearColor(16777215,.5),I.clear(),jt&&C.render(W);const He=I.toneMapping;I.toneMapping=Oi;const qe=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),y.setupLightsView(O),Rt===!0&&ee.setGlobalState(I.clippingPlanes,O),Di(v,W,O),Ve.updateMultisampleRenderTarget(de),Ve.updateRenderTargetMipmap(de),st.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let Ke=0,Tt=D.length;Ke<Tt;Ke++){const lt=D[Ke],{object:ct,geometry:Vt,material:Ce,group:Ct}=lt;if(Ce.side===Fi&&ct.layers.test(O.layers)){const tt=Ce.side;Ce.side=ui,Ce.needsUpdate=!0,Zi(ct,W,O,Vt,Ce,Ct),Ce.side=tt,Ce.needsUpdate=!0,ye=!0}}ye===!0&&(Ve.updateMultisampleRenderTarget(de),Ve.updateRenderTargetMipmap(de))}I.setRenderTarget(_e,we,Ie),I.setClearColor(V,j),qe!==void 0&&(O.viewport=qe),I.toneMapping=He}function Di(v,D,W){const O=D.isScene===!0?D.overrideMaterial:null;for(let G=0,de=v.length;G<de;G++){const Re=v[G],{object:_e,geometry:we,group:Ie}=Re;let He=Re.material;He.allowOverride===!0&&O!==null&&(He=O),_e.layers.test(W.layers)&&Zi(_e,D,W,we,He,Ie)}}function Zi(v,D,W,O,G,de){N!==null&&G.isNodeMaterial&&N.setObject(v,G),v.onBeforeRender(I,D,W,O,G,de),v.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),G.onBeforeRender(I,D,W,O,v,de),G.transparent===!0&&G.side===Fi&&G.forceSinglePass===!1?(G.side=ui,G.needsUpdate=!0,I.renderBufferDirect(W,D,O,G,v,de),G.side=rn,G.needsUpdate=!0,I.renderBufferDirect(W,D,O,G,v,de),G.side=Fi):I.renderBufferDirect(W,D,O,G,v,de),v.onAfterRender(I,D,W,O,G,de)}function Xn(v){let D=0;for(const W of v)W.texture!==null&&D++;return D}function Bi(v,D,W){D.isScene!==!0&&(D=wt);const O=Pe.get(v),G=y.state.lights,de=y.state.shadowsArray,Re=G.state.version,_e=ne.getParameters(v,G.state,de,D,W,y.state.lightProbeGridArray),we=ne.getProgramCacheKey(_e);let Ie=O.programs;O.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,O.fog=D.fog;const He=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;O.envMap=E.get(v.envMap||O.environment,He),O.envMapRotation=O.environment!==null&&v.envMap===null?D.environmentRotation:v.envMapRotation,Ie===void 0&&(v.addEventListener("dispose",nt),Ie=new Map,O.programs=Ie,O.programVariants=new Map);let qe=Ie.get(we);if(qe!==void 0){if(O.currentProgram===qe&&O.lightsStateVersion===Re)return Yn(v,_e),qe}else _e.uniforms=ne.getUniforms(v),N!==null&&v.isNodeMaterial&&N.build(v,W,_e),v.onBeforeCompile(_e,I),qe=ne.acquireProgram(_e,we),Ie.set(we,qe),O.uniforms=_e.uniforms;const ye=O.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(ye.clippingPlanes=ee.uniform),Yn(v,_e),O.needsLights=Ms(v),O.lightsStateVersion=Re,O.needsLights&&(ye.ambientLightColor.value=G.state.ambient,ye.lightProbe.value=G.state.probe,ye.sunLights.value=G.state.sun,ye.sunLightShadows.value=G.state.sunShadow,ye.directionalLights.value=G.state.directional,ye.directionalLightShadows.value=G.state.directionalShadow,ye.spotLights.value=G.state.spot,ye.spotLightShadows.value=G.state.spotShadow,ye.rectAreaLights.value=G.state.rectArea,ye.ltc_1.value=G.state.rectAreaLTC1,ye.ltc_2.value=G.state.rectAreaLTC2,ye.pointLights.value=G.state.point,ye.pointLightShadows.value=G.state.pointShadow,ye.hemisphereLights.value=G.state.hemi,ye.sunShadowMatrix.value=G.state.sunShadowMatrix,ye.sunShadowCascade.value=G.state.sunShadowCascade,ye.directionalShadowMatrix.value=G.state.directionalShadowMatrix,ye.spotLightMatrix.value=G.state.spotLightMatrix,ye.spotLightMap.value=G.state.spotLightMap,ye.pointShadowMatrix.value=G.state.pointShadowMatrix),O.numLightProbeGrids=Xn(y.state.lightProbeGridArray),O.currentProgram=qe,O.uniformsList=null,qe}function Pn(v,D,W,O,G){const de=Pe.get(v),Re=de.currentProgram.id+","+O+","+G;let _e=de.programVariants.get(Re);return _e===void 0?(_e=Bi(v,D,W),de.programVariants.set(Re,_e)):(de.currentProgram=_e,de.uniformsList=null,de.outputColorSpace=O,de.toneMapping=G),_e}function cn(v){if(v.uniformsList===null){const D=v.currentProgram.getUniforms();v.uniformsList=hs.seqWithValue(D.seq,v.uniforms)}return v.uniformsList}function Yn(v,D){const W=Pe.get(v);W.outputColorSpace=D.outputColorSpace,W.batching=D.batching,W.batchingColor=D.batchingColor,W.instancing=D.instancing,W.instancingColor=D.instancingColor,W.instancingMorph=D.instancingMorph,W.skinning=D.skinning,W.morphTargets=D.morphTargets,W.morphNormals=D.morphNormals,W.morphColors=D.morphColors,W.morphTargetsCount=D.morphTargetsCount,W.numClippingPlanes=D.numClippingPlanes,W.numIntersection=D.numClipIntersection,W.vertexAlphas=D.vertexAlphas,W.vertexTangents=D.vertexTangents,W.toneMapping=D.toneMapping}function Rn(v,D,W,O,G){D.isScene!==!0&&(D=wt),Ve.resetTextureUnits();const de=D.fog,Re=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?D.environment:null,_e=ae===null?I.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Pt.workingColorSpace,we=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Ie=E.get(O.envMap||Re,we),He=O.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,qe=!!W.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),ye=!!W.morphAttributes.position,Ke=!!W.morphAttributes.normal,Tt=!!W.morphAttributes.color;let lt=Oi;O.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(lt=I.toneMapping);const ct=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Vt=ct!==void 0?ct.length:0,Ce=Pe.get(O),Ct=y.state.lights;if(Rt===!0&&(Qt===!0||v!==H)){const St=v===H&&O.id===Q;ee.setState(O,v,St)}let tt=!1,pi=!1;O.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==Ct.state.version||G.isBatchedMesh&&Ce.batching===!1||!G.isBatchedMesh&&Ce.batching===!0||G.isBatchedMesh&&Ce.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ce.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ce.instancing===!1||!G.isInstancedMesh&&Ce.instancing===!0||G.isSkinnedMesh&&Ce.skinning===!1||!G.isSkinnedMesh&&Ce.skinning===!0||G.isInstancedMesh&&Ce.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ce.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ce.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ce.instancingMorph===!1&&G.morphTexture!==null||Ce.envMap!==Ie||O.fog===!0&&Ce.fog!==de||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ee.numPlanes||Ce.numIntersection!==ee.numIntersection)||Ce.vertexAlphas!==He||Ce.vertexTangents!==qe||Ce.morphTargets!==ye||Ce.morphNormals!==Ke||Ce.morphColors!==Tt||Ce.morphTargetsCount!==Vt||Ce.numLightProbeGrids!==Xn(y.state.lightProbeGridArray)?tt=!0:(Ce.outputColorSpace!==_e||Ce.toneMapping!==lt)&&(pi=!0):(tt=!0,Ce.__version=O.version);let Kt=Ce.currentProgram;(tt===!0||pi===!0)&&(Kt=pi===!0?Pn(O,D,G,_e,lt):Bi(O,D,G),N&&O.isNodeMaterial&&N.onUpdateProgram(O,Kt,Ce));let hn=!1,Si=!1,Ai=!1;const Je=Kt.getUniforms(),Wt=Ce.uniforms;if(Me.useProgram(Kt.program)&&(hn=!0,Si=!0,Ai=!0),O.id!==Q&&(Q=O.id,Si=!0),hn||H!==v){Me.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Je.setValue(k,"projectionMatrix",v.projectionMatrix),Je.setValue(k,"viewMatrix",v.matrixWorldInverse);const kt=Je.map.cameraPosition;kt!==void 0&&kt.setValue(k,ti.setFromMatrixPosition(v.matrixWorld)),We.logarithmicDepthBuffer&&Je.setValue(k,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Je.setValue(k,"isOrthographic",v.isOrthographicCamera===!0),H!==v&&(H=v,Si=!0,Ai=!0)}if(Ce.needsLights&&(Ct.state.sunShadowMap.length>0&&Je.setValue(k,"sunShadowMap",Ct.state.sunShadowMap,Ve),Ct.state.directionalShadowMap.length>0&&Je.setValue(k,"directionalShadowMap",Ct.state.directionalShadowMap,Ve),Ct.state.spotShadowMap.length>0&&Je.setValue(k,"spotShadowMap",Ct.state.spotShadowMap,Ve),Ct.state.pointShadowMap.length>0&&Je.setValue(k,"pointShadowMap",Ct.state.pointShadowMap,Ve)),G.isSkinnedMesh){Je.setOptional(k,G,"bindMatrix"),Je.setOptional(k,G,"bindMatrixInverse");const St=G.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),Je.setValue(k,"boneTexture",St.boneTexture,Ve))}G.isBatchedMesh&&(Je.setOptional(k,G,"batchingTexture"),Je.setValue(k,"batchingTexture",G._matricesTexture,Ve),Je.setOptional(k,G,"batchingIdTexture"),Je.setValue(k,"batchingIdTexture",G._indirectTexture,Ve),Je.setOptional(k,G,"batchingColorTexture"),G._colorsTexture!==null&&Je.setValue(k,"batchingColorTexture",G._colorsTexture,Ve));const oi=W.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&te.update(G,W,Kt),(Si||Ce.receiveShadow!==G.receiveShadow)&&(Ce.receiveShadow=G.receiveShadow,Je.setValue(k,"receiveShadow",G.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&D.environment!==null&&(Wt.envMapIntensity.value=D.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=ep()),Si){if(Je.setValue(k,"toneMappingExposure",I.toneMappingExposure),Ce.needsLights&&Cn(Wt,Ai),de&&O.fog===!0&&fe.refreshFogUniforms(Wt,de),fe.refreshMaterialUniforms(Wt,O,Se,xe,y.state.transmissionRenderTarget[v.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){const St=w;let kt=0;for(const Ft of y.state.lightProbeGridArray)Ft.texture!==null&&(St.textures[kt]=Ft.texture,St.min[kt]=Ft.boundingBox.min,St.max[kt]=Ft.boundingBox.max,St.resolution[kt]=Ft.resolution,kt++);for(const Ft in St)St[Ft].length=kt;Wt.probesSH.value=St.textures,Wt.probesMin.value=St.min,Wt.probesMax.value=St.max,Wt.probesResolution.value=St.resolution}hs.upload(k,cn(Ce),Wt,Ve)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(hs.upload(k,cn(Ce),Wt,Ve),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Je.setValue(k,"center",G.center),Je.setValue(k,"modelViewMatrix",G.modelViewMatrix),Je.setValue(k,"normalMatrix",G.normalMatrix),Je.setValue(k,"modelMatrix",G.matrixWorld),O.uniformsGroups!==void 0){const St=O.uniformsGroups;for(let kt=0,Ft=St.length;kt<Ft;kt++){const dn=St[kt];Le.update(dn,Kt),Le.bind(dn,Kt)}}return Kt}function Cn(v,D){v.ambientLightColor.needsUpdate=D,v.lightProbe.needsUpdate=D,v.sunLights.needsUpdate=D,v.sunLightShadows.needsUpdate=D,v.directionalLights.needsUpdate=D,v.directionalLightShadows.needsUpdate=D,v.pointLights.needsUpdate=D,v.pointLightShadows.needsUpdate=D,v.spotLights.needsUpdate=D,v.spotLightShadows.needsUpdate=D,v.rectAreaLights.needsUpdate=D,v.hemisphereLights.needsUpdate=D}function Ms(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(v,D,W){const O=Pe.get(v);O.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Pe.get(v.texture).__webglTexture=D,Pe.get(v.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:W,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,D){const W=Pe.get(v);W.__webglFramebuffer=D,W.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(v,D=0,W=0){ae=v,Z=D,X=W;let O=null,G=!1,de=!1;if(v){const _e=Pe.get(v);if(_e.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(k.FRAMEBUFFER,_e.__webglFramebuffer),ie.copy(v.viewport),ue.copy(v.scissor),Ee=v.scissorTest,Me.viewport(ie),Me.scissor(ue),Me.setScissorTest(Ee),Q=-1;return}else if(_e.__webglFramebuffer===void 0)Ve.setupRenderTarget(v);else if(_e.__hasExternalTextures)Ve.rebindTextures(v,Pe.get(v.texture).__webglTexture,Pe.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){const He=v.depthTexture;if(_e.__boundDepthTexture!==He){if(He!==null&&Pe.has(He)&&(v.width!==He.image.width||v.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(v)}}const we=v.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(de=!0);const Ie=Pe.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ie[D])?O=Ie[D][W]:O=Ie[D],G=!0):v.samples>0&&Ve.useMultisampledRTT(v)===!1?O=Pe.get(v).__webglMultisampledFramebuffer:Array.isArray(Ie)?O=Ie[W]:O=Ie,ie.copy(v.viewport),ue.copy(v.scissor),Ee=v.scissorTest}else ie.copy(Be).multiplyScalar(Se).floor(),ue.copy(dt).multiplyScalar(Se).floor(),Ee=at;if(W!==0&&(O=B),Me.bindFramebuffer(k.FRAMEBUFFER,O)&&Me.drawBuffers(v,O),Me.viewport(ie),Me.scissor(ue),Me.setScissorTest(Ee),G){const _e=Pe.get(v.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+D,_e.__webglTexture,W)}else if(de){const _e=D;for(let we=0;we<v.textures.length;we++){const Ie=Pe.get(v.textures[we]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+we,Ie.__webglTexture,W,_e)}}else if(v!==null&&W!==0){const _e=Pe.get(v.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_e.__webglTexture,W)}Q=-1};function qn(v){const D=Pe.get(v);return(D.__readFormat!==v.format||D.__readType!==v.type)&&(D.__readFormat=v.format,D.__readType=v.type,D.__formatReadable=We.textureFormatReadable(v.format),D.__typeReadable=We.textureTypeReadable(v.type)),D}this.readRenderTargetPixels=function(v,D,W,O,G,de,Re,_e=0){if(!(v&&v.isWebGLRenderTarget)){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Pe.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Re!==void 0&&(we=we[Re],Array.isArray(we)&&(we=we[0])),we){Me.bindFramebuffer(k.FRAMEBUFFER,we);try{const Ie=v.textures[_e],He=Ie.format,qe=Ie.type;v.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+_e);const ye=qn(Ie);if(ye.__formatReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=v.width-O&&W>=0&&W<=v.height-G&&k.readPixels(D,W,O,G,he.convert(He),he.convert(qe),de)}finally{const Ie=ae!==null?Pe.get(ae).__webglFramebuffer:null;Me.bindFramebuffer(k.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(v,D,W,O,G,de,Re,_e=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Pe.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Re!==void 0&&(we=we[Re],Array.isArray(we)&&(we=we[0])),we)if(D>=0&&D<=v.width-O&&W>=0&&W<=v.height-G){Me.bindFramebuffer(k.FRAMEBUFFER,we);const Ie=v.textures[_e],He=Ie.format,qe=Ie.type;v.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+_e);const ye=qn(Ie);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ke=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ke),k.bufferData(k.PIXEL_PACK_BUFFER,de.byteLength,k.STREAM_READ),k.readPixels(D,W,O,G,he.convert(He),he.convert(qe),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);const Tt=ae!==null?Pe.get(ae).__webglFramebuffer:null;Me.bindFramebuffer(k.FRAMEBUFFER,Tt);const lt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Br(k,lt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ke),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,de),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ke),k.deleteSync(lt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,D=null,W=0){const O=Math.pow(2,-W),G=Math.floor(v.image.width*O),de=Math.floor(v.image.height*O),Re=D!==null?D.x:0,_e=D!==null?D.y:0;Ve.setTexture2D(v,0),k.copyTexSubImage2D(k.TEXTURE_2D,W,0,0,Re,_e,G,de),Me.unbindTexture()},this.copyTextureToTexture=function(v,D,W=null,O=null,G=0,de=0){let Re,_e,we,Ie,He,qe,ye,Ke,Tt;const lt=v.isCompressedTexture?v.mipmaps[de]:v.image;if(W!==null)Re=W.max.x-W.min.x,_e=W.max.y-W.min.y,we=W.isBox3?W.max.z-W.min.z:1,Ie=W.min.x,He=W.min.y,qe=W.isBox3?W.min.z:0;else{const Je=Math.pow(2,-G);Re=Math.floor(lt.width*Je),_e=Math.floor(lt.height*Je),v.isDataArrayTexture?we=lt.depth:v.isData3DTexture?we=Math.floor(lt.depth*Je):we=1,Ie=0,He=0,qe=0}O!==null?(ye=O.x,Ke=O.y,Tt=O.z):(ye=0,Ke=0,Tt=0);const ct=he.convert(D.format),Vt=he.convert(D.type);let Ce;D.isData3DTexture?(Ve.setTexture3D(D,0),Ce=k.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ve.setTexture2DArray(D,0),Ce=k.TEXTURE_2D_ARRAY):(Ve.setTexture2D(D,0),Ce=k.TEXTURE_2D),Me.activeTexture(k.TEXTURE0),Me.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,D.flipY),Me.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),Me.pixelStorei(k.UNPACK_ALIGNMENT,D.unpackAlignment);const Ct=Me.getParameter(k.UNPACK_ROW_LENGTH),tt=Me.getParameter(k.UNPACK_IMAGE_HEIGHT),pi=Me.getParameter(k.UNPACK_SKIP_PIXELS),Kt=Me.getParameter(k.UNPACK_SKIP_ROWS),hn=Me.getParameter(k.UNPACK_SKIP_IMAGES);Me.pixelStorei(k.UNPACK_ROW_LENGTH,lt.width),Me.pixelStorei(k.UNPACK_IMAGE_HEIGHT,lt.height),Me.pixelStorei(k.UNPACK_SKIP_PIXELS,Ie),Me.pixelStorei(k.UNPACK_SKIP_ROWS,He),Me.pixelStorei(k.UNPACK_SKIP_IMAGES,qe);const Si=v.isDataArrayTexture||v.isData3DTexture,Ai=D.isDataArrayTexture||D.isData3DTexture;if(v.isDepthTexture){const Je=Pe.get(v),Wt=Pe.get(D),oi=Pe.get(Je.__renderTarget),St=Pe.get(Wt.__renderTarget);Me.bindFramebuffer(k.READ_FRAMEBUFFER,oi.__webglFramebuffer),Me.bindFramebuffer(k.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let kt=0;kt<we;kt++)Si&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Pe.get(v).__webglTexture,G,qe+kt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Pe.get(D).__webglTexture,de,Tt+kt)),k.blitFramebuffer(Ie,He,Ie+Re,He+_e,ye,Ke,ye+Re,Ke+_e,k.DEPTH_BUFFER_BIT,k.NEAREST);Me.bindFramebuffer(k.READ_FRAMEBUFFER,null),Me.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(G!==0||v.isRenderTargetTexture||Pe.has(v)){const Je=Pe.get(v),Wt=Pe.get(D);Me.bindFramebuffer(k.READ_FRAMEBUFFER,R),Me.bindFramebuffer(k.DRAW_FRAMEBUFFER,q);for(let oi=0;oi<we;oi++)Si?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Je.__webglTexture,G,qe+oi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Je.__webglTexture,G),Ai?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Wt.__webglTexture,de,Tt+oi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Wt.__webglTexture,de),G!==0?k.blitFramebuffer(Ie,He,Ie+Re,He+_e,ye,Ke,ye+Re,Ke+_e,k.COLOR_BUFFER_BIT,k.NEAREST):Ai?k.copyTexSubImage3D(Ce,de,ye,Ke,Tt+oi,Ie,He,Re,_e):k.copyTexSubImage2D(Ce,de,ye,Ke,Ie,He,Re,_e);Me.bindFramebuffer(k.READ_FRAMEBUFFER,null),Me.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ai?v.isDataTexture||v.isData3DTexture?k.texSubImage3D(Ce,de,ye,Ke,Tt,Re,_e,we,ct,Vt,lt.data):D.isCompressedArrayTexture?k.compressedTexSubImage3D(Ce,de,ye,Ke,Tt,Re,_e,we,ct,lt.data):k.texSubImage3D(Ce,de,ye,Ke,Tt,Re,_e,we,ct,Vt,lt):v.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,de,ye,Ke,Re,_e,ct,Vt,lt.data):v.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,de,ye,Ke,lt.width,lt.height,ct,lt.data):k.texSubImage2D(k.TEXTURE_2D,de,ye,Ke,Re,_e,ct,Vt,lt);Me.pixelStorei(k.UNPACK_ROW_LENGTH,Ct),Me.pixelStorei(k.UNPACK_IMAGE_HEIGHT,tt),Me.pixelStorei(k.UNPACK_SKIP_PIXELS,pi),Me.pixelStorei(k.UNPACK_SKIP_ROWS,Kt),Me.pixelStorei(k.UNPACK_SKIP_IMAGES,hn),de===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&k.generateMipmap(Ce),Me.unbindTexture()},this.initRenderTarget=function(v){Pe.get(v).__webglFramebuffer===void 0&&Ve.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Ve.setTextureCube(v,0):v.isData3DTexture?Ve.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Ve.setTexture2DArray(v,0):Ve.setTexture2D(v,0),Me.unbindTexture()},this.resetState=function(){Z=0,X=0,ae=null,Me.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Aa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Pt._getUnpackColorSpace()}}const ip=["black","siamese","ragdoll","orange-tabby","calico","tuxedo"],np=.72,Co=5;function is(i){return(i==null?void 0:i.builtin)===!0&&ip.some(t=>t===i.id)}const sp=8.1,ap=24.5*Math.PI/180,an=2*sp*Math.tan(11*Math.PI/180)/768,Lo=15e3;function op(i,t,e){return e.set((502.57-512)*an,-176*an,0).applyQuaternion(t).add(i)}let Mi=null;function $s(){if(!Mi)return;const i=Mi;Mi=null,i.plane.removeFromParent(),i.destroy()}function rp(i){const n=Math.max(1,Math.ceil(1536*i)),s=Math.max(1,Math.ceil(592*i));if(Mi&&Mi.widthPx===n&&Mi.heightPx===s)return Mi.plane.removeFromParent(),Mi.clear(),Mi;$s();const a=document.createElement("canvas");a.width=n,a.height=s;const o=a.getContext("2d");if(!o)throw new Error("Canvas 2D unavailable");const r=a.width/1536,h=a.height/592;o.setTransform(r,0,0,h,0,0);const d=new bi(a);d.colorSpace=fi,d.generateMipmaps=!1,d.minFilter=vi;const x=new Ae(new Ci(1536*an,592*an),new ot({map:d,transparent:!0,depthWrite:!1,toneMapped:!1}));return x.position.set((1536/2-502.57)*an,(560-592/2)*an,0),Mi={widthPx:n,heightPx:s,plane:x,ctx:o,clear(){o.setTransform(r,0,0,h,0,0),o.clearRect(0,0,1536,592)},refresh(){d.needsUpdate=!0},destroy(){d.dispose(),x.geometry.dispose(),x.material.dispose(),a.width=a.height=1}},Mi}class lp{mesh=new it;state="pending";requestedAt=performance.now();cats;actorScene;startedAt;startOffset=0;drawnTime=0;lastFrame=-1;disposed=!1;constructor(t,e,n,s,a,o,r,h,d){this.mesh.visible=!1,this.mesh.rotation.x=-ap,op(t,this.mesh.quaternion,this.mesh.position),this.prepare(e,n,s,a,o,r,h,d)}async prepare(t,e,n,s,a,o,r,h){try{const{HandoverCancelledError:d,prepareActorScene:x,setHandoverActorLayerFlushHandler:_,setHandoverCacheFlushedHandler:f,setHandoverPrepareTrimHandler:l}=await as(async()=>{const{HandoverCancelledError:T,prepareActorScene:w,setHandoverActorLayerFlushHandler:P,setHandoverCacheFlushedHandler:y,setHandoverPrepareTrimHandler:m}=await import("./scene-JqrmC6BG.js").then(A=>A.g);return{HandoverCancelledError:T,prepareActorScene:w,setHandoverActorLayerFlushHandler:P,setHandoverCacheFlushedHandler:y,setHandoverPrepareTrimHandler:m}},__vite__mapDeps([0,1]),import.meta.url);_($s),o&&f(o),r&&l(r);const S=()=>this.disposed||this.state!=="pending";if(S())return;let b;try{b=await x(t,e,a,S)}catch(T){if(T instanceof d||S())return;throw T}if(S()){b.dispose();return}let c=!1;if(s){const T=await s(this);if(S()){b.dispose();return}if(!T)throw b.dispose(),new Error("Stage unavailable");c=T===!0}if(S()){b.dispose();return}this.startOffset=c?0:.36;const u=an*n(),M=Number.isFinite(u)?Jl.clamp(u,.5,1):.75;this.cats=rp(M),this.mesh.add(this.cats.plane),this.actorScene=b,h==null||h()}catch(d){if(this.disposed)return;console.warn("[KuroCat] CastHandover prepare failed:",d),this.state="failed",h==null||h()}}get currentTime(){return this.drawnTime}get isReady(){return!!(this.actorScene&&this.cats)||this.state!=="pending"}poll(t=50){var o,r,h,d;if(this.disposed||this.state==="failed"||this.state==="ended")return this.state;if(!this.actorScene||!this.cats)return performance.now()-this.requestedAt>Lo&&(console.warn("[KuroCat] CastHandover prepare timed out after",Lo,"ms"),this.state="failed"),this.state;const e=performance.now();this.startedAt??(this.startedAt=e);const n=this.startOffset+(e-this.startedAt)/1e3;if(n>=Co)return this.state="ended",this.drawnTime=Co,this.state;const s=t<=30?30:50,a=Math.floor(n*s);if(a!==this.lastFrame){this.lastFrame=a,this.drawnTime=a/s;try{this.cats.clear(),this.actorScene.paintCats(this.cats.ctx,this.drawnTime),this.cats.refresh()}catch(x){return console.warn("[KuroCat] CastHandover frame paint failed:",x),this.state="failed",this.state}try{(r=(o=this.actorScene).pumpWarmup)==null||r.call(o,4)}catch(x){console.warn("[KuroCat] CastHandover warmup failed:",x)}}else try{(d=(h=this.actorScene).pumpWarmup)==null||d.call(h,6)}catch(x){console.warn("[KuroCat] CastHandover warmup failed:",x)}return this.state="playing",this.state}dispose(){var t;this.disposed=!0,this.mesh.removeFromParent(),this.mesh.clear(),this.cats&&(this.cats.plane.removeFromParent(),this.cats.clear(),this.cats=void 0),(t=this.actorScene)==null||t.dispose(),this.actorScene=void 0}}let Do=0;function Io(i,t,e){if(!Number.isFinite(i.baseWidth)||!Number.isFinite(i.baseHeight)||!Number.isFinite(t)||!Number.isFinite(e)||i.baseWidth<=0||i.baseHeight<=0||t<=0||e<=0)return i;const n=Math.abs(e-i.baseHeight)>2?e/i.baseHeight:1,s=i.baseWidth*n,a=t+2<s?t/i.baseWidth:n,o=i.baseWidth*a,r=i.baseHeight*n;return{baseWidth:o,baseHeight:r,width:Math.max(o,i.width*a),height:Math.max(r,i.height*n),offsetX:i.offsetX*a,offsetY:i.offsetY*n}}class cp{constructor(t,e,n){this.host=t,this.canvas=e,this.onGeometry=n}active=null;get geometry(){var t;return((t=this.active)==null?void 0:t.geometry)??null}owns(t){var e;return((e=this.active)==null?void 0:e.id)===t&&!this.active.closing}async begin(){if(this.active&&!this.active.closing){if(this.active.ready)return!0;if(this.active.beginPromise)return this.active.beginPromise}const t=this.geometry,e=this.canvas.getBoundingClientRect(),n=(t==null?void 0:t.baseWidth)??e.width,s=(t==null?void 0:t.baseHeight)??e.height,a=Do=Math.max(Date.now()*1e3,Do+1),o=this.active={id:a,closing:!1,ready:!1,geometry:{baseWidth:n,baseHeight:s,width:n,height:s,offsetX:0,offsetY:0}};this.onGeometry(o.geometry);const r=(async()=>{try{const h=await this.host.begin(a);if(!this.owns(a))return!1;if(!h||![h.baseWidth,h.baseHeight,h.width,h.height].every(f=>Number.isFinite(f)&&f>0)||!Number.isFinite(h.offsetX)||!Number.isFinite(h.offsetY))throw new Error("Invalid stage geometry");if(h.width<=h.baseWidth+2)return o.geometry=Io(h,e.width,e.height),await this.end(),!1;const d=Io(h,e.width,e.height);if(d.width<=d.baseWidth+2)return o.geometry=d,await this.end(),!1;o.geometry=d,this.onGeometry(d);let x=-1,_=0;for(let f=0;f<50&&this.owns(a);f++){const l=this.canvas.getBoundingClientRect();if(Math.abs(l.width-d.width)<=2&&Math.abs(l.height-d.height)<=2)return o.ready=!0,!0;if(d.width>d.baseWidth+80&&l.width>=d.baseWidth+80&&Math.abs(l.height-d.height)<=2){if(Math.abs(l.width-x)<=1?_++:(x=l.width,_=1),f>=6&&_>=3){const S={...d,width:l.width,height:l.height};return o.geometry=S,this.onGeometry(S),o.ready=!0,!0}}else x=l.width,_=0;await new Promise(S=>window.setTimeout(S,16))}}catch{}return this.owns(a)&&await this.end(),!1})();return o.beginPromise=r,r}async end(){var e,n;const t=this.active;if(!(!t||t.closing)){t.closing=!0;try{await this.host.end(t.id);for(let s=0;s<40&&this.active===t;s++){const a=this.canvas.getBoundingClientRect(),o=t.geometry;if(a.width<=o.baseWidth+2)break;await new Promise(r=>window.setTimeout(r,16))}}catch{}finally{this.active===t&&(this.active=null,(n=(e=this.host).onSettled)==null||n.call(e),this.onGeometry(null))}}}}const Wi=16,hp=`
  float rootK = 1.0 - smoothstep(0.0, 0.22, along);
  float rootPush = 0.07 * rootK * rootK;
  mv.xyz += normalize(mv.xyz) * rootPush;
`;function _t(i,t){if(!i)return{hex:t};const e=i.trim();if(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(e))return{hex:e};const n=e.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([0-9.]+))?\s*\)$/i);if(n){const s=Math.min(255,parseInt(n[1],10)),a=Math.min(255,parseInt(n[2],10)),o=Math.min(255,parseInt(n[3],10)),r=`#${s.toString(16).padStart(2,"0")}${a.toString(16).padStart(2,"0")}${o.toString(16).padStart(2,"0")}`,h=n[4]!==void 0?Math.max(.15,Math.min(1,parseFloat(n[4]))):void 0;return{hex:r,opacity:h}}return{hex:t}}function ks(i,t){const e=t==="3d",n=i.accentColor||"#d4f044",s=i.accentSideColor||"#92ba12",o=/^#(f[a-f0-9][89a-c]|ff[789a-c]|e[89a-f][789a])/i.test(n)?"#58c7ff":"#ff7b3b";if(i.builtin!==!1)switch(i.id){case"black":return{id:"black",fur:"#0d0d0f",light:"#0d0d0f",dark:"#0d0d0f",patchA:"#0d0d0f",patchB:"#0d0d0f",point:"#0d0d0f",earOuter:null,tailBase:null,inner:"#1a1b22",stripes:0,muzzle:0,bib:0,calico:0,tuxedo:0,points:0,innerAmt:e?.42:0,shade:e?1:0,paw:"#0e0e11",pawTuckLine:null,toe:"#23252d",whisker:"#d4d8e0",whiskerOpacity:.56,nose:null,mouth:null,eyeTop:"#d7f346",eyeBottom:"#bde62c",pupil:"#0c0d0f",lid:"#d4f044",squintLine:"#d4f044",eyeCatchlight:!1,isDarkFur:!0,lightContour:null,accent:n,accentRight:o,accentSide:s};case"ragdoll":return{id:"ragdoll",fur:"#f6f0e6",light:"#f6f0e6",dark:"#7e6c5e",patchA:"#f6f0e6",patchB:"#f6f0e6",point:"#9a897d",earOuter:null,tailBase:null,tailGradient:1,inner:"#dec4be",stripes:0,muzzle:1,bib:0,calico:0,tuxedo:1,points:1,innerAmt:.92,shade:e?.85:0,paw:"#f6f0e6",pawTuckLine:"rgba(116, 102, 90, 0.28)",toe:"#d4c8bc",whisker:"#7e6f64",whiskerOpacity:.56,nose:"#ee8e9e",mouth:"#5c524c",eyeTop:"#244b8f",eyeBottom:"#92d6ff",pupil:"#101624",lid:"#222736",squintLine:"#222736",eyeCatchlight:!0,eyeCatchlightStyle:"single",isDarkFur:!1,lightContour:"#685b50",accent:n,accentRight:o,accentSide:s};case"orange-tabby":return{id:"orange-tabby",fur:"#ef9e4b",light:"#fff4e0",dark:"#b75816",patchA:"#ef9e4b",patchB:"#ef9e4b",point:"#ef9e4b",earOuter:null,tailBase:null,inner:"#f4b8ae",stripes:1,muzzle:1,bib:1,calico:0,tuxedo:0,points:0,innerAmt:.95,shade:e?.88:0,paw:"#fff5e4",pawTuckLine:"rgba(155, 84, 30, 0.26)",toe:"#d8ad84",whisker:"#fff9ee",whiskerOpacity:.68,nose:"#ee8d98",mouth:"#86502d",eyeTop:"#b96c14",eyeBottom:"#ffd66b",pupil:"#15120e",lid:"#6b3b15",squintLine:"#6b3b15",eyeCatchlight:!0,isDarkFur:!1,lightContour:"#a65c20",accent:n,accentRight:o,accentSide:s};case"calico":return{id:"calico",fur:"#fcfaf4",light:"#fcfaf4",dark:"#35302d",patchA:"#ea9445",patchB:"#262324",point:"#fcfaf4",earOuter:null,tailBase:null,inner:"#f2bcc1",stripes:0,muzzle:0,bib:0,calico:1,tuxedo:0,points:0,innerAmt:.95,shade:e?.82:0,paw:"#fcfaf4",pawTuckLine:"rgba(110, 98, 90, 0.28)",toe:"#d8c5be",whisker:"#85786f",whiskerOpacity:.56,nose:"#ef95a2",mouth:"#6b5e57",eyeTop:"#568d3a",eyeBottom:"#cbe87a",pupil:"#101412",lid:"#403632",squintLine:"#403632",eyeCatchlight:!0,isDarkFur:!1,lightContour:"#7c7067",accent:n,accentRight:o,accentSide:s};case"tuxedo":return{id:"tuxedo",fur:"#191a1f",light:"#faf9f5",dark:"#191a1f",patchA:"#191a1f",patchB:"#191a1f",point:"#191a1f",earOuter:null,tailBase:null,inner:"#dfb1b8",stripes:0,muzzle:1,bib:1,calico:0,tuxedo:1,points:0,innerAmt:.82,shade:e?.96:0,paw:"#faf9f5",pawTuckLine:"rgba(92, 96, 108, 0.28)",toe:"#c7c5bd",whisker:"#e6e9f0",whiskerOpacity:.64,nose:"#ee9aa6",mouth:"#6b6f7a",eyeTop:"#6ab83d",eyeBottom:"#daf66a",pupil:"#0d1014",lid:"#c8f052",squintLine:"#c8f052",eyeCatchlight:!0,isDarkFur:!0,lightContour:null,accent:n,accentRight:o,accentSide:s};case"siamese":return{id:"siamese",fur:"#efe3cf",light:"#f7efe0",dark:"#3b2c23",patchA:"#efe3cf",patchB:"#efe3cf",point:"#3d2c22",earOuter:null,tailBase:null,tailGradient:1,inner:"#7f675b",stripes:0,muzzle:0,bib:0,calico:0,tuxedo:0,points:1,innerAmt:.62,shade:e?.86:0,paw:"#3d2c22",pawTuckLine:"rgba(180, 158, 140, 0.30)",toe:"#695244",whisker:"#6c5a4f",whiskerOpacity:.56,nose:"#2d201a",mouth:"#5b453a",eyeTop:"#2462be",eyeBottom:"#8ed6ff",pupil:"#0c1220",lid:"#2c2019",squintLine:"#2c2019",eyeCatchlight:!0,isDarkFur:!1,lightContour:"#6d5848",accent:n,accentRight:o,accentSide:s}}{const r=i.pattern||"solid",h=_t(i.furColor,"#f2a452").hex,d=new Ue(h),x=.299*d.r+.587*d.g+.114*d.b<.16,_=_t(i.whiskerColor,x?"#d8dce4":"#7f7268"),f=i.blushColor?_t(i.blushColor,"#f4889e").hex:null,l=_t(i.maskColor,"#ea9445").hex,S=_t(i.calicoPatchColor,"#2e2927").hex,b=i.tailColor?_t(i.tailColor,h).hex:null,c=i.tailTipColor?_t(i.tailTipColor,b||h).hex:null,u=r==="calico"&&!i.tailStripes&&!i.tailGradient&&(!b&&!c||!!b&&b.toLowerCase()===S.toLowerCase()&&(!c||c.toLowerCase()===l.toLowerCase())||!!b&&b.toLowerCase()==="#3c3634"&&!!c&&c.toLowerCase()==="#ea9446"),M=!u&&b&&(b.toLowerCase()!==h.toLowerCase()||r==="bicolor"||r==="siamese"||r==="calico"||r==="tuxedo")?b:null,T=i.tailStripes!==void 0?i.tailStripes?1:0:r==="tabby"?1:0,w=M||h,P=!u&&c&&(T>.5||c.toLowerCase()!==w.toLowerCase())?c:null;return{id:i.id||"custom",fur:h,light:r==="bicolor"?h:_t(i.bellyBibColor,"#faf8f2").hex,dark:_t(i.stripeColor||i.furSecondaryColor||h,"#664422").hex,patchA:l,patchB:S,point:_t(i.maskColor||i.earOuterColor,"#5a4436").hex,earOuter:i.earOuterColor&&i.earOuterColor.toLowerCase()!==h.toLowerCase()?_t(i.earOuterColor,h).hex:null,earTip:i.earTipColor&&i.earTipColor.toLowerCase()!==(i.earOuterColor||h).toLowerCase()?_t(i.earTipColor,h).hex:null,tailBase:M,tailTip:P,tailStripes:T,tailGradient:i.tailGradient!==void 0?i.tailGradient?1:0:r==="bicolor"||r==="siamese"?1:0,armColor:i.armColor&&i.armColor.toLowerCase()!==h.toLowerCase()?_t(i.armColor,h).hex:null,blush:f,inner:_t(i.earInnerColor,"#f0bcc0").hex,stripes:r==="tabby"?1:0,muzzle:r==="tabby"||r==="bicolor"||r==="tuxedo"?1:0,bib:r!=="calico"&&r!=="bicolor"&&(i.bellyBibColor||r==="tabby"||r==="tuxedo")?1:0,calico:r==="calico"?1:0,tuxedo:r==="tuxedo"||r==="bicolor"?1:0,points:r==="siamese"||r==="bicolor"?1:0,innerAmt:i.earInnerColor?.9:0,shade:e?.86:0,paw:_t(i.pawColor||h,"#faf8f2").hex,pawTuckLine:x?"rgba(182, 188, 198, 0.34)":"rgba(110, 98, 90, 0.28)",toe:"#bdb5aa",whisker:_.hex,whiskerOpacity:_.opacity??.6,nose:i.noseColor?_t(i.noseColor,"#ee8e9e").hex:x?null:"#ee8e9e",mouth:i.mouthColor?_t(i.mouthColor,"#5e5550").hex:x?null:"#5e5550",eyebrow:_t(i.eyebrowColor,x?"#e8e2d4":i.outlineColor||"#4a3d35").hex,eyeTop:_t(i.eyeColorTop,"#4a88d8").hex,eyeBottom:_t(i.eyeColorBottom||i.eyeColorTop,"#a3d2f2").hex,rightEyeTop:i.rightEyeColorTop?_t(i.rightEyeColorTop,"#4a88d8").hex:void 0,rightEyeBottom:i.rightEyeColorBottom||i.rightEyeColorTop?_t(i.rightEyeColorBottom||i.rightEyeColorTop,"#a3d2f2").hex:void 0,pupil:_t(i.pupilColor,"#10141c").hex,lid:_t(i.squintColor,"#282c36").hex,squintLine:_t(i.squintColor,"#282c36").hex,eyeCatchlight:_a(i,x)!=="none",eyeCatchlightStyle:_a(i,x),isDarkFur:x,lightContour:x?null:_t(i.outlineColor,"#6b5e54").hex,accent:n,accentRight:o,accentSide:s}}}class dp{uniforms;constructor(){this.uniforms={uFur:{value:new Ue("#141315")},uLight:{value:new Ue("#f7f5ee")},uDark:{value:new Ue("#141315")},uPatchA:{value:new Ue("#141315")},uPatchB:{value:new Ue("#141315")},uPoint:{value:new Ue("#141315")},uInner:{value:new Ue("#272931")},uStripes:{value:0},uMuzzle:{value:0},uBib:{value:0},uCalico:{value:0},uTuxedo:{value:0},uPoints:{value:0},uInnerAmt:{value:.5},uShade:{value:1},uIsDarkFur:{value:1},uPawColor:{value:new Ue("#151417")},uEarOuter:{value:new Ue("#141315")},uEarOuterAmt:{value:0},uEarTip:{value:new Ue("#141315")},uEarTipAmt:{value:0},uEarInnerStyle:{value:0},uArmColor:{value:new Ue("#141315")},uArmColorAmt:{value:0},uTailBase:{value:new Ue("#141315")},uTailBaseAmt:{value:0},uTailTip:{value:new Ue("#141315")},uTailTipAmt:{value:0},uTailStripes:{value:0},uTailGradient:{value:0},uSpotCount:{value:0},uSpotPos:{value:Array.from({length:Wi},()=>new $t)},uSpotCol:{value:Array.from({length:Wi},()=>new $t)},uSpotMeta:{value:Array.from({length:Wi},()=>new $t)},uBend:{value:new $t(0,0,0,0)},uHeadRot:{value:new U(-.04,0,0)},uPlushAmt:{value:0},uPlushSilver:{value:.85},uPlushGhost:{value:.55},uPlushBelly:{value:.65},uPlushShellThickness:{value:.044}}}setPlushFur(t){const e=t?Math.max(0,Math.min(1,t.amount)):0;this.uniforms.uPlushAmt.value=e,this.uniforms.uPlushSilver.value=(t==null?void 0:t.silverSheen)??.85,this.uniforms.uPlushGhost.value=(t==null?void 0:t.ghostStripes)??.55,this.uniforms.uPlushBelly.value=(t==null?void 0:t.bellyFrost)??.65,this.uniforms.uPlushShellThickness.value=Math.max(0,Math.min(.075,(t==null?void 0:t.fluffRadius)??.044))}setBodyDeform(t,e,n,s,a,o,r){this.uniforms.uBend.value.set(t,e,n,s),this.uniforms.uHeadRot.value.set(a,o,r)}createMaterial(t,e=0){const n={[t]:1};e<0&&(n.LEFT=1);const s=`
      #include <morphtarget_pars_vertex>
      #include <skinning_pars_vertex>
      attribute vec3 rest;
      attribute float along;
      #ifdef QUADRUPED
        attribute vec4 quadPart;
        varying vec4 vQuadPart;
      #endif
      #ifdef CAT_BODY
        uniform vec4 uBend;
        uniform vec3 uHeadRot;
      #endif
      varying vec3 vRest;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying float vAlong;
      void main() {
        #if defined(CAT_BODY) || defined(QUADRUPED) || defined(EAR)
          vRest = rest;
        #else
          vRest = position;
        #endif
        vAlong = along;
        #ifdef QUADRUPED
          vQuadPart = quadPart;
        #endif

        vec3 transformed = position;
        vec3 objectNormal = normal;

        #include <morphnormal_vertex>
        #include <morphtarget_vertex>
        #include <skinbase_vertex>
        #include <skinnormal_vertex>
        #include <skinning_vertex>

        vec3 localPos = transformed;
        vec3 localNrm = objectNormal;

        #ifdef CAT_BODY
          const float HEAD_CY = 1.56;
          const float BODY_H = 1.98;
          const float W_HEAD = 0.9446710; // pow(smoothstep(0.14, 1.75, 1.56), 1.45) — exact match to catEngine3d.spineWeight(HEAD_CY)
          const float S_HEAD = 0.8620741; // smoothstep(0.18, 1.98, 1.56) — exact match to catEngine3d.sinkWeight(HEAD_CY)

          float x0 = position.x;
          float y0 = position.y;
          float z0 = position.z;

          float headW = smoothstep(1.14, 1.44, y0);
          float sSpine = smoothstep(0.14, 1.75, y0);
          float wTorso = pow(max(0.0, sSpine), 1.45);
          float w = mix(wTorso, W_HEAD, headW);
          float sw = smoothstep(0.18, BODY_H, y0);
          float headSinkY = HEAD_CY * (1.0 - uBend.z * S_HEAD);
          float swell = 1.0 + uBend.w * (1.0 - smoothstep(0.65, 1.30, y0)) * smoothstep(0.0, 0.25, y0);

          vec3 pDef = vec3(x0 * swell, y0, z0 * swell);

          if (headW > 0.001) {
            float ax = uHeadRot.x * headW;
            float ay = uHeadRot.y * headW;
            float az = uHeadRot.z * headW;
            float cx = cos(ax), sx = sin(ax);
            float cy = cos(ay), sy = sin(ay);
            float cz = cos(az), sz = sin(az);
            // Exact column-major R = Ry(ay) * Rx(ax) * Rz(az) matching THREE.Euler(..., 'YXZ')
            mat3 rot = mat3(
              cy * cz + sy * sx * sz,   cx * sz,   -sy * cz + cy * sx * sz,
              -cy * sz + sy * sx * cz,  cx * cz,    sy * sz + cy * sx * cz,
              sy * cx,                 -sx,         cy * cx
            );
            vec3 rel = vec3(pDef.x, pDef.y - HEAD_CY, pDef.z);
            rel = rot * rel;
            pDef = vec3(rel.x, rel.y + HEAD_CY, rel.z);
            localNrm = rot * localNrm;
          }

          // Subtle analytical normal tilt for torso spine shear + squash
          float torsoFactor = 1.0 - headW;
          if (torsoFactor > 0.001) {
            float dwApprox = 0.68 * torsoFactor;
            localNrm.y -= (uBend.x * localNrm.x + uBend.y * localNrm.z) * dwApprox;
            localNrm.y /= max(0.75, 1.0 - uBend.z * sw * torsoFactor);
          }

          float torsoY = pDef.y * (1.0 - uBend.z * sw);
          float headRigidY = pDef.y - HEAD_CY + headSinkY;
          localPos = vec3(pDef.x + uBend.x * w, mix(torsoY, headRigidY, headW), pDef.z + uBend.y * w);
        #endif

        vNormal = normalize(normalMatrix * localNrm);
        vec4 mv = modelViewMatrix * vec4(localPos, 1.0);
        #ifdef ARM
          ${hp}
        #endif
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,a=`
      uniform vec3 uFur, uLight, uDark, uPatchA, uPatchB, uPoint, uInner, uPawColor, uEarOuter, uEarTip, uArmColor, uTailBase, uTailTip;
      uniform float uStripes, uMuzzle, uBib, uCalico, uTuxedo, uPoints, uInnerAmt, uShade, uIsDarkFur, uEarOuterAmt, uEarTipAmt, uEarInnerStyle, uArmColorAmt, uTailBaseAmt, uTailTipAmt, uTailStripes, uTailGradient;
      uniform float uPlushAmt, uPlushSilver, uPlushGhost, uPlushBelly;
      uniform int uSpotCount;
      uniform vec4 uSpotPos[${Wi}];
      uniform vec4 uSpotCol[${Wi}];
      uniform vec4 uSpotMeta[${Wi}];
      varying vec3 vRest;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying float vAlong;
      #ifdef QUADRUPED
        varying vec4 vQuadPart;
      #endif

      float hash31(vec3 p) {
        p = fract(p * vec3(443.897, 441.423, 437.195));
        p += dot(p, p.yzx + 19.19);
        return fract((p.x + p.y) * p.z);
      }
      float vnoise3(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float n000 = hash31(i);
        float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
        float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
        float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
        float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
        float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
        float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
        float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
        float nx00 = mix(n000, n100, f.x);
        float nx10 = mix(n010, n110, f.x);
        float nx01 = mix(n001, n101, f.x);
        float nx11 = mix(n011, n111, f.x);
        return mix(mix(nx00, nx10, f.y), mix(nx01, nx11, f.y), f.z);
      }

      float blob(vec2 p, vec2 c, vec2 r) {
        return 1.0 - smoothstep(0.92, 1.0, length((p - c) / r));
      }
      float blob3(vec3 p, vec3 c, float r) {
        return 1.0 - smoothstep(r * 0.92, r, length(p - c));
      }
      float stroke(vec2 p, vec2 a, vec2 b, float w, float taper) {
        vec2 ab = b - a;
        float h = clamp(dot(p - a, ab) / dot(ab, ab), 0.0, 1.0);
        float r = w * mix(1.0, taper, h);
        return 1.0 - smoothstep(r * 0.84, r, length(p - a - ab * h));
      }
      float rings(float x, float n, float fill) {
        float f = fract(x * n);
        float d = abs(f - 0.5);
        return 1.0 - smoothstep(fill * 0.5 - 0.03, fill * 0.5, d);
      }

      void main() {
        vec3 col = uFur;
        vec3 p = vRest;
        float light = 0.0, dark = 0.0, inner = 0.0, point = 0.0;
        float pa = 0.0, pb = 0.0;

        #if defined(CAT_BODY) || defined(QUADRUPED)
          // Unified one-piece KuroCat body+head rest coordinates (y: 0.0 desk -> 1.98 crown, head center at y=1.56)
          vec3 hp = vec3(p.x / 0.62, (p.y - 1.56) / 0.44, p.z / 0.50);
          float headZone = smoothstep(1.22, 1.42, p.y);
          float torsoZone = 1.0 - smoothstep(1.18, 1.42, p.y);

          // Uniform-coherent early skips: solid Black Cat skips 100% of procedural pattern ALU ops!
          float hasHeadMark = uPoints + uMuzzle + uTuxedo + uStripes;
          if (hasHeadMark > 0.01 && hp.z > -0.10) {
            vec2 q = hp.xy;
            if (uPoints > 0.01) {
              // Colourpoint face mask (Siamese & Ragdoll upper cap/temples)
              float maskDist = length((q - vec2(0.0, 0.08)) / vec2(0.95, 0.86));
              float facePoint = (1.0 - smoothstep(0.62, 1.04, maskDist)) * smoothstep(-0.35, 0.05, q.y) * smoothstep(-0.08, 0.25, hp.z);
              point = max(point, facePoint * headZone);
            }

            if (uMuzzle > 0.01 || uTuxedo > 0.01) {
              if (uStripes > 0.5 && uTuxedo < 0.5) {
                // Plump peanut/double-cheek tabby muzzle pad with gentle top dip at nose & soft feathering
                float dL = length((q - vec2(-0.21, -0.28)) / vec2(0.31, 0.26));
                float dR = length((q - vec2( 0.21, -0.28)) / vec2(0.31, 0.26));
                float dC = length((q - vec2( 0.0,  -0.39)) / vec2(0.29, 0.17));
                float hLR = clamp(0.5 + 0.5 * (dR - dL) / 0.10, 0.0, 1.0);
                float dCheek = mix(dR, dL, hLR) - 0.10 * hLR * (1.0 - hLR);
                float hCC = clamp(0.5 + 0.5 * (dC - dCheek) / 0.08, 0.0, 1.0);
                float dMuz = mix(dC, dCheek, hCC) - 0.08 * hCC * (1.0 - hCC);
                float mFade = clamp(1.0 - smoothstep(0.66, 1.0, dMuz), 0.0, 1.0);
                float mTabby = mFade * (0.72 + 0.28 * mFade) * smoothstep(1.18, 1.28, p.y) * smoothstep(0.05, 0.30, hp.z);
                light = max(light, mTabby * uMuzzle);
              } else if (uTuxedo > 0.5 && uPoints < 0.5) {
                // Crisp, gently-curved inverted-V tuxedo face blaze with clean chin contour (no hanging chin bump)
                float halfW = max(0.0, (0.30 - q.y) * 0.74);
                float botY = -0.52 + 0.24 * q.x * q.x;
                float dSide = max(0.0, abs(q.x) - halfW) / 0.10;
                float dBot = max(0.0, botY - q.y) / 0.08;
                float dTop = max(0.0, q.y - 0.26) / 0.08;
                float tuxFaceD = length(vec3(dSide, dBot, dTop));
                float tuxFade = clamp(1.0 - smoothstep(0.25, 1.0, tuxFaceD), 0.0, 1.0);
                float tuxCurve = mix(tuxFade, tuxFade * tuxFade, uIsDarkFur);
                light = max(light, tuxCurve * smoothstep(1.18, 1.26, p.y) * smoothstep(0.08, 0.32, hp.z) * uTuxedo);
              } else {
                // Soft pale cat muzzle pads & chin
                float m = max(
                  max(blob(q, vec2(-0.18, -0.34), vec2(0.28, 0.24)), blob(q, vec2(0.18, -0.34), vec2(0.28, 0.24))),
                  blob(q, vec2(0.0, -0.54), vec2(0.32, 0.24))
                );
                light = max(light, m * uMuzzle * headZone);

                if (uTuxedo > 0.01) {
                  // Wide fluffy inverted-V Ragdoll / Tuxedo white blaze flowing smoothly down into the chest bib!
                  float blazePeak = (1.0 - smoothstep(0.0, 0.14, abs(q.x) - max(0.0, (0.34 - q.y) * 0.72)))
                                  * smoothstep(-0.75, -0.25, q.y)
                                  * (1.0 - smoothstep(0.26, 0.42, q.y))
                                  * smoothstep(0.12, 0.36, hp.z);
                  light = max(light, max(m, blazePeak) * uTuxedo * headZone);
                }
              }
            }

            if (uStripes > 0.01) {
              // Tabby forehead "M" & cheek whiskers-line streaks
              float mk = stroke(q, vec2(0.0, 0.36), vec2(0.0, 0.82), 0.072, 0.52);
              mk = max(mk, stroke(vec2(abs(q.x), q.y), vec2(0.16, 0.34), vec2(0.30, 0.80), 0.062, 0.44));
              mk = max(mk, stroke(vec2(abs(q.x), q.y), vec2(0.66, 0.04), vec2(0.96, 0.14), 0.058, 0.42));
              mk = max(mk, stroke(vec2(abs(q.x), q.y), vec2(0.68, -0.18), vec2(0.96, -0.12), 0.052, 0.42));
              dark = max(dark, mk * uStripes * headZone * smoothstep(0.05, 0.30, hp.z));
            }
          }

          // 2) Seamless chest bib & lower torso markings (skip atan() entirely on solid breeds!)
          float bib = 0.0;
          if (uBib > 0.01 || (uTuxedo > 0.01 && uPoints < 0.5) || uStripes > 0.01) {
            float ang = abs(atan(p.x, p.z));
            if (uBib > 0.01 || (uTuxedo > 0.01 && uPoints < 0.5)) {
              if (uStripes > 0.5 && uTuxedo < 0.5) {
                // Tall arched belly dome for tabby/orange-tabby cleanly separated from the muzzle pad
                float wAng = mix(0.48, 0.54, smoothstep(0.08, 0.50, p.y));
                float dy = max(0.0, p.y - 0.68) / 0.52;
                float dx = ang / wAng;
                float bellyD = length(vec2(dx, dy));
                float bellyFade = clamp(1.0 - smoothstep(0.58, 1.0, bellyD), 0.0, 1.0);
                bib = bellyFade * (0.72 + 0.28 * bellyFade) * smoothstep(0.05, 0.35, p.z);
                light = max(light, bib * uBib);
              } else if (uTuxedo > 0.5 && uPoints < 0.5) {
                // Tuxedo arched belly dome matching tabby silhouette, one full ring larger all around
                float wAng = mix(0.58, 0.66, smoothstep(0.08, 0.50, p.y));
                float dy = max(0.0, p.y - 0.72) / 0.56;
                float dx = ang / wAng;
                float bellyD = length(vec2(dx, dy));
                float bellyFade = clamp(1.0 - smoothstep(0.58, 1.0, bellyD), 0.0, 1.0);
                float bellyCurve = mix(bellyFade * (0.72 + 0.28 * bellyFade), bellyFade * bellyFade, uIsDarkFur);
                bib = bellyCurve * smoothstep(0.05, 0.35, p.z);
                light = max(light, bib * max(uBib, uTuxedo));
              } else if (uPoints < 0.5) {
                float bibW = mix(0.46, 0.74, smoothstep(0.45, 1.35, p.y));
                bib = (1.0 - smoothstep(bibW * 0.88, bibW, ang)) * (1.0 - smoothstep(1.30, 1.48, p.y));
                light = max(light, bib * max(uBib, uTuxedo));
              }
            }

            if (uStripes > 0.01) {
              // Tabby continuous flank & back rings
              float wave = p.y * 0.88 + 0.05 * sin(ang * 3.0);
              float reach = smoothstep(0.55, 1.05, ang);
              float band = rings(wave, 5.2, 0.36 * reach) * step(0.18, p.y) * torsoZone;
              dark = max(dark, band * uStripes);
            }
          }

          if (uCalico > 0.01) {
            // Calico organic head + crisp, flowing asymmetrical side flank patches
            vec3 qA = vec3(p.x + 0.70 + (p.y - 0.62) * 0.12, p.y - 0.72, p.z - 0.20) / vec3(0.56, 0.58, 0.88);
            float flankA = 1.0 - smoothstep(0.93, 1.0, length(qA));
            float byB = (p.y - 0.54) - (p.x - 0.64) * 0.48;
            vec3 qB = vec3((p.x - 0.68) / 0.56, byB / 0.42, (p.z - 0.18) / 0.88);
            float flankB = 1.0 - smoothstep(0.93, 1.0, length(qB));
            pa = max(blob3(p, vec3(-0.38, 1.82, 0.14), 0.44), flankA);
            pb = max(blob3(p, vec3(0.44, 1.76, 0.06), 0.40), flankB);
          }
        #endif

        #ifdef EAR
          float earAbsY = abs(p.y);
          point = smoothstep(0.02, 0.18, earAbsY);
          if (uEarInnerStyle > 1.5) {
            // Folded ear: outer ear fur faces forward cleanly along the folded flap
            inner = 0.0;
          } else if (uEarInnerStyle > 0.5) {
            // Round bear / tiger ear: concentric semicircle parallel to the outer semicircular rim
            vec2 bp = vec2(p.x / 0.132, (p.y - 0.052) / 0.132);
            inner = (1.0 - smoothstep(0.90, 1.02, length(bp)))
                  * smoothstep(0.025, 0.058, p.y)
                  * smoothstep(-0.02, 0.04, p.z);
          } else {
            float rMax = mix(0.24, 0.0, clamp((earAbsY + 0.05) / 0.36, 0.0, 1.0));
            inner = (1.0 - smoothstep(0.46, 0.58, abs(p.x) / max(rMax, 0.001)))
                  * smoothstep(0.04, 0.08, p.y)
                  * (1.0 - smoothstep(0.22, 0.25, p.y))
                  * smoothstep(-0.02, 0.04, p.z);
          }
          #ifdef LEFT
            pa = 1.0; pb = 0.0;
          #else
            pa = 0.0; pb = 1.0;
          #endif
        #endif

        #ifdef TAIL
          float tStrip = uTailStripes;
          dark = max(dark, rings(vAlong, 5.0, 0.40) * step(0.16, vAlong) * tStrip);
          dark = max(dark, smoothstep(0.88, 0.91, vAlong) * tStrip);
          pa = rings(vAlong + 0.14, 1.0, 0.32);
          pb = 1.0 - pa;
          point = max(point, smoothstep(0.0, 0.34, vAlong) * uPoints);
          light = max(light, smoothstep(0.85, 0.90, vAlong) * uTuxedo * (1.0 - uPoints));
        #endif

        #ifdef ARM
          dark = max(dark, rings(vAlong, 3.0, 0.34) * smoothstep(0.26, 0.36, vAlong) * uStripes);
          vec3 armN = normalize(vNormal);
          // Calico: asymmetrical arm patches — long rounded orange sleeve on viewer-left arm,
          // compact upper-outer black patch on viewer-right arm, keeping paws & lower right arm snow-white!
          #ifdef LEFT
            float lCut = 0.78 - max(0.0, armN.x) * 0.08;
            pa = 1.0 - smoothstep(lCut - 0.05, lCut, vAlong);
          #else
            float rEx = min(0.0, (armN.x - 0.64) + (vAlong - 0.28) * 0.95) / 0.64;
            float rEy = (vAlong - 0.28) / 0.30;
            pb = 1.0 - smoothstep(0.90, 1.0, length(vec2(rEx, rEy)));
          #endif
          // Siamese (uPoints && !uTuxedo): upper seated leg stays warm cream blending seamlessly into chest,
          // transitioning smoothly into rich chocolate lower stockings above the cute white paws;
          // Ragdoll (uPoints && uTuxedo): snow-white mitten arms + signature warm taupe oval spot on viewer's RIGHT forearm!
          if (uPoints > 0.5 && uTuxedo < 0.5) {
            point = smoothstep(0.36, 0.86, vAlong);
          } else if (uPoints > 0.5 && uTuxedo > 0.5) {
            // Strict 2-color Ragdoll/bicolor: keep base arm color + signature oval spot on viewer's RIGHT forearm
            #ifndef LEFT
              float spotBand = 1.0 - smoothstep(0.05, 0.14, abs(vAlong - 0.62));
              float frontFace = smoothstep(-0.15, 0.45, normalize(vNormal).z);
              point = spotBand * frontFace * 0.82;
            #endif
          }
        #endif

        #ifdef QUADRUPED
          // Smooth unified quadruped zone blending (legM = x, pawM = y, tailM = z, partAlong = w)
          float qLeg = vQuadPart.x;
          float qPaw = vQuadPart.y;
          float qTail = vQuadPart.z;
          float qAlong = vQuadPart.w;
          if (qLeg > 0.005) {
            float legStripe = rings(qAlong, 3.0, 0.34) * step(0.24, qAlong) * uStripes;
            dark = mix(dark, legStripe, qLeg);
            pa *= 1.0 - qLeg;
            pb *= 1.0 - qLeg;
            if (uPoints > 0.5 && uTuxedo < 0.5) {
              // Siamese chocolate stockings
              point = mix(point, smoothstep(0.18, 0.72, qAlong), qLeg);
            } else if (uPoints > 0.5 && uTuxedo > 0.5) {
              // Strict 2-color Ragdoll/bicolor legs follow main coat color
              point *= (1.0 - qLeg * smoothstep(0.04, 0.30, qAlong));
            }
          }
          if (qTail > 0.005) {
            float tStrip = uTailStripes;
            float tDark = max(rings(qAlong, 5.0, 0.40) * step(0.16, qAlong) * tStrip, smoothstep(0.88, 0.91, qAlong) * tStrip);
            dark = mix(dark, tDark, qTail);
            float qTailCustomMask = 1.0 - uTailBaseAmt;
            pa = mix(pa, rings(qAlong + 0.14, 1.0, 0.32) * qTailCustomMask, qTail);
            pb = mix(pb, (1.0 - rings(qAlong + 0.14, 1.0, 0.32)) * qTailCustomMask, qTail);
            point = mix(point, smoothstep(0.0, 0.34, qAlong) * qTailCustomMask, qTail);
            light = mix(light, smoothstep(0.85, 0.90, qAlong) * uTuxedo * (1.0 - uPoints) * qTailCustomMask, qTail);
          }
        #endif

        #ifdef PAW
          col = uPawColor;
        #else
          #ifdef EAR
            col = mix(col, uEarOuter, uEarOuterAmt * smoothstep(0.01, 0.18, abs(p.y)));
            col = mix(col, uEarTip, uEarTipAmt * smoothstep(0.16, 0.38, abs(p.y)));
          #endif
          #ifdef ARM
            col = mix(col, uArmColor, uArmColorAmt * smoothstep(0.16, 0.44, vAlong));
          #endif
          #ifdef TAIL
            if (uTailBaseAmt > 0.5) {
              float tRootEnd = mix(0.12, mix(0.36, 0.10, uTailTipAmt), uTailGradient);
              col = mix(col, uTailBase, smoothstep(0.0, tRootEnd, vAlong));
            } else {
              col = mix(col, uPatchA, pa * uCalico);
              col = mix(col, uPatchB, pb * uCalico);
              col = mix(col, uPoint, point * uPoints);
            }
            vec3 tailStripeCol = mix(uDark, uTailTip, uTailTipAmt);
            col = mix(col, tailStripeCol, dark);
            if (uTailBaseAmt < 0.5) {
              col = mix(col, uLight, light);
            }
          #else
            #ifdef QUADRUPED
              col = mix(col, uArmColor, uArmColorAmt * vQuadPart.x * smoothstep(0.04, 0.28, vQuadPart.w));
              float qRootEnd = mix(0.12, mix(0.36, 0.10, uTailTipAmt), uTailGradient);
              col = mix(col, uTailBase, uTailBaseAmt * vQuadPart.z * smoothstep(0.0, qRootEnd, vQuadPart.w));
            #endif
            col = mix(col, uPatchA, pa * uCalico);
            col = mix(col, uPatchB, pb * uCalico);
            col = mix(col, uPoint, point * uPoints);
            #ifdef QUADRUPED
              vec3 qDarkCol = mix(uDark, mix(uDark, uTailTip, uTailTipAmt), vQuadPart.z * uTailStripes);
              col = mix(col, qDarkCol, dark);
            #else
              col = mix(col, uDark, dark);
            #endif
            col = mix(col, uLight, light);
            col = mix(col, uInner, inner * uInnerAmt);
            #ifdef QUADRUPED
              float qTipStart = mix(0.70, 0.18, uTailGradient);
              float qTipEnd = mix(0.90, 0.88, uTailGradient);
              col = mix(col, uTailTip, smoothstep(qTipStart, qTipEnd, vQuadPart.w) * uTailTipAmt * (1.0 - uTailStripes) * vQuadPart.z);
              col = mix(col, uPawColor, vQuadPart.y);
            #endif
          #endif

          // Full MCP custom spots/birthmarks support on head, body, leftArm, and rightArm!
          if (uSpotCount > 0) {
            for (int si = 0; si < ${Wi}; si++) {
              if (si >= uSpotCount) break;
              vec4 spPos = uSpotPos[si];
              vec4 spCol = uSpotCol[si];
              vec4 spMeta = uSpotMeta[si];
              float partCode = spMeta.x;
              float rot = spMeta.y;
              float smask = 0.0;

              #if defined(CAT_BODY) || defined(QUADRUPED)
                if (partCode < 0.5) {
                  // Head spot (matches 2D head spot coordinates: +x right, -y up in 3D)
                  vec2 d = vec2(hp.x - spPos.x, hp.y - spPos.y);
                  float ca = cos(rot), sa = sin(rot);
                  vec2 rd = vec2(d.x * ca - d.y * sa, d.x * sa + d.y * ca);
                  float dist = length(rd / max(spPos.zw, vec2(0.04)));
                  smask = (1.0 - smoothstep(0.84, 1.0, dist)) * headZone * smoothstep(-0.05, 0.25, hp.z);
                } else if (partCode < 1.5) {
                  // Body spot (front torso)
                  vec2 bp = vec2(p.x / 0.68, (p.y - 0.66) / 0.56);
                  vec2 d = vec2(bp.x - spPos.x, bp.y - spPos.y);
                  float ca = cos(rot), sa = sin(rot);
                  vec2 rd = vec2(d.x * ca - d.y * sa, d.x * sa + d.y * ca);
                  float dist = length(rd / max(spPos.zw, vec2(0.04)));
                  smask = (1.0 - smoothstep(0.84, 1.0, dist)) * torsoZone * smoothstep(-0.05, 0.22, p.z);
                }
              #endif

              #ifdef ARM
                #ifdef LEFT
                  if (partCode > 1.5 && partCode < 2.5) {
                    float dAlong = abs(vAlong - spPos.x) / max(spPos.z, 0.05);
                    float fFace = smoothstep(-0.20, 0.35, normalize(vNormal).z);
                    smask = (1.0 - smoothstep(0.75, 1.0, dAlong)) * fFace;
                  }
                #else
                  if (partCode > 2.5) {
                    float dAlong = abs(vAlong - spPos.x) / max(spPos.z, 0.05);
                    float fFace = smoothstep(-0.20, 0.35, normalize(vNormal).z);
                    smask = (1.0 - smoothstep(0.75, 1.0, dAlong)) * fFace;
                  }
                #endif
              #endif

              if (smask > 0.001) {
                col = mix(col, spCol.rgb, clamp(smask * spCol.a, 0.0, 1.0));
              }
            }
          }
        #endif

        #ifdef TAIL
          // Smooth Ragdoll root-to-tip gradient or crisp tail tip (tabby stripes use uTailTip for rings)
          float tTipStart = mix(0.70, 0.18, uTailGradient);
          float tTipEnd = mix(0.90, 0.88, uTailGradient);
          col = mix(col, uTailTip, smoothstep(tTipStart, tTipEnd, vAlong) * uTailTipAmt * (1.0 - uTailStripes));
        #endif

        // Designer-vinyl / soft matte-velvet 3D studio lighting (inspired by KuroCat app icon — ZERO KeyCat white outline!)
        vec3 n = normalize(vNormal);
        vec3 v = normalize(vViewDir);
        float ndv = clamp(dot(n, v), 0.0, 1.0);
        // Pre-normalized (-0.28, 0.74, 0.62) and (0.58, 0.24, 0.45)
        float keyLit = dot(n, vec3(-0.2785, 0.7361, 0.6167));
        float fillLit = dot(n, vec3(0.7510, 0.3108, 0.5827));

        // Keep crown-to-ear join seamlessly unified in value
        #if defined(CAT_BODY) || defined(QUADRUPED)
          float earJoin = smoothstep(1.66, 1.94, p.y);
          keyLit = mix(keyLit, max(keyLit, 0.56), earJoin * 0.55);
          // Subtle cozy contact AO right at desk base
          float baseAO = mix(0.84, 1.0, smoothstep(0.0, 0.24, p.y));
        #else
          float baseAO = 1.0;
        #endif
        #ifdef EAR
          keyLit = mix(keyLit, 0.56, 0.48);
        #endif
        #ifdef ARM
          float armRootAlpha = smoothstep(0.02, 0.24, vAlong);
          if (armRootAlpha < 0.01) discard;
          float armRootBlend = 1.0 - smoothstep(0.04, 0.38, vAlong);
          keyLit = mix(keyLit, max(keyLit, 0.50), armRootBlend * 0.65);
        #else
          float armRootAlpha = 1.0;
          float armRootBlend = 0.0;
        #endif

        if (uIsDarkFur > 0.5) {
          // True deep velvety jet-black in linear space (gamma-correct subtle sheen + crisp dark-velvet silhouette rim!)
          float velvetKey = pow(max(0.0, keyLit), 1.65);
          float velvetFill = max(0.0, fillLit) * 0.16;
          vec3 sheen = vec3(0.0115, 0.0125, 0.0165) * (velvetKey + velvetFill);
          vec3 rimGlow = vec3(0.022, 0.025, 0.034) * pow(1.0 - ndv, 2.7) * (1.0 - armRootBlend);
          col += (sheen + rimGlow) * uShade;
          col *= mix(1.0, baseAO, uShade);
        } else {
          // Soft sculptural plush illumination for Ragdoll, Orange Tabby, Calico & Siamese
          float wrap = keyLit * 0.5 + 0.5;
          float shadeMul = mix(0.84, 1.08, smoothstep(0.12, 0.92, wrap));
          col *= mix(1.0, shadeMul * baseAO, uShade);
          col += vec3(0.036, 0.032, 0.028) * max(0.0, keyLit) * uShade * 0.45;
          // Gentle warm-cool grazing edge softness (melts to 0 at shoulder join; eased when silver-tipped plush velvet rim is active)
          #ifdef ARM
            float rimStrength = mix(0.17, 0.0, armRootBlend);
          #else
            float rimStrength = mix(0.14, 0.03, uPlushAmt);
          #endif
          col *= 1.0 - uShade * rimStrength * pow(1.0 - ndv, 2.2);
        }

        // Optional British Shorthair / Long-Haired Plush Velvet Fur Layer (bypassed at 0 cost when uPlushAmt == 0)
        if (uPlushAmt > 0.005 && uShade > 0.05) {
          float pAmt = uPlushAmt * uShade;
          vec3 fp = p;
          #if defined(CAT_BODY) || defined(QUADRUPED)
            vec3 hpP = vec3(p.x / 0.62, (p.y - 1.56) / 0.44, p.z / 0.50);
            float hZone = smoothstep(1.20, 1.44, p.y);
            float tZone = 1.0 - hZone;
            // Combed hair flow: vertical shaggy belly tufts on torso, radiating plush cheek fur on face
            vec3 torsoCoord = vec3(p.x * 14.5, p.y * 5.0, p.z * 14.5);
            vec3 tuftCoord = vec3(p.x * 7.6 + sin(p.y * 4.8) * 0.42, p.y * 4.2, p.z * 7.6);
            vec3 faceCoord = vec3(hpP.x * 12.5, hpP.y * 14.0, hpP.z * 12.5);
            float nFine = vnoise3(mix(torsoCoord, faceCoord, hZone));
            float nTuft = vnoise3(mix(tuftCoord, faceCoord * 0.58, hZone));
            float nMicro = vnoise3(p * 36.0);
            float furGrain = (nTuft - 0.5) * 0.62 + (nFine - 0.5) * 0.38 + (nMicro - 0.5) * 0.16;

            // Keep eye/nose center slightly smoother so facial features stay super crisp & photogenic
            float faceCenterCalm = hZone * (1.0 - smoothstep(0.28, 0.72, length(hpP.xy - vec2(0.0, 0.04)))) * smoothstep(0.15, 0.55, hpP.z);
            float grainAmp = mix(0.38, 0.11, faceCenterCalm) * pAmt;
            col *= (1.0 + furGrain * grainAmp);

            // Chubby British Shorthair muzzle pads ("发腮+肉肉胡须垫") & soft plush chest/belly silver frosting
            float muzzleL = blob(hpP.xy, vec2(-0.20, -0.31), vec2(0.27, 0.21));
            float muzzleR = blob(hpP.xy, vec2(0.20, -0.31), vec2(0.27, 0.21));
            float chinPad = blob(hpP.xy, vec2(0.0, -0.52), vec2(0.24, 0.17));
            float cheekPlump = (blob(hpP.xy, vec2(-0.62, -0.22), vec2(0.38, 0.34)) + blob(hpP.xy, vec2(0.62, -0.22), vec2(0.38, 0.34))) * 0.62;
            float muzzleFrost = clamp(max(max(muzzleL, muzzleR), chinPad) * 0.72 + cheekPlump * 0.48, 0.0, 1.0) * hZone * smoothstep(0.08, 0.48, hpP.z);

            // Soft shaggy belly fluff tufts on front torso (recreating Photo 1's fluffy layered belly coat!)
            float bellyFront = smoothstep(0.06, 0.62, p.z / max(0.25, length(p.xz))) * tZone * smoothstep(0.06, 0.36, p.y) * (1.0 - smoothstep(0.95, 1.32, p.y));
            float bellyTuftHi = bellyFront * smoothstep(0.28, 0.76, nTuft * 0.7 + nFine * 0.3);
            float bellyTuftDeep = bellyFront * (1.0 - smoothstep(0.22, 0.58, nTuft));
            col *= (1.0 - bellyTuftDeep * 0.14 * pAmt);
            float frostAmt = (muzzleFrost * 0.52 + bellyTuftHi * 0.70) * uPlushBelly * pAmt;
            vec3 silverTipCol = mix(col * 1.28 + vec3(0.024, 0.028, 0.036), vec3(0.45, 0.49, 0.56), 0.26);
            col = mix(col, silverTipCol, clamp(frostAmt * 0.48, 0.0, 0.44));

            // Subtle under-chin & neck plush fold shadow so round head pops warmly above chest
            float neckCrease = exp(-pow((p.y - 1.24) / 0.10, 2.0)) * smoothstep(0.0, 0.55, p.z / max(0.2, length(p.xz)));
            col *= (1.0 - neckCrease * 0.14 * pAmt);

            // Subtle ghost tabby flank texture (very soft, authentic British Blue coat variation)
            if (uPlushGhost > 0.01) {
              float gAng = abs(atan(p.x, p.z));
              float gWave = p.y * 0.95 + 0.06 * sin(gAng * 3.0) + (nTuft - 0.5) * 0.14;
              float gBand = rings(gWave, 5.4, 0.34) * smoothstep(0.55, 1.15, gAng) * tZone * smoothstep(0.16, 0.36, p.y);
              col *= (1.0 - gBand * 0.11 * uPlushGhost * pAmt);
            }
          #else
            // Arms, tail, ears & paws: combed velvet grain + subtle authentic blue-cat ghost tabby rings
            float fGrain = (vnoise3(vec3(fp.x * 16.0, fp.y * 16.0, fp.z * 16.0)) - 0.5) * 0.48
                         + (vnoise3(fp * 32.0) - 0.5) * 0.24;
            #ifdef ARM
              col *= (1.0 + fGrain * 0.20 * pAmt);
              if (uPlushGhost > 0.01) {
                float armRing = rings(vAlong + fGrain * 0.04, 4.2, 0.36) * smoothstep(0.18, 0.40, vAlong) * (1.0 - smoothstep(0.84, 0.98, vAlong));
                col *= (1.0 - armRing * 0.14 * uPlushGhost * pAmt);
              }
            #elif defined(TAIL)
              col *= (1.0 + fGrain * 0.24 * pAmt);
              if (uPlushGhost > 0.01) {
                float tailRing = rings(vAlong + fGrain * 0.035, 5.5, 0.36) * smoothstep(0.14, 0.30, vAlong);
                col *= (1.0 - tailRing * 0.16 * uPlushGhost * pAmt);
              }
            #elif defined(EAR)
              col *= (1.0 + fGrain * 0.18 * pAmt);
              // Soft silvery ear-base fluff tuft peeking near inner rim
              float earTuft = (1.0 - smoothstep(0.02, 0.15, p.y)) * smoothstep(-0.02, 0.08, p.z) * (1.0 - smoothstep(0.06, 0.16, abs(p.x)));
              col = mix(col, col * 1.28 + vec3(0.025, 0.028, 0.034), earTuft * 0.42 * pAmt);
            #else
              col *= (1.0 + fGrain * 0.14 * pAmt);
            #endif
          #endif

          // Signature British Shorthair silver-blue velvet grazing sheen ("高级银蓝绒毛光晕")
          float rimVelvet = pow(1.0 - ndv, 2.15);
          float rimFluff = 0.72 + 0.28 * vnoise3(p * 20.0);
          vec3 silverGlow = vec3(0.085, 0.098, 0.118) * rimVelvet * rimFluff * uPlushSilver * pAmt;
          col += silverGlow * (0.55 + 0.45 * max(0.0, keyLit * 0.5 + 0.5));
        }

        gl_FragColor = vec4(col, armRootAlpha);
        #include <colorspace_fragment>
      }
    `;return new ni({uniforms:this.uniforms,vertexShader:s,fragmentShader:a,defines:n,transparent:t==="ARM",depthWrite:!0})}createPlushShellMaterial(t,e){const n={[t]:1},s={...this.uniforms,uShellFrac:{value:e}},a=`
      attribute vec3 rest;
      #ifdef CAT_BODY
        uniform vec4 uBend;
        uniform vec3 uHeadRot;
      #endif
      uniform float uPlushAmt;
      uniform float uPlushShellThickness;
      uniform float uShellFrac;
      varying vec3 vRest;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying float vFluffMask;

      void main() {
        vRest = rest;
        vec3 localPos = position;
        vec3 localNrm = normalize(normal);

        float fluffMask = 1.0;
        #ifdef CAT_BODY
          vec3 hp0 = vec3(rest.x / 0.62, (rest.y - 1.56) / 0.44, rest.z / 0.50);
          float hZone = smoothstep(1.22, 1.44, rest.y);
          // Clear central eyes/nose/mouth patch so facial features stay razor sharp!
          float eyeClear = 1.0 - smoothstep(0.36, 0.78, length((hp0.xy - vec2(0.0, 0.06)) / vec2(0.88, 0.74)));
          float frontFace = smoothstep(0.08, 0.52, hp0.z);
          float cheekBoost = (1.0 - smoothstep(0.15, 0.65, abs(hp0.y + 0.24))) * smoothstep(0.55, 0.92, abs(hp0.x)) * hZone;
          float bellyBoost = (1.0 - hZone) * smoothstep(0.04, 0.22, rest.y) * 1.18;
          fluffMask = mix(1.0 + bellyBoost * 0.25, 0.92 + cheekBoost * 0.42, hZone);
          fluffMask *= (1.0 - eyeClear * frontFace * hZone * 0.94);
          // Keep desk base clean
          fluffMask *= smoothstep(0.01, 0.09, rest.y);
        #else
          // Ear shell: fluffy outer edge & base, clear inner ear scoop
          float earInnerClear = (1.0 - smoothstep(0.05, 0.14, abs(rest.x))) * smoothstep(0.04, 0.10, rest.y) * smoothstep(0.0, 0.05, rest.z);
          fluffMask = 0.65 * (1.0 - earInnerClear * 0.85) * smoothstep(-0.04, 0.06, rest.y);
        #endif

        vFluffMask = fluffMask;
        float push = uPlushShellThickness * uShellFrac * fluffMask * uPlushAmt;
        localPos += localNrm * push;

        #ifdef CAT_BODY
          const float HEAD_CY = 1.56;
          const float BODY_H = 1.98;
          const float W_HEAD = 0.9446710;
          const float S_HEAD = 0.8620741;

          float x0 = localPos.x;
          float y0 = localPos.y;
          float z0 = localPos.z;

          float headW = smoothstep(1.14, 1.44, y0);
          float sSpine = smoothstep(0.14, 1.75, y0);
          float wTorso = pow(max(0.0, sSpine), 1.45);
          float w = mix(wTorso, W_HEAD, headW);
          float sw = smoothstep(0.18, BODY_H, y0);
          float headSinkY = HEAD_CY * (1.0 - uBend.z * S_HEAD);
          float swell = 1.0 + uBend.w * (1.0 - smoothstep(0.65, 1.30, y0)) * smoothstep(0.0, 0.25, y0);

          vec3 pDef = vec3(x0 * swell, y0, z0 * swell);

          if (headW > 0.001) {
            float ax = uHeadRot.x * headW;
            float ay = uHeadRot.y * headW;
            float az = uHeadRot.z * headW;
            float cx = cos(ax), sx = sin(ax);
            float cy = cos(ay), sy = sin(ay);
            float cz = cos(az), sz = sin(az);
            mat3 rot = mat3(
              cy * cz + sy * sx * sz,   cx * sz,   -sy * cz + cy * sx * sz,
              -cy * sz + sy * sx * cz,  cx * cz,    sy * sz + cy * sx * cz,
              sy * cx,                 -sx,         cy * cx
            );
            vec3 rel = vec3(pDef.x, pDef.y - HEAD_CY, pDef.z);
            rel = rot * rel;
            pDef = vec3(rel.x, rel.y + HEAD_CY, rel.z);
            localNrm = rot * localNrm;
          }

          float torsoY = pDef.y * (1.0 - uBend.z * sw);
          float headRigidY = pDef.y - HEAD_CY + headSinkY;
          localPos = vec3(pDef.x + uBend.x * w, mix(torsoY, headRigidY, headW), pDef.z + uBend.y * w);
        #endif

        vNormal = normalize(normalMatrix * localNrm);
        vec4 mv = modelViewMatrix * vec4(localPos, 1.0);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,o=`
      uniform vec3 uFur, uEarOuter, uEarTip;
      uniform float uEarOuterAmt, uEarTipAmt, uShade, uPlushAmt, uPlushSilver, uShellFrac;
      varying vec3 vRest;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying float vFluffMask;

      float hash31(vec3 p) {
        p = fract(p * vec3(443.897, 441.423, 437.195));
        p += dot(p, p.yzx + 19.19);
        return fract((p.x + p.y) * p.z);
      }
      float vnoise3(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float n000 = hash31(i);
        float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
        float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
        float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
        float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
        float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
        float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
        float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
        float nx00 = mix(n000, n100, f.x);
        float nx10 = mix(n010, n110, f.x);
        float nx01 = mix(n001, n101, f.x);
        float nx11 = mix(n011, n111, f.x);
        return mix(mix(nx00, nx10, f.y), mix(nx01, nx11, f.y), f.z);
      }

      void main() {
        if (uPlushAmt < 0.01 || vFluffMask < 0.04) discard;
        vec3 p = vRest;
        vec3 n = normalize(vNormal);
        vec3 v = normalize(vViewDir);
        float ndv = clamp(dot(n, v), 0.0, 1.0);

        // Layered shaggy British Shorthair fur strands (drooping slightly downward on outer shells!)
        vec3 sampleP = p + vec3(0.0, uShellFrac * 0.022, 0.0);
        float clump = vnoise3(vec3(sampleP.x * 16.0, sampleP.y * 8.5, sampleP.z * 16.0));
        float strand = vnoise3(vec3(sampleP.x * 34.0, sampleP.y * 22.0, sampleP.z * 34.0));
        float density = clump * 0.58 + strand * 0.42;

        // Higher outer shells narrow into fine soft fur tips
        float cutoff = mix(0.28, 0.64, uShellFrac);
        float alpha = smoothstep(cutoff - 0.14, cutoff + 0.16, density);
        alpha *= mix(0.56, 0.24, uShellFrac) * clamp(vFluffMask, 0.0, 1.0) * uPlushAmt;
        // Emphasize silhouette fuzz & soft shaggy tufts without washing out inner volume
        float rimBoost = mix(0.62, 1.32, pow(1.0 - ndv, 1.15));
        alpha = clamp(alpha * rimBoost, 0.0, 0.78);
        if (alpha < 0.02) discard;

        vec3 col = uFur;
        #ifdef EAR
          col = mix(col, uEarOuter, uEarOuterAmt * smoothstep(0.0, 0.12, abs(p.y)));
          col = mix(col, uEarTip, uEarTipAmt * smoothstep(0.16, 0.38, abs(p.y)));
        #endif

        float keyLit = dot(n, vec3(-0.2785, 0.7361, 0.6167));
        float wrap = keyLit * 0.5 + 0.5;
        float shadeMul = mix(0.84, 1.10, smoothstep(0.12, 0.92, wrap));
        col *= mix(1.0, shadeMul, uShade);

        // Darker roots -> soft silver-blue luminous fur tips!
        float tipLift = mix(0.92, 1.24, uShellFrac);
        col *= tipLift;
        col += vec3(0.068, 0.078, 0.096) * uShellFrac * (0.45 + 0.55 * (1.0 - ndv)) * uPlushSilver * uPlushAmt;

        gl_FragColor = vec4(col, alpha);
        #include <colorspace_fragment>
      }
    `;return new ni({uniforms:s,vertexShader:a,fragmentShader:o,defines:n,transparent:!0,depthWrite:!1,depthTest:!0,side:rn})}applyPalette(t,e=[]){const n=(d,x)=>{this.uniforms[d].value.set(x)};n("uFur",t.fur),n("uLight",t.light),n("uDark",t.dark),n("uPatchA",t.patchA),n("uPatchB",t.patchB),n("uPoint",t.point),n("uInner",t.inner),n("uPawColor",t.paw),this.uniforms.uStripes.value=t.stripes,this.uniforms.uMuzzle.value=t.muzzle,this.uniforms.uBib.value=t.bib,this.uniforms.uCalico.value=t.calico,this.uniforms.uTuxedo.value=t.tuxedo,this.uniforms.uPoints.value=t.points,this.uniforms.uInnerAmt.value=t.innerAmt,this.uniforms.uShade.value=t.shade,this.uniforms.uIsDarkFur.value=t.isDarkFur?1:0,t.earOuter?(n("uEarOuter",t.earOuter),this.uniforms.uEarOuterAmt.value=1):this.uniforms.uEarOuterAmt.value=0,t.earTip?(n("uEarTip",t.earTip),this.uniforms.uEarTipAmt.value=1):this.uniforms.uEarTipAmt.value=0,t.armColor?(n("uArmColor",t.armColor),this.uniforms.uArmColorAmt.value=1):this.uniforms.uArmColorAmt.value=0,t.tailBase?(n("uTailBase",t.tailBase),this.uniforms.uTailBaseAmt.value=1):this.uniforms.uTailBaseAmt.value=0,t.tailTip?(n("uTailTip",t.tailTip),this.uniforms.uTailTipAmt.value=1):this.uniforms.uTailTipAmt.value=0,this.uniforms.uTailStripes.value=t.tailStripes??t.stripes,this.uniforms.uTailGradient.value=t.tailGradient??0;const s=Array.isArray(e)?e.slice(0,Wi):[],a=this.uniforms.uSpotPos.value,o=this.uniforms.uSpotCol.value,r=this.uniforms.uSpotMeta.value,h=new Ue;this.uniforms.uSpotCount.value=s.length;for(let d=0;d<s.length;d++){const x=s[d],_=x.part==="head"?0:x.part==="body"?1:x.part==="leftArm"?2:3;_===0?a[d].set(x.x,-x.y,Math.max(.06,x.rx/55),Math.max(.06,x.ry/45)):_===1?a[d].set(x.x,-x.y,Math.max(.06,x.rx/65),Math.max(.06,x.ry/65)):a[d].set(Math.max(.08,Math.min(.92,x.x)),x.y||0,Math.max(.06,x.rx/95),Math.max(.06,x.ry/30));try{h.set(x.color||"#3c3634")}catch{h.set("#3c3634")}o[d].set(h.r,h.g,h.b,x.opacity??.85),r[d].set(_,-(x.rotation||0),0,0)}}}const kn=.82;function up(){const i=new ki,t=.44,e=t*(288/512),n=t/.54,s=e/.304;return i.moveTo(-.268*n,0),i.bezierCurveTo(-.265*n,.112*s,-.155*n,.15*s,-.045*n,.15*s),i.bezierCurveTo(.055*n,.15*s,.12*n,.088*s,.15*n,.038*s),i.bezierCurveTo(.185*n,.082*s,.232*n,.125*s,.265*n,.118*s),i.bezierCurveTo(.275*n,.095*s,.245*n,.036*s,.214*n,0),i.bezierCurveTo(.245*n,-.036*s,.275*n,-.095*s,.265*n,-.118*s),i.bezierCurveTo(.232*n,-.125*s,.185*n,-.082*s,.15*n,-.038*s),i.bezierCurveTo(.12*n,-.088*s,.055*n,-.15*s,-.045*n,-.15*s),i.bezierCurveTo(-.155*n,-.15*s,-.265*n,-.112*s,-.268*n,0),i.closePath(),{shape:i,minX:-t/2,maxX:t/2,minY:-e/2,maxY:e/2,hangTopY:.146*s}}function fp(i,t,e,n,s){const a=i.attributes.position,o=i.attributes.uv,r=Math.max(1e-5,e-t),h=Math.max(1e-5,s-n);for(let d=0;d<a.count;d++){const x=a.getX(d),_=a.getY(d);o.setXY(d,(x-t)/r,(_-n)/h)}o.needsUpdate=!0}function vn(i,t,e,n,s=32){return new ni({uniforms:{uBase:{value:new Ue(i)},uRim:{value:new Ue(t)},uSpec:{value:e},uSpecPow:{value:s},uRimAmt:{value:n},uIs3D:{value:1}},vertexShader:`
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      void main() {
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vNormalV = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform vec3 uBase;
      uniform vec3 uRim;
      uniform float uSpec;
      uniform float uSpecPow;
      uniform float uRimAmt;
      uniform float uIs3D;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      void main() {
        vec3 col = uBase;
        if (uIs3D > 0.5) {
          vec3 N = normalize(vNormalV);
          vec3 V = normalize(vViewPos);
          vec3 L = normalize(vec3(-0.32, 0.74, 0.58));
          float ndl = dot(N, L);
          float wrap = clamp(ndl * 0.48 + 0.62, 0.28, 1.16);
          col = uBase * mix(0.64, 1.14, wrap);
          vec3 H = normalize(L + V);
          float spec = pow(max(dot(N, H), 0.0), uSpecPow) * uSpec;
          float fres = pow(1.0 - max(dot(N, V), 0.0), 2.4) * uRimAmt;
          col += vec3(spec) + uRim * fres;
        }
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `})}function Uo(i,t,e,n,s=34,a=!1){return new ni({uniforms:{uMap:{value:i},uRim:{value:new Ue(t)},uSpec:{value:e},uSpecPow:{value:s},uRimAmt:{value:n},uDarkFace:{value:a?1:0},uGlint:{value:-1.2},uHover:{value:0},uIs3D:{value:1}},polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vNormalV = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      uniform vec3 uRim;
      uniform float uSpec;
      uniform float uSpecPow;
      uniform float uRimAmt;
      uniform float uDarkFace;
      uniform float uGlint;
      uniform float uHover;
      uniform float uIs3D;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying vec2 vUv;
      void main() {
        vec3 baseCol = texture2D(uMap, vUv, -0.75).rgb;
        float lum = dot(baseCol, vec3(0.299, 0.587, 0.114));
        float plateMask = uDarkFace < 0.5 ? smoothstep(0.16, 0.44, lum) : (1.0 - smoothstep(0.55, 0.82, lum));
        vec3 col = baseCol;
        if (uIs3D > 0.5) {
          vec3 N = normalize(vNormalV);
          vec3 V = normalize(vViewPos);
          vec3 L = normalize(vec3(-0.32, 0.74, 0.58));
          float ndl = dot(N, L);
          float wrap = clamp(ndl * 0.28 + 0.78, 0.68, 1.08);
          col = baseCol * mix(1.0, mix(0.88, 1.08, wrap), plateMask);
          vec3 H = normalize(L + V);
          float spec = pow(max(dot(N, H), 0.0), uSpecPow) * uSpec * 0.42 * plateMask;
          float fres = pow(1.0 - max(dot(N, V), 0.0), 2.8) * uRimAmt * 0.36 * plateMask;
          col += vec3(spec) + uRim * fres;
        }
        float diag = vUv.x * 0.85 + vUv.y * 0.45;
        float band = exp(-pow((diag - uGlint) * 7.2, 2.0));
        col += vec3(1.0, 0.96, 0.84) * band * 0.42 * plateMask;
        col += vec3(0.04, 0.036, 0.025) * uHover * plateMask;
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `})}class pp{collarTagRoot=new it;hitMeshes=[];config={...Tr};is3D=!0;collarR;strapGroup=new it;strapMat=null;strapDisposables=[];pendantAnchor=new it;pendantPivot=new it;plaqueHolder=new it;sideBellPivot=new it;plaqueFaceMat=null;plaqueRimMat=null;plaqueDisposables=[];sideBellDisposables=[];sSwingZ=new ut(0,2.45,.34);sSwingX=new ut(0,3.2,.42);sBellZ=new ut(0,2.95,.3);prevBendX=0;prevBendZ=0;glintPos=-1.4;glintActive=!1;hoverAmt=0;hoveredNow=!1;lastBuildKey="";lastStrapKey="";constructor(t){this.collarR=t,this.collarTagRoot.add(this.strapGroup),this.pendantAnchor.add(this.pendantPivot),this.pendantPivot.add(this.plaqueHolder),this.pendantAnchor.add(this.sideBellPivot),this.collarTagRoot.add(this.pendantAnchor),this.collarTagRoot.visible=!1}getConfig(){return this.config}isCollarTagActive(){return this.config.enabled}setRenderStyle3D(t){this.is3D=t;const e=t?1:0;this.strapMat&&(this.strapMat.uniforms.uIs3D.value=e),this.plaqueFaceMat&&(this.plaqueFaceMat.uniforms.uIs3D.value=e),this.plaqueRimMat&&(this.plaqueRimMat.uniforms.uIs3D.value=e)}setConfig(t){const e=this.config.name,n=this.config.enabled;if(this.config={...this.config,...t},this.collarTagRoot.visible=this.config.enabled,!this.config.enabled){this.hitMeshes.length=0,this.lastBuildKey="",this.setHovered(!1);return}const s=`${this.config.strap}|${this.config.material}`;s!==this.lastStrapKey&&(this.lastStrapKey=s,this.rebuildStrap());const a=[this.config.name,this.config.material,this.config.withBell?1:0,this.config.size,this.config.fontStyle,this.config.showPawIcon?1:0].join("|");a!==this.lastBuildKey&&(this.lastBuildKey=a,this.rebuildMeshes()),(this.config.name!==e||!n&&this.config.enabled)&&(this.triggerGlint(),this.kickTag(.55))}triggerGlint(){this.glintPos=-.55,this.glintActive=!0}kickTag(t=1){const e=Math.random()<.5?-1:1;this.sSwingZ.kick(e*3.2*t),this.sSwingX.kick(2.4*t),this.sBellZ.kick(-e*4.2*t)}onTypingImpulse(t){this.config.enabled&&(this.sSwingZ.kick(t*.68),this.sSwingX.kick(.48),this.sBellZ.kick(t*1.1))}setHovered(t){t&&!this.hoveredNow&&(this.triggerGlint(),this.sSwingZ.kick(1.25)),this.hoveredNow=t}clearGroup(t,e){for(;t.children.length>0;)t.remove(t.children[0]);for(const n of e)n.dispose();e.length=0}rebuildStrap(){this.clearGroup(this.strapGroup,this.strapDisposables);const t=Er[this.config.strap],e=Ma[this.config.material];if(t.isChain){const n=vn(t.chainColor||e.ringColor,t.chainHighlight||e.rimHighlight,.46,.34,44);n.uniforms.uIs3D.value=this.is3D?1:0,this.strapMat=n,this.strapDisposables.push(n);const s=new Ht(.0165,10,8);this.strapDisposables.push(s);const a=46,o=new ec(s,n,a),r=new li,h=new xn,d=new U,x=new U(1.12,.96,.96);for(let _=0;_<a;_++){const f=_/a*Math.PI*2,l=this.collarR+.015;d.set(Math.sin(f)*l,.016*(1-Math.cos(f))-.008,Math.cos(f)*l*kn),h.setFromAxisAngle(new U(0,1,0),f),r.compose(d,h,x),o.setMatrixAt(_,r)}o.instanceMatrix.needsUpdate=!0,o.renderOrder=4,this.strapGroup.add(o)}else{const n=vn(t.color,"#e6edf8",.16,.2,22);n.uniforms.uIs3D.value=this.is3D?1:0,this.strapMat=n,this.strapDisposables.push(n);const s=[],a=48;for(let f=0;f<a;f++){const l=f/a*Math.PI*2,S=this.collarR+.015;s.push(new U(Math.sin(l)*S,.016*(1-Math.cos(l))-.008,Math.cos(l)*S*kn))}const o=new gi(s,!0,"catmullrom",.5),r=new On(o,64,.024,12,!0);r.scale(1,1.08,1),this.strapDisposables.push(r);const h=new Ae(r,n);h.renderOrder=4,this.strapGroup.add(h);const d=new Li(.028,.007,10,18),x=vn(e.ringColor,e.rimHighlight,.42,.32,38);x.uniforms.uIs3D.value=this.is3D?1:0,this.strapDisposables.push(d,x);const _=new Ae(d,x);_.position.set(0,-.012,(this.collarR+.022)*kn),_.rotation.y=Math.PI/2,_.renderOrder=5,this.strapGroup.add(_)}}rebuildMeshes(){this.hitMeshes.length=0,this.clearGroup(this.plaqueHolder,this.plaqueDisposables),this.clearGroup(this.sideBellPivot,this.sideBellDisposables),this.plaqueFaceMat=null,this.plaqueRimMat=null;const t=Ma[this.config.material],e=yr[this.config.size],n=up(),s=.02,a=.008,o=.006,r=new tc(n.shape,{depth:s,bevelEnabled:!0,bevelThickness:a,bevelSize:o,bevelSegments:4,curveSegments:28});r.translate(0,0,-s/2);const h=vn(t.rimColor,t.rimHighlight,t.specStrength,t.rimStrength,t.specPower);h.uniforms.uIs3D.value=this.is3D?1:0,this.plaqueRimMat=h;const d=new Ae(r,h);d.renderOrder=7;const x=Pr(this.config),_=new bi(x);_.colorSpace=fi,_.anisotropy=8,_.needsUpdate=!0;const f=new Ni(n.shape,28);fp(f,n.minX,n.maxX,n.minY,n.maxY);const l=Uo(_,t.rimHighlight,t.specStrength,t.rimStrength,t.specPower,t.isDarkFace);l.uniforms.uIs3D.value=this.is3D?1:0,this.plaqueFaceMat=l;const S=new Ae(f,l);S.position.z=s/2+a+.0018,S.renderOrder=8;const b=Rr(this.config.material),c=new bi(b);c.colorSpace=fi,c.needsUpdate=!0;const u=Uo(c,t.rimHighlight,t.specStrength,t.rimStrength,t.specPower,t.isDarkFace);u.uniforms.uIs3D.value=this.is3D?1:0;const M=new Ae(f,u);M.rotation.y=Math.PI,M.position.z=-.0198,M.renderOrder=8;const T=vn(t.ringColor,t.rimHighlight,.46,.34,42);T.uniforms.uIs3D.value=this.is3D?1:0;const w=new Li(.024,.007,10,18),P=new Ae(w,T);P.position.set(0,n.hangTopY+.014,0),P.renderOrder=7;const y=new it;if(y.add(d,S,M,P),y.position.set(0,-.15086513157894738,0),y.scale.setScalar(e),this.plaqueHolder.add(y),this.hitMeshes.push(d,S),this.plaqueDisposables.push(r,h,_,f,l,c,u,T,w),this.config.withBell){const A=new Ht(.042,18,14),z=vn("#e8b842","#fff4cc",.44,.32,38);z.uniforms.uIs3D.value=this.is3D?1:0;const I=new Ae(A,z);I.renderOrder=7;const L=new Ci(.04,.008),N=new ot({color:"#2b1e08"}),B=new Ae(L,N);B.position.set(0,-.013,.042+.0015),B.rotation.x=-.32,B.renderOrder=8;const R=new Li(.013,.0045,8,14),q=new Ae(R,h);q.position.y=.042+.006,q.renderOrder=7;const Z=new it;Z.position.set(0,-.056,0),Z.add(I,B,q),this.sideBellPivot.add(Z),this.sideBellDisposables.push(A,z,L,N,R)}}update(t){const e=$(t.dt,.001,.05);this.glintActive&&(this.glintPos+=e*2.15,this.glintPos>1.85&&(this.glintActive=!1,this.glintPos=-1.4));const n=this.hoveredNow?1:0;this.hoverAmt+=(n-this.hoverAmt)*(1-Math.exp(-12*e)),this.plaqueFaceMat&&(this.plaqueFaceMat.uniforms.uGlint.value=this.glintPos,this.plaqueFaceMat.uniforms.uHover.value=this.hoverAmt);const s=this.config.enabled&&!t.isDafeiyu;if(this.collarTagRoot.visible=s,!s)return;const a=t.collarRadiusAtY/Math.max(.05,this.collarR);this.strapGroup.scale.set(a,1,a),this.collarTagRoot.position.set(t.bendX*t.spineWeight,t.collarY*(1-t.squash*t.sinkWeight),t.bendZ*t.spineWeight);const o=$(Math.atan(t.bendZ*t.spineSlope)*.45,-.18,.18),r=$(-Math.atan(t.bendX*t.spineSlope)*.45,-.18,.18);this.collarTagRoot.rotation.set(o,0,r);const h=(this.collarR+.042)*a,d=Math.max(0,t.bellySwell)*.075+t.sleepAmt*.05;this.pendantAnchor.position.set(0,-.012,h*kn+.018+d),this.pendantAnchor.rotation.set(-o,0,-r);const x=$((t.bendX-this.prevBendX)/e,-3,3),_=$((t.bendZ-this.prevBendZ)/e,-3,3);this.prevBendX=t.bendX,this.prevBendZ=t.bendZ;const f=$(-x*.09+t.scruffSwing*t.scruffAmt*.34,-.45,.45),l=$(-_*.07+t.scruffAmt*.12,-.22,.25),S=this.sSwingZ.step(f,e),b=this.sSwingX.step(l,e),c=this.sBellZ.step(f*1.15,e),u=-.34-t.sleepAmt*.12-Math.max(0,t.bellySwell)*.24;if(this.pendantPivot.rotation.set(u+b,0,S),this.plaqueHolder.scale.setScalar(1+this.hoverAmt*.07),this.config.withBell){const T=(this.collarR+.038)*a;this.sideBellPivot.position.set(Math.sin(.3)*T-this.pendantAnchor.position.x,.004,Math.cos(.3)*T*kn-this.pendantAnchor.position.z+.01),this.sideBellPivot.rotation.set(-.18+b*.8,0,c+.12)}}dispose(){this.clearGroup(this.strapGroup,this.strapDisposables),this.clearGroup(this.plaqueHolder,this.plaqueDisposables),this.clearGroup(this.sideBellPivot,this.sideBellDisposables),this.hitMeshes.length=0}}function qs(i){return new ni({uniforms:{uLit:{value:new Ue("#e63345")},uMid:{value:new Ue("#c81d32")},uShadow:{value:new Ue("#6e0c1b")},uRim:{value:new Ue("#ff8e9c")},uRibFreq:{value:(i==null?void 0:i.ribFreq)??34},uRibAmp:{value:(i==null?void 0:i.ribAmp)??.055},uUseAlongAo:{value:i!=null&&i.useAlongAo?1:0},uIs3D:{value:1}},vertexShader:`
      attribute float along;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying vec3 vLocalPos;
      varying float vAlong;
      void main() {
        vLocalPos = position;
        vAlong = along;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vNormalV = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform vec3 uLit;
      uniform vec3 uMid;
      uniform vec3 uShadow;
      uniform vec3 uRim;
      uniform float uRibFreq;
      uniform float uRibAmp;
      uniform float uUseAlongAo;
      uniform float uIs3D;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying vec3 vLocalPos;
      varying float vAlong;
      void main() {
        vec3 col = uMid;
        if (uIs3D > 0.5) {
          vec3 N = normalize(vNormalV);
          vec3 V = normalize(vViewPos);
          vec3 L = normalize(vec3(-0.34, 0.74, 0.58));
          float ndl = dot(N, L);
          float litT = smoothstep(-0.45, 0.85, ndl);
          // Rich 3-stop velvet crimson ramp (deep berry shadow -> vibrant Santa red -> plush highlight)
          vec3 base = mix(uShadow, uMid, smoothstep(0.0, 0.55, litT));
          base = mix(base, uLit, smoothstep(0.48, 1.0, litT));

          // Subtle procedural knit V-stitch / wool grain (zero textures!)
          float rowWave = sin(vLocalPos.y * uRibFreq * 1.35 + vAlong * 18.0);
          float chevron = sin((vLocalPos.x - vLocalPos.z) * uRibFreq + abs(rowWave) * 1.25);
          float knitGrain = (rowWave * 0.45 + chevron * 0.55) * uRibAmp;

          // Ambient occlusion where crimson cloth tucks inside the white plush cuff + subtle underside crease
          float brimAo = mix(1.0, smoothstep(0.0, 0.16, vAlong) * 0.34 + 0.66, uUseAlongAo);
          float undersideAo = mix(0.84, 1.0, smoothstep(-0.85, 0.25, N.y));

          // Soft velvet peach-fuzz grazing sheen
          float ndv = max(dot(N, V), 0.0);
          float velvetRim = pow(1.0 - ndv, 2.35) * (0.28 + 0.14 * litT);
          // Gentle warm satin top highlight
          vec3 H = normalize(L + V);
          float softSpec = pow(max(dot(N, H), 0.0), 10.0) * 0.08;

          col = base * (1.0 + knitGrain) * brimAo * undersideAo + uRim * velvetRim + vec3(1.0, 0.82, 0.84) * softSpec;
        }
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `})}function Mr(i){return new ni({uniforms:{uLit:{value:new Ue("#fffdf8")},uMid:{value:new Ue("#ede7df")},uShadow:{value:new Ue("#b6aeb8")},uRim:{value:new Ue("#ffffff")},uGrainAmp:{value:(i==null?void 0:i.grainAmp)??.032},uIs3D:{value:1}},vertexShader:`
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = position;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vNormalV = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform vec3 uLit;
      uniform vec3 uMid;
      uniform vec3 uShadow;
      uniform vec3 uRim;
      uniform float uGrainAmp;
      uniform float uIs3D;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying vec3 vLocalPos;
      void main() {
        vec3 col = vec3(0.97, 0.95, 0.92);
        if (uIs3D > 0.5) {
          vec3 N = normalize(vNormalV);
          vec3 V = normalize(vViewPos);
          vec3 L = normalize(vec3(-0.34, 0.74, 0.58));
          float ndl = dot(N, L);
          // Volumetric 3-stop fleece ramp so white fur NEVER blows out to flat #ffffff!
          float litT = smoothstep(-0.55, 0.85, ndl);
          vec3 base = mix(uShadow, uMid, smoothstep(0.0, 0.52, litT));
          base = mix(base, uLit, smoothstep(0.45, 1.0, litT));

          // Soft sherpa / fleece micro-tuft texture (pure math, zero textures)
          float g1 = sin(vLocalPos.x * 58.0 + sin(vLocalPos.z * 49.0)) * cos(vLocalPos.y * 54.0 + vLocalPos.x * 23.0);
          float g2 = sin((vLocalPos.x + vLocalPos.y - vLocalPos.z) * 86.0);
          float fleece = (g1 * 0.6 + g2 * 0.4) * uGrainAmp;

          // Subtle underside grounding shadow so the rolled cuff feels thick & pillowy
          float underShadow = mix(0.84, 1.0, smoothstep(-0.92, 0.20, N.y));
          // Delicate fuzzy halo rim only on grazing silhouette edges
          float ndv = max(dot(N, V), 0.0);
          float rim = pow(1.0 - ndv, 2.8) * 0.16;

          col = base * (1.0 + fleece) * underShadow + uRim * rim;
        }
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `})}function No(i,t,e=.34,n=.22){return new ni({uniforms:{uBase:{value:new Ue(i)},uRim:{value:new Ue(t)},uSpec:{value:e},uRimAmt:{value:n},uIs3D:{value:1}},vertexShader:`
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      void main() {
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vNormalV = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform vec3 uBase;
      uniform vec3 uRim;
      uniform float uSpec;
      uniform float uRimAmt;
      uniform float uIs3D;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      void main() {
        vec3 col = uBase;
        if (uIs3D > 0.5) {
          vec3 N = normalize(vNormalV);
          vec3 V = normalize(vViewPos);
          vec3 L = normalize(vec3(-0.35, 0.72, 0.60));
          float wrap = clamp(dot(N, L) * 0.50 + 0.58, 0.24, 1.15);
          vec3 H = normalize(L + V);
          float spec = pow(max(dot(N, H), 0.0), 28.0) * uSpec;
          float fres = pow(1.0 - max(dot(N, V), 0.0), 2.3) * uRimAmt;
          col = uBase * mix(0.62, 1.16, wrap) + vec3(spec) + uRim * fres;
        }
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `})}function xr(i){const{majorR:t,tubeR:e,heightScale:n,saddleDrop:s,ovalZ:a=.92}=i,o=new Li(t,e,18,42);o.rotateX(Math.PI/2);const r=o.attributes.position;for(let h=0;h<r.count;h++){let d=r.getX(h),x=r.getY(h),_=r.getZ(h);const f=Math.atan2(_,d),l=1+Math.sin(f*7+x*9)*.022+Math.cos(f*11-x*6)*.015;x*=n*l;const S=x<0?1+-x/Math.max(.01,e*n)*.045:1;d*=l*S,_*=a*l*S;const b=$(d/Math.max(.01,t),-1.25,1.25),c=$(_/Math.max(.01,t*a),-1.25,1.25);x-=(b*b*.5+c*c*.56)*s,r.setXYZ(h,d,x,_)}return o.computeVertexNormals(),o}function br(i){const t=new Ht(i,20,16),e=t.attributes.position;for(let n=0;n<e.count;n++){const s=e.getX(n),a=e.getY(n),o=e.getZ(n),r=s/i,h=a/i,d=o/i,x=1+Math.sin(r*5.2+h*4.4)*Math.cos(d*5)*.036+Math.cos(h*7.5-r*4.8)*.018;e.setXYZ(n,s*x,a*x*.96,o*x)}return t.computeVertexNormals(),t}function mp(i){const t=[],e=[],n=new Ht(i*.94,14,11);n.scale(1.03,.94,1.01),t.push({geo:n}),e.push(n);const s=new Li(i*.94,i*.145,7,22);e.push(s);const a=[[.25,0,.15],[1.2,.55,.1],[.65,1.25,-.3],[-.45,.85,.72],[1.48,-.4,.95],[.1,-1.05,.45]],o=new cs,r=new xn,h=new U(1,1,1),d=new U;for(const[f,l,S]of a)o.set(f,l,S),r.setFromEuler(o),t.push({geo:s,matrix:new li().compose(d,r,h)});const x=_i(t),_=x.attributes.position.count;x.setAttribute("along",new An(new Float32Array(_).fill(.5),1));for(const f of e)f.dispose();return x}function gp(){const i=new Ji(.0055,.0135,.61,8);i.translate(0,.035,0);const t=new Ht(.028,9,8);return t.translate(0,-.275,0),{shaftGeo:i,beadGeo:t}}function vp(){const i=document.createElement("canvas");i.width=64,i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,3,32,32,30);e.addColorStop(0,"rgba(8, 8, 12, 0.42)"),e.addColorStop(.6,"rgba(8, 8, 12, 0.16)"),e.addColorStop(1,"rgba(8, 8, 12, 0)"),t.fillStyle=e,t.fillRect(0,0,64,64);const n=new bi(i);return n.colorSpace=fi,n}class Sp{root=new it;redBallMat;redWipMat;whiteFleeceMat;bambooMat;beadMat;shadowTex;shadowMat;yarnBallRoot=new it;yarnBallMesh;yarnShadow;yarnStrand;needleL=new it;needleR=new it;wipGroup=new it;wipCuffMesh;wipBodyTube;wipPomMesh;stitchBeadL;stitchBeadR;yarnRollX=0;yarnRollZ=0;lastStitchHalf=0;yarnHopSpring=new ut(0,6.2,.52);vDirL=new U;vDirR=new U;vUp=new U(0,1,0);vMid=new U;vYarnStart=new U;vYarnEnd=new U;vYarnCtrl=new U;vTipPos=new U;disposables=[];constructor(){this.redBallMat=qs({ribFreq:32,ribAmp:.065,useAlongAo:!1}),this.redWipMat=qs({ribFreq:36,ribAmp:.055,useAlongAo:!0}),this.whiteFleeceMat=Mr({grainAmp:.032}),this.bambooMat=No("#dfb477","#fff0cf",.34,.24),this.beadMat=No("#e8b23c","#fff4bd",.56,.32),this.shadowTex=vp(),this.shadowMat=new ot({map:this.shadowTex,transparent:!0,depthWrite:!1,opacity:.72});const t=mp(.185);this.yarnBallMesh=new Ae(t,this.redBallMat),this.yarnBallMesh.renderOrder=8;const e=new Ci(.46,.4);this.yarnShadow=new Ae(e,this.shadowMat),this.yarnShadow.rotation.x=-Math.PI/2,this.yarnShadow.position.y=-.178,this.yarnShadow.renderOrder=1,this.yarnBallRoot.add(this.yarnShadow,this.yarnBallMesh),this.root.add(this.yarnBallRoot),this.yarnStrand=new di(10,6,this.redBallMat,14),this.root.add(this.yarnStrand.mesh);const{shaftGeo:n,beadGeo:s}=gp(),a=new Li(.017,.0085,6,12);a.rotateX(Math.PI/2);const o=a.attributes.position.count;a.setAttribute("along",new An(new Float32Array(o).fill(.5),1));const r=x=>{const _=new Ae(n,this.bambooMat);_.renderOrder=22;const f=new Ae(s,this.beadMat);f.renderOrder=22;const l=new Ae(a,this.whiteFleeceMat);return l.position.y=.14,l.renderOrder=23,x.add(_,f,l),l};this.stitchBeadL=r(this.needleL),this.stitchBeadR=r(this.needleR),this.root.add(this.needleL,this.needleR);const h=xr({majorR:.132,tubeR:.044,heightScale:1.18,saddleDrop:.012,ovalZ:.92});this.wipCuffMesh=new Ae(h,this.whiteFleeceMat),this.wipCuffMesh.renderOrder=19,this.wipBodyTube=new di(14,16,this.redWipMat,18);const d=br(.054);this.wipPomMesh=new Ae(d,this.whiteFleeceMat),this.wipPomMesh.renderOrder=20,this.wipGroup.add(this.wipCuffMesh,this.wipBodyTube.mesh,this.wipPomMesh),this.root.add(this.wipGroup),this.root.visible=!1,this.disposables.push(this.redBallMat,this.redWipMat,this.whiteFleeceMat,this.bambooMat,this.beadMat,this.shadowTex,this.shadowMat,t,e,n,s,a,h,d,this.yarnStrand.mesh.geometry,this.wipBodyTube.mesh.geometry)}update(t){const{dt:e,knitAmt:n,knitPhase:s,progress:a,pawL:o,pawR:r,stitchCenter:h,yarnHome:d,yarnCtrl:x,renderStyle:_}=t,f=De(.02,.92,n);if(f<=.004){this.root.visible=!1;return}this.root.visible=!0;const l=_==="3d"?1:0;this.redBallMat.uniforms.uIs3D.value=l,this.redWipMat.uniforms.uIs3D.value=l,this.whiteFleeceMat.uniforms.uIs3D.value=l,this.bambooMat.uniforms.uIs3D.value=l,this.beadMat.uniforms.uIs3D.value=l;const S=Math.floor(s/Math.PI);S!==this.lastStitchHalf&&(this.lastStitchHalf=S,this.yarnHopSpring.kick(.55));const b=Math.max(0,this.yarnHopSpring.step(0,e)),c=.5+.5*Math.sin(s);this.yarnRollX=(this.yarnRollX+e*(.28+c*.55)*f)%(Math.PI*2),this.yarnRollZ=(this.yarnRollZ+e*(.18+b*.9)*f)%(Math.PI*2),this.yarnBallRoot.position.set(d.x,d.y,d.z),this.yarnBallRoot.scale.setScalar(f),this.yarnBallMesh.position.y=b*.035,this.yarnBallMesh.rotation.set(this.yarnRollX,.35,this.yarnRollZ),this.yarnShadow.scale.setScalar(1-b*.14);const u=Math.sin(s),M=Math.sin(s*2);this.vDirL.set(h.x+.035-o.x,h.y+.088+M*.01-o.y,h.z+.012-o.z),this.vDirL.lengthSq()>1e-6?this.vDirL.normalize():this.vDirL.set(.75,.62,.16).normalize(),this.needleL.position.copy(o).addScaledVector(this.vDirL,.12),this.needleL.quaternion.setFromUnitVectors(this.vUp,this.vDirL),this.needleL.scale.setScalar(f),this.vDirR.set(h.x-.035+u*.024-r.x,h.y+.095+u*.032-r.y,h.z+.034+Math.cos(s)*.02-r.z),this.vDirR.lengthSq()>1e-6?this.vDirR.normalize():this.vDirR.set(-.75,.62,.16).normalize(),this.needleR.position.copy(r).addScaledVector(this.vDirR,.12),this.needleR.quaternion.setFromUnitVectors(this.vUp,this.vDirR),this.needleR.scale.setScalar(f);const w=a>=.22?this.redBallMat:this.whiteFleeceMat;this.stitchBeadL.material!==w&&(this.stitchBeadL.material=w),this.stitchBeadR.material!==w&&(this.stitchBeadR.material=w);const P=d.x>h.x;this.vYarnStart.set(d.x+(x?P?-.04:.04:.12)*f,d.y+.13*f,d.z+.09*f);const y=P?r.x:o.x;this.vYarnEnd.set(K(y,h.x,x?.78:.72),h.y+.015+u*.015,h.z+.025);const m=.15-c*.045;x?this.vYarnCtrl.set(x.x+(P?1:-1)*c*.015,x.y-m*.35,x.z):this.vYarnCtrl.set(K(this.vYarnStart.x,this.vYarnEnd.x,.45),Math.min(this.vYarnStart.y,this.vYarnEnd.y)-m+.06,K(this.vYarnStart.z,this.vYarnEnd.z,.55)+.11);const A=.0125*f;this.yarnStrand.update((ae,Q)=>{const H=1-ae;Q.set(H*H*this.vYarnStart.x+2*H*ae*this.vYarnCtrl.x+ae*ae*this.vYarnEnd.x,H*H*this.vYarnStart.y+2*H*ae*this.vYarnCtrl.y+ae*ae*this.vYarnEnd.y,H*H*this.vYarnStart.z+2*H*ae*this.vYarnCtrl.z+ae*ae*this.vYarnEnd.z)},()=>A);const z=$(a,0,1),I=Math.sin(s)*.052,L=Math.cos(s*.5)*.032,N=De(.18,.96,z),B=K(.055,.215,N);this.wipGroup.position.set(h.x,h.y+.01,h.z+.022),this.wipGroup.rotation.set(.14+L,.06,I),this.wipGroup.scale.setScalar(f);const R=De(0,.28,z),q=K(.56,1,R),Z=K(.62,1,R);if(this.wipCuffMesh.position.set(0,-B,0),this.wipCuffMesh.scale.set(q,Z,q),N>.02){this.wipBodyTube.mesh.visible=!0;const ae=K(.045,.275,N),Q=De(.45,1,N),H=.13*q,ie=K(.095,.014,De(.24,.95,N));this.wipBodyTube.update((ue,Ee)=>{const V=De(.32,1,ue)*Q,j=V*V,se=V*.075+j*.085,xe=-B+.02+Math.sin(ue*Math.PI*.58)*ae-j*.09,Se=Math.sin(ue*Math.PI)*.018-j*.022;Ee.set(se,xe,Se),ue>=.999&&this.vTipPos.copy(Ee)},ue=>{const Ee=Math.pow(1-ue,1.08);return K(ie,H,Ee)}),this.vMid.copy(this.vTipPos)}else this.wipBodyTube.mesh.visible=!1,this.vMid.set(0,-B+.02,0);const X=De(.86,.99,z);this.wipPomMesh.visible=X>.02,this.wipPomMesh.visible&&(this.wipPomMesh.position.set(this.vMid.x+.014,this.vMid.y-.008,this.vMid.z),this.wipPomMesh.scale.setScalar(X))}dispose(){for(const t of this.disposables)t.dispose()}}class _p{root=new it;redVelvetMat;whiteFleeceMat;brimMesh;coneTube;pomMesh;popSpring=new ut(0,6.2,.56);swayXSpring=new ut(0,4.2,.48);bounceYSpring=new ut(0,4.8,.5);prevHeadRoll=0;prevHeadPitch=0;prevSquash=0;headsetBlend=0;tipPos=new U;disposables=[];constructor(){this.redVelvetMat=qs({ribFreq:30,ribAmp:.048,useAlongAo:!0}),this.whiteFleeceMat=Mr({grainAmp:.028});const t=xr({majorR:.236,tubeR:.074,heightScale:1.28,saddleDrop:.038,ovalZ:.92});this.brimMesh=new Ae(t,this.whiteFleeceMat),this.brimMesh.renderOrder=24,this.root.add(this.brimMesh),this.coneTube=new di(20,22,this.redVelvetMat,23),this.root.add(this.coneTube.mesh);const e=br(.088);this.pomMesh=new Ae(e,this.whiteFleeceMat),this.pomMesh.renderOrder=25,this.root.add(this.pomMesh),this.root.visible=!1,this.disposables.push(this.redVelvetMat,this.whiteFleeceMat,t,e,this.coneTube.mesh.geometry)}triggerPopIn(t=!1){this.popSpring.set(.01),this.popSpring.kick(t?9.5:5.5),this.bounceYSpring.kick(t?3.2:1.4),this.swayXSpring.kick(t?2.4:.8)}snapVisible(t){this.popSpring.set(t?1:0),this.root.visible=t}update(t){const{dt:e,visible:n,headsetOn:s,contour:a,headRoll:o,headPitch:r,headYaw:h,squash:d,scruffSwing:x,renderStyle:_,customMount:f}=t,l=$(this.popSpring.step(n?1:0,e),0,1.32);if(!n&&l<.012){this.root.visible=!1,this.prevHeadRoll=o,this.prevHeadPitch=r,this.prevSquash=d;return}this.root.visible=!0;const S=_==="3d"?1:0;this.redVelvetMat.uniforms.uIs3D.value=S,this.whiteFleeceMat.uniforms.uIs3D.value=S,this.headsetBlend+=((s?1:0)-this.headsetBlend)*Oe(10,e);const b=Math.max(.004,e),c=$((o-this.prevHeadRoll)/b,-6,6),u=$((r-this.prevHeadPitch)/b,-6,6),M=$((d-this.prevSquash)/b,-6,6);this.prevHeadRoll=o,this.prevHeadPitch=r,this.prevSquash=d;const T=$(-o*.4-c*.052+x*.15-h*.12,-.32,.32),w=$(-M*.062+u*.042,-.2,.2),P=this.swayXSpring.step(T,e),y=this.bounceYSpring.step(w,e),m=f?1.04:K(1,$(a.headWidth,.84,1.2),.55),A=f?1:a.earShape==="folded"||a.earShape==="floppy"?1.04:.96,z=f?-.012:a.jawSquareness*.018,I=f?0:this.headsetBlend;this.root.position.set(.006,.388-z+I*.02,(f?.012:.03)+I*.084),this.root.rotation.set(-.05+I*.14,.02,-.1),this.root.scale.set(l*m*A,l*(f?1.02:.96),l*(f?1.02:.94)),this.coneTube.update((L,N)=>{const B=De(.18,1,L),R=De(.42,1,L),q=R*R,Z=B*.145+R*.235+q*.095+P*L*L*.28,X=.034+Math.sin(L*Math.PI*.62)*.365-q*.225+y*L*.2,ae=-.012+Math.sin(L*Math.PI*.75)*.028-q*.075;N.set(Z,X,ae),L>=.999&&this.tipPos.copy(N)},L=>{const N=.214*Math.pow(1-L,1.12),B=Math.sin($(L/.55,0,1)*Math.PI)*.026*(1-L),R=Math.exp(-Math.pow((L-.54)/.14,2))*.014;return Math.max(.016,N+B-R)}),this.pomMesh.position.set(this.tipPos.x+.022+P*.03,this.tipPos.y-.032+y*.025,this.tipPos.z+.008),this.pomMesh.rotation.set(y*1.2,0,-P*1.4)}dispose(){for(const t of this.disposables)t.dispose()}}const ko={red:"#d9483b",blue:"#3d7cc9",pink:"#e57b98",green:"#4fa368"},ds=.175,us=.16,mi=.82,Sn=1.98,ji=1.56;function Fo(i){const t=new Ht(1,10,8),e=t.attributes.position.count;return t.setAttribute("along",new An(new Float32Array(e).fill(i),1)),t}function ns(i,t){const e=t.order??0,n=new di(t.segments,t.radial,t.fill,e);i.add(n.mesh);const s=[],a=[];t.capStart!==!1&&a.push(0),t.capEnd!==!1&&a.push(1);for(let r=0;r<a.length;r++){const h=new Ae(a[r]>=1?t.capGeoEnd:t.capGeoStart,t.fill);h.renderOrder=e,i.add(h),s.push(h)}const o=new U;return{fill:n,caps:s,update(r,h){n.update(r,h),a.forEach((d,x)=>{r(d,o);const _=Math.max(.002,h(d));s[x].position.copy(o),s[x].scale.setScalar(_)})}}}function _n(i,t){return i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <project_vertex>",`vec4 mvPosition = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        mvPosition = instanceMatrix * mvPosition;
      #endif
      mvPosition = modelViewMatrix * mvPosition;
      mvPosition.xyz -= normalize(mvPosition.xyz) * ${t.toFixed(4)};
      gl_Position = projectionMatrix * mvPosition;`)},i}const si=new Map,Mp=20;let ss=null;function on(i){const t=i.image;t&&typeof t.width=="number"&&typeof t.height=="number"&&(t.width=1,t.height=1),i.dispose()}function xp(){for(const i of si.values())on(i.tex);si.clear()}function bp(){for(const[i,t]of si)i.startsWith("pop:")&&(on(t.tex),si.delete(i))}function Ap(i){const t=`pop:${i}`,e=si.get(t);if(e)return e;if(si.size>=Mp){for(const[_,f]of si)if(_.startsWith("pop:")){on(f.tex),si.delete(_);break}}const n=110,s='700 48px "Segoe UI", system-ui, sans-serif';if(!ss){const _=document.createElement("canvas");_.width=1,_.height=1,ss=_.getContext("2d")}ss.font=s;const a=Math.max(114,Math.ceil(ss.measureText(i).width)+52),o=document.createElement("canvas");o.width=a,o.height=n;const r=o.getContext("2d"),h=24;r.fillStyle="#fbfaf3",r.strokeStyle="#24262e",r.lineWidth=6,r.beginPath(),r.moveTo(h+4,5),r.lineTo(a-h-4,5),r.quadraticCurveTo(a-4,5,a-4,h+5),r.lineTo(a-4,n-h-5),r.quadraticCurveTo(a-4,n-5,a-h-4,n-5),r.lineTo(h+4,n-5),r.quadraticCurveTo(4,n-5,4,n-h-5),r.lineTo(4,h+5),r.quadraticCurveTo(4,5,h+4,5),r.closePath(),r.fill(),r.stroke(),r.fillStyle="#181a20",r.font=s,r.textAlign="center",r.textBaseline="middle",r.fillText(i,a/2,n/2+2);const d=new bi(o);d.colorSpace=fi;const x={tex:d,aspect:a/n};return si.set(t,x),x}function Fs(i){const t=`fx:${i}`,e=si.get(t);if(e)return e.tex;const n=document.createElement("canvas");n.width=128,n.height=128;const s=n.getContext("2d");if(i==="z")s.font='800 84px "Segoe UI", system-ui, sans-serif',s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",s.lineWidth=14,s.strokeStyle="#15161c",s.strokeText("Z",64,68),s.fillStyle="#f8f8f2",s.fillText("Z",64,68);else if(i==="anger"){s.lineCap="round";const o=()=>{for(const[r,h,d,x]of[[24,24,.1,1.45],[104,24,1.7,3.05],[104,104,3.25,4.6],[24,104,4.82,6.18]])s.beginPath(),s.arc(r,h,31,d,x),s.stroke()};s.strokeStyle="#14151a",s.lineWidth=28,o(),s.stroke(),s.strokeStyle="#e5483d",s.lineWidth=14,o(),s.stroke()}else if(i==="bang"){s.beginPath();for(let o=0;o<20;o++){const r=o/20*Math.PI*2,h=o%2?26:58;o===0?s.moveTo(64+Math.cos(r)*h,64+Math.sin(r)*h):s.lineTo(64+Math.cos(r)*h,64+Math.sin(r)*h)}s.closePath(),s.fillStyle="#fbfaf3",s.fill(),s.strokeStyle="#1d1d1b",s.lineWidth=7,s.stroke()}else if(i==="heart")s.beginPath(),s.moveTo(64,108),s.bezierCurveTo(6,62,16,12,64,42),s.bezierCurveTo(112,12,122,62,64,108),s.closePath(),s.fillStyle="#ffcb52",s.fill(),s.strokeStyle="#241f1c",s.lineWidth=9,s.lineJoin="round",s.stroke();else if(i==="sparkle"){s.beginPath();for(let o=0;o<8;o++){const r=o/8*Math.PI*2,h=o%2===0?54:15;o===0?s.moveTo(64+Math.cos(r)*h,64+Math.sin(r)*h):s.lineTo(64+Math.cos(r)*h,64+Math.sin(r)*h)}s.closePath(),s.fillStyle="#fff5b8",s.fill(),s.strokeStyle="#332e22",s.lineWidth=6,s.lineJoin="round",s.stroke()}else if(i==="sneeze")s.beginPath(),s.arc(64,64,38,0,Math.PI*2),s.fillStyle="#e7f5ff",s.fill(),s.strokeStyle="#fbfaf3",s.lineWidth=10,s.stroke();else if(i==="sweat")s.beginPath(),s.moveTo(64,14),s.bezierCurveTo(92,54,102,76,94,96),s.bezierCurveTo(86,114,42,114,34,96),s.bezierCurveTo(26,76,36,54,64,14),s.closePath(),s.fillStyle="#58c8ff",s.fill(),s.strokeStyle="#182433",s.lineWidth=10,s.lineJoin="round",s.stroke(),s.beginPath(),s.ellipse(52,74,8,16,-.22,0,Math.PI*2),s.fillStyle="rgba(255,255,255,0.85)",s.fill();else if(i==="dizzyStar"){s.beginPath();for(let o=0;o<10;o++){const r=o/10*Math.PI*2-Math.PI/2,h=o%2===0?52:23,d=64+Math.cos(r)*h,x=64+Math.sin(r)*h;o===0?s.moveTo(d,x):s.lineTo(d,x)}s.closePath(),s.fillStyle="#ffe14d",s.fill(),s.strokeStyle="#251d14",s.lineWidth=10,s.lineJoin="round",s.stroke(),s.beginPath(),s.arc(54,52,9,0,Math.PI*2),s.fillStyle="rgba(255, 255, 255, 0.78)",s.fill()}else if(i==="clash")s.beginPath(),s.moveTo(74,10),s.lineTo(36,62),s.lineTo(62,62),s.lineTo(48,118),s.lineTo(94,56),s.lineTo(68,56),s.closePath(),s.fillStyle="#ffd63b",s.fill(),s.strokeStyle="#201812",s.lineWidth=10,s.lineJoin="round",s.stroke();else if(i==="think"){const o=[[28,98,10,5.5],[54,72,16,6.5],[88,39,25,7.5]];for(const[r,h,d,x]of o){const _=s.createRadialGradient(r-d*.3,h-d*.32,d*.12,r,h,d);_.addColorStop(0,"#ffffff"),_.addColorStop(.55,"#f6f2ff"),_.addColorStop(1,"#dcd3fc"),s.beginPath(),s.arc(r,h,d,0,Math.PI*2),s.fillStyle=_,s.fill(),s.lineWidth=x,s.strokeStyle="#242038",s.stroke(),s.beginPath(),s.arc(r-d*.3,h-d*.3,Math.max(2.2,d*.22),0,Math.PI*2),s.fillStyle="rgba(255, 255, 255, 0.92)",s.fill()}}else s.beginPath(),s.arc(64,64,44,0,Math.PI*2),s.fillStyle="#f4f1e6",s.fill(),s.strokeStyle="#b9b4a4",s.lineWidth=8,s.stroke();const a=new bi(n);return a.colorSpace=fi,si.set(t,{tex:a,aspect:1}),a}function wp(){const i="shadow:cat",t=si.get(i);if(t)return t.tex;const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),s=n.createRadialGradient(128,128,28,128,128,122);s.addColorStop(0,"rgba(0, 0, 0, 0.50)"),s.addColorStop(.55,"rgba(0, 0, 0, 0.22)"),s.addColorStop(1,"rgba(0, 0, 0, 0)"),n.fillStyle=s,n.fillRect(0,0,256,256);const a=new bi(e);return a.colorSpace=fi,si.set(i,{tex:a,aspect:1}),a}function Tp(){const i="blush:soft",t=si.get(i);if(t)return t.tex;const e=document.createElement("canvas");e.width=64,e.height=64;const n=e.getContext("2d"),s=n.createRadialGradient(32,32,4,32,32,30);s.addColorStop(0,"rgba(255, 255, 255, 1)"),s.addColorStop(.55,"rgba(255, 255, 255, 0.52)"),s.addColorStop(1,"rgba(255, 255, 255, 0)"),n.fillStyle=s,n.fillRect(0,0,64,64);const a=new bi(e);return a.colorSpace=fi,si.set(i,{tex:a,aspect:1}),a}function Ep(i){return new ni({extensions:{derivatives:!0},uniforms:{uSide:{value:i},uScale:{value:new xt(.156/ds,.136/us)},uTilt:{value:i*-.09},uEyeTop:{value:new Ue("#d7f346")},uEyeBottom:{value:new Ue("#bde62c")},uPupilCol:{value:new Ue("#0c0d0f")},uLashCol:{value:new Ue("#0b0c10")},uPupilCenter:{value:new xt(0,0)},uPupilRad:{value:new xt(.43,.67)},uPupilShape:{value:0},uCross:{value:0},uRestCross:{value:0},uRestSquint:{value:0},uLowerSquint:{value:0},uEyelinerAmt:{value:0},uCurious:{value:0},uDizzy:{value:0},uDizzyPhase:{value:0},uShineAmt:{value:0},uCatchlightStyle:{value:2},uIs3D:{value:1},uLimbalAmt:{value:.28},uEyeliner:{value:0}},transparent:!0,depthTest:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:rn,vertexShader:`
      varying vec2 vEye;
      void main() {
        vEye = uv * 2.0 - 1.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      #if __VERSION__ >= 300 || defined(GL_OES_standard_derivatives)
        #define EYE_FWIDTH(x) fwidth(x)
      #else
        #define EYE_FWIDTH(x) 0.026
      #endif
      uniform float uSide;
      uniform vec2 uScale;
      uniform float uTilt;
      uniform vec3 uEyeTop;
      uniform vec3 uEyeBottom;
      uniform vec3 uPupilCol;
      uniform vec3 uLashCol;
      uniform vec2 uPupilCenter;
      uniform vec2 uPupilRad;
      uniform float uPupilShape;
      uniform float uCross;
      uniform float uRestCross;
      uniform float uRestSquint;
      uniform float uLowerSquint;
      uniform float uEyelinerAmt;
      uniform float uCurious;
      uniform float uDizzy;
      uniform float uDizzyPhase;
      uniform float uShineAmt;
      uniform float uCatchlightStyle;
      uniform float uIs3D;
      uniform float uLimbalAmt;
      uniform float uEyeliner;
      varying vec2 vEye;

      void main() {
        // Apply KuroCat's subtle cheeky outward eye tilt
        float ct = cos(uTilt);
        float st = sin(uTilt);
        vec2 rotEye = vec2(vEye.x * ct - vEye.y * st, vEye.x * st + vEye.y * ct);
        vec2 p = rotEye / max(uScale, vec2(0.05));
        float ox = p.x * uSide;

        float r = length(p);
        float aa = max(EYE_FWIDTH(r), 0.016);
        float outerMask = 1.0 - smoothstep(1.0 - aa, 1.0 + aa, r);

        // Zero-seam upper eyelid (grumpy angled brow + Tibetan-fox squint + Ragdoll/Yuumi sculpted upper eyeliner)
        float lidAlpha = 1.0;
        float lashMask = 0.0;
        float lidShadow = 0.0;
        float eyelinerTailMask = 0.0;
        float effCross = max(uCross, uRestCross);

        if (uEyeliner > 0.5 && uDizzy < 0.5 && effCross <= 0.01 && uRestSquint <= 0.01) {
          float oxC = clamp(ox, -1.04, 1.04);
          float upperArch = 0.78 + 0.18 * oxC - 0.68 * oxC * oxC;

          float belowUpper = 1.0 - smoothstep(upperArch - aa, upperArch + aa, p.y);
          outerMask *= belowUpper;

          float wt = clamp((ox - 0.92) / 0.38, 0.0, 1.0);
          float curveY;
          float slope;
          if (ox <= 0.92) {
            curveY = 0.78 + 0.18 * ox - 0.68 * ox * ox;
            slope = 0.18 - 1.36 * ox;
          } else {
            float wt2 = wt * wt;
            float wt3 = wt2 * wt;
            curveY = (2.0 * wt3 - 3.0 * wt2 + 1.0) * 0.3701
                   + (wt3 - 2.0 * wt2 + wt) * (-0.4071)
                   + (-2.0 * wt3 + 3.0 * wt2) * 0.25
                   + (wt3 - wt2) * 0.05;
            float dyDwt = (6.0 * wt2 - 6.0 * wt) * 0.3701
                        + (3.0 * wt2 - 4.0 * wt + 1.0) * (-0.4071)
                        + (-6.0 * wt2 + 6.0 * wt) * 0.25
                        + (3.0 * wt2 - 2.0 * wt) * 0.05;
            slope = dyDwt / 0.38;
          }

          float centerY = curveY + 0.025 * (1.0 - 0.65 * wt);
          float perpDist = abs(p.y - centerY) / sqrt(1.0 + slope * slope);
          float halfW = ox <= 0.92
            ? mix(0.024, 0.072, smoothstep(-1.00, 0.45, ox))
            : mix(0.072, 0.010, pow(wt, 0.85));
          float inLineX = smoothstep(-1.01, -0.95, ox) * (1.0 - smoothstep(1.25, 1.31, ox));
          eyelinerTailMask = (1.0 - smoothstep(halfW - aa, halfW + aa, perpDist)) * inLineX;
          lashMask = max(lashMask, eyelinerTailMask);

          lidShadow = max(lidShadow, smoothstep(-0.24, 0.0, p.y - upperArch) * 0.22 * outerMask);
        }

        if (max(outerMask, eyelinerTailMask) < 0.004 || lidAlpha < 0.004) discard;

        if (effCross > 0.01 || uRestSquint > 0.01) {
          float crossY = effCross > 0.01 ? (mix(1.18, 0.22, effCross) + uSide * p.x * 0.34 * effCross) : 2.0;
          float restY = uRestSquint > 0.01 ? mix(1.06, -0.08, uRestSquint) : 2.0;
          float lidY = min(crossY, restY);
          float lidAmt = max(effCross, uRestSquint);
          float lashH = 0.105 * smoothstep(0.05, 0.32, lidAmt);
          float lidDist = p.y - lidY;
          if (lidDist > lashH + aa) discard;
          lidAlpha *= (1.0 - smoothstep(lashH - aa, lashH + aa, lidDist));
          lashMask = max(lashMask, smoothstep(-aa, aa, lidDist));
          lidShadow = max(lidShadow, smoothstep(-0.24, 0.0, lidDist) * 0.22 * lidAmt);
        }
        // Suspicious lower-eyelid squint rise ("眯缝眼打量人" — signature Round-Headed Maodie deadpan glare!)
        if (uLowerSquint > 0.01) {
          float lowY = mix(-1.04, -0.34, uLowerSquint) - 0.05 * p.x * p.x;
          float lowLashH = 0.072 * smoothstep(0.05, 0.30, uLowerSquint);
          float lowDist = lowY - p.y;
          if (lowDist > lowLashH + aa) discard;
          lidAlpha *= (1.0 - smoothstep(lowLashH - aa, lowLashH + aa, lowDist));
          lashMask = max(lashMask, smoothstep(-aa, aa, lowDist) * 0.88);
        }

        // Luminous glass-cabochon iris gradient
        float ty = clamp(0.5 - p.y * 0.5, 0.0, 1.0);
        vec3 col = mix(uEyeTop, uEyeBottom, ty);
        if (uIs3D > 0.5) {
          col *= mix(1.0, 0.88, smoothstep(0.26, 0.94, p.y));
          float crescent = smoothstep(0.08, 0.85, -p.y) * (1.0 - smoothstep(0.68, 0.94, r));
          col = mix(col, min(col * 1.18 + vec3(0.04), vec3(1.0)), crescent * 0.36);
        }
        float limbal = smoothstep(0.84, 0.98, r);
        col = mix(col, col * 0.50 + vec3(0.01), limbal * uLimbalAmt);
        // Signature British Shorthair Silver-Shaded full charcoal-black eyeliner ring ("自带全包眼线")
        if (uEyelinerAmt > 0.01) {
          float linerStart = mix(0.86, 0.81, smoothstep(-0.35, 0.65, p.y));
          float linerRing = smoothstep(linerStart, 0.95, r);
          col = mix(col, uLashCol, linerRing * uEyelinerAmt * 0.96);
        }

        // Crisp analytical pupil strictly clipped inside iris boundary (oval / round / sharp cat slit / dot / star)
        vec2 pd = (p - uPupilCenter) / max(uPupilRad, vec2(0.05));
        float pr;
        if (uPupilShape > 1.5 && uPupilShape < 2.5) {
          // Sharp vertical feline slit
          float pinch = max(0.24, 1.0 - 0.66 * clamp(pd.y * pd.y, 0.0, 1.0));
          pr = length(vec2(pd.x / pinch, pd.y));
        } else {
          pr = length(pd);
        }
        float paa = max(EYE_FWIDTH(pr), 0.032);
        float pupilClipLo = (uPupilShape > 0.5 && uPupilShape < 1.5) ? 0.93 : 0.90;
        float pupilClipHi = (uPupilShape > 0.5 && uPupilShape < 1.5) ? 0.98 : 0.96;
        float pupilMask = (1.0 - smoothstep(1.0 - paa, 1.0 + paa, pr)) * (1.0 - smoothstep(pupilClipLo, pupilClipHi, r));
        col = mix(col, uPupilCol, pupilMask);

        col *= (1.0 - lidShadow);

        // Specular catchlights:
        // uCatchlightStyle: 0 = none, 1 = single crisp dot, 2 = classic double dot, 3 = 4-point star sparkle
        if (uShineAmt > 0.02) {
          float sAmt = clamp(uShineAmt, 0.0, 1.35);
          bool isStar = uCatchlightStyle > 2.5;
          bool singleDot = uCatchlightStyle > 0.5 && uCatchlightStyle < 1.5;
          float hi = 0.0;
          if (isStar) {
            float starScale = min(sAmt, 1.15);
            vec2 starSpan = clamp(uPupilRad * 0.72, vec2(0.32, 0.36), vec2(0.46, 0.52)) * starScale;
            vec2 sp = max(abs(p - uPupilCenter) / starSpan, vec2(1e-4));
            float starR = pow(pow(sp.x, 0.52) + pow(sp.y, 0.52), 1.92);
            float hStar = 1.0 - smoothstep(0.68, 0.84, starR);

            vec2 d1 = p - (uPupilCenter * 0.82 + vec2(-0.36, 0.38));
            float r1 = 0.105 * sAmt;
            float h1 = 1.0 - smoothstep(r1 - 0.022, r1 + 0.016, length(d1));

            vec2 d2 = p - (uPupilCenter * 0.78 + vec2(0.32, -0.34));
            float r2 = 0.068 * sAmt;
            float h2 = 1.0 - smoothstep(r2 - 0.018, r2 + 0.014, length(d2));

            hi = max(hStar, max(h1, h2));
          } else {
            vec2 d1 = p - (uPupilCenter * 0.42 + (singleDot ? vec2(-0.23, 0.28) : vec2(-0.28, 0.32)));
            float r1 = (singleDot ? 0.175 : 0.205) * sAmt;
            float h1 = 1.0 - smoothstep(r1 - 0.024, r1 + 0.018, length(d1));

            float h2 = 0.0;
            float h3 = 0.0;
            if (!singleDot) {
              vec2 d2 = p - (uPupilCenter * 0.34 + vec2(0.29, -0.30));
              float r2 = 0.10 * sAmt;
              h2 = 1.0 - smoothstep(r2 - 0.022, r2 + 0.018, length(d2));

              if (uCurious > 0.15) {
                vec2 d3 = p - (uPupilCenter * 0.30 + vec2(-0.36, -0.17));
                float r3 = 0.085 * uCurious;
                h3 = 1.0 - smoothstep(r3 - 0.020, r3 + 0.016, length(d3));
              }
            }
            hi = max(h1, max(h2, h3));
          }
          hi = clamp(hi, 0.0, 1.0) * (1.0 - smoothstep(0.90, 0.97, r));
          col = mix(col, vec3(1.0), hi * min(1.0, uShineAmt * 1.15));
        }

        // Hypnotic spinning Archimedean spiral eyes (蚊香眼 🌀) when shaken dizzy!
        if (uDizzy > 0.01) {
          float turns = 2.25;
          float ang = atan(p.y, p.x);
          float spiralCoord = r * turns + (uSide * ang - uDizzyPhase) / 6.2831853;
          float dArm = abs(fract(spiralCoord + 0.5) - 0.5);
          float fw = max(EYE_FWIDTH(r) * turns, 0.045);
          float armW = mix(0.24, 0.19, r);
          float armMask = 1.0 - smoothstep(armW - fw, armW + fw, dArm);
          float centerDot = 1.0 - smoothstep(0.06, 0.12, r);
          float spiralMask = max(armMask, centerDot) * (1.0 - smoothstep(0.84, 0.94, r));
          vec3 dizzyBg = min(mix(uEyeTop, uEyeBottom, ty) * 1.08 + vec3(0.03), vec3(1.0));
          dizzyBg = mix(dizzyBg, dizzyBg * 0.50 + vec3(0.01), limbal * uLimbalAmt);
          vec3 dizzyCol = mix(dizzyBg, uPupilCol, spiralMask);
          vec2 glintPos = vec2(cos(uDizzyPhase * 0.45 * uSide), sin(uDizzyPhase * 0.45 * uSide)) * 0.34;
          float glint = (1.0 - smoothstep(0.11, 0.17, length(p - glintPos))) * (1.0 - smoothstep(0.84, 0.94, r));
          dizzyCol = mix(dizzyCol, vec3(1.0), glint * 0.52);
          col = mix(col, dizzyCol, uDizzy);
        }

        col = mix(col, uLashCol, clamp(max(lashMask, eyelinerTailMask), 0.0, 1.0));

        float alpha = max(outerMask * lidAlpha, eyelinerTailMask * lidAlpha);
        if (alpha < 0.008) discard;
        gl_FragColor = vec4(col, alpha);
        #include <colorspace_fragment>
      }
    `})}function yi(i,t=.22,e=.24,n="#8ea2c4"){return new ni({uniforms:{uBase:{value:new Ue(i)},uRim:{value:new Ue(n)},uSpec:{value:t},uRimAmt:{value:e},uIs3D:{value:1}},vertexShader:`
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      void main() {
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vNormalV = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform vec3 uBase;
      uniform vec3 uRim;
      uniform float uSpec;
      uniform float uRimAmt;
      uniform float uIs3D;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      void main() {
        vec3 col = uBase;
        if (uIs3D > 0.5) {
          vec3 N = normalize(vNormalV);
          vec3 V = normalize(vViewPos);
          vec3 L = normalize(vec3(-0.35, 0.72, 0.60));
          float ndl = dot(N, L);
          float wrap = clamp(ndl * 0.52 + 0.58, 0.22, 1.15);
          col = uBase * mix(0.62, 1.18, wrap);
          vec3 H = normalize(L + V);
          float spec = pow(max(dot(N, H), 0.0), 26.0) * uSpec;
          float fres = pow(1.0 - max(dot(N, V), 0.0), 2.4) * uRimAmt;
          col += vec3(spec) + uRim * fres;
        }
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `})}function Os(i,t=.2,e=.16,n="#ffffff",s=30){return new ni({uniforms:{uMap:{value:i},uRim:{value:new Ue(n)},uSpec:{value:t},uSpecPow:{value:s},uRimAmt:{value:e},uIs3D:{value:1}},vertexShader:`
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vNormalV = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      uniform vec3 uRim;
      uniform float uSpec;
      uniform float uSpecPow;
      uniform float uRimAmt;
      uniform float uIs3D;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying vec2 vUv;
      void main() {
        vec3 baseCol = texture2D(uMap, vUv).rgb;
        vec3 col = baseCol;
        if (uIs3D > 0.5) {
          vec3 N = normalize(vNormalV);
          vec3 V = normalize(vViewPos);
          vec3 L = normalize(vec3(-0.32, 0.74, 0.58));
          float ndl = dot(N, L);
          float wrap = clamp(ndl * 0.44 + 0.64, 0.34, 1.12);
          col = baseCol * mix(0.70, 1.12, wrap);
          vec3 H = normalize(L + V);
          float spec = pow(max(dot(N, H), 0.0), uSpecPow) * uSpec;
          float fres = pow(1.0 - max(dot(N, V), 0.0), 2.6) * uRimAmt;
          col += vec3(spec) + uRim * fres;
        }
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `})}function yp(i){const t=gs[i],e=512,n=512,s=document.createElement("canvas");s.width=e,s.height=n;const a=s.getContext("2d");a.fillStyle=t.pouchBase,a.fillRect(0,0,e,n);const o=a.createLinearGradient(0,0,0,268);o.addColorStop(0,t.tubeDark),o.addColorStop(.28,t.tubePrimary),o.addColorStop(.88,t.tubePrimary),o.addColorStop(1,t.tubeLight),a.fillStyle=o,a.fillRect(0,0,e,262),a.save(),a.beginPath(),a.rect(0,0,e,262),a.clip(),a.fillStyle="rgba(255, 255, 255, 0.08)";for(let f=-n;f<e+n;f+=34)a.beginPath(),a.moveTo(f,0),a.lineTo(f+14,0),a.lineTo(f-100,262),a.lineTo(f-114,262),a.closePath(),a.fill();a.restore();const r=a.createLinearGradient(0,444,0,512);r.addColorStop(0,t.pouchBase),r.addColorStop(.36,t.tubeLight),r.addColorStop(1,t.tubePrimary),a.fillStyle=r,a.fillRect(0,444,e,68),a.fillStyle=t.stripeColor,a.fillRect(0,258,e,11),a.fillStyle="rgba(255, 252, 240, 0.85)",a.fillRect(0,269,e,3),a.fillStyle=t.stripeColor,a.fillRect(0,441,e,7);const h=a.createLinearGradient(0,0,e,0);h.addColorStop(0,"rgba(255,255,255,0)"),h.addColorStop(.35,"rgba(255,255,255,0.20)"),h.addColorStop(.46,"rgba(255,255,255,0.03)"),h.addColorStop(.64,"rgba(0,0,0,0.07)"),h.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=h,a.fillRect(0,0,e,n);const d=(f,l,S,b,c)=>{a.beginPath(),a.moveTo(f+c,l),a.arcTo(f+S,l,f+S,l+b,c),a.arcTo(f+S,l+b,f,l+b,c),a.arcTo(f,l+b,f,l,c),a.arcTo(f,l,f+S,l,c),a.closePath()};(f=>{if(a.save(),a.translate(f,356),a.rotate(-Math.PI*.5),a.fillStyle=t.tubePrimary,d(-68,-28,136,40,20),a.fill(),a.strokeStyle=t.stripeColor,a.lineWidth=3,a.stroke(),a.fillStyle="#fffdf8",a.font='900 24px "PingFang SC", "Microsoft YaHei", system-ui, sans-serif',a.textAlign="center",a.textBaseline="middle",a.fillText(t.shortName,0,-7),a.fillStyle=t.tubeDark,a.font='800 13px "Segoe UI", system-ui, sans-serif',a.fillText(`★ ${t.labelEn} ★`,0,27),a.restore(),a.save(),a.translate(f,132),a.rotate(-Math.PI*.5),a.fillStyle="rgba(255, 250, 240, 0.96)",a.beginPath(),a.ellipse(0,0,74,52,0,0,Math.PI*2),a.fill(),a.strokeStyle=t.stripeColor,a.lineWidth=4.5,a.stroke(),i==="chicken"){a.fillStyle="#f8f3e6",a.strokeStyle="#92400e",a.lineWidth=3.5,a.beginPath(),d(8,-9,36,18,7),a.fill(),a.stroke();for(const S of[-8,8])a.beginPath(),a.arc(44,S,9.5,0,Math.PI*2),a.fill(),a.stroke();const l=a.createRadialGradient(-22,-10,6,-14,0,42);l.addColorStop(0,"#fbbf24"),l.addColorStop(.55,"#d97706"),l.addColorStop(1,"#9a3412"),a.fillStyle=l,a.beginPath(),a.moveTo(16,-9),a.bezierCurveTo(6,-34,-46,-36,-50,-2),a.bezierCurveTo(-52,34,4,34,16,9),a.closePath(),a.fill(),a.stroke(),a.fillStyle="rgba(255, 248, 220, 0.72)",a.beginPath(),a.ellipse(-22,-13,14,5.5,-.25,0,Math.PI*2),a.fill(),a.beginPath(),a.arc(-4,-14,3.8,0,Math.PI*2),a.fill()}else if(i==="lobster"){const l="#e11d48",S="#881337",b="#fb7185";a.strokeStyle=S,a.lineWidth=3,a.strokeStyle="#ea580c",a.lineWidth=2.6;for(const c of[-1,1])a.beginPath(),a.moveTo(-26,c*6),a.quadraticCurveTo(-48,c*22,-62,c*14),a.stroke();a.strokeStyle=S,a.lineWidth=2.8;for(const c of[-1,1])a.fillStyle=l,a.beginPath(),a.ellipse(-34,c*24,18,11,c*.35,0,Math.PI*2),a.fill(),a.stroke(),a.fillStyle="#fff5ec",a.beginPath(),a.moveTo(-50,c*25),a.lineTo(-39,c*21),a.lineTo(-42,c*29),a.closePath(),a.fill();a.fillStyle="#f97316";for(const c of[-13,0,13])a.beginPath(),a.ellipse(47,c,13,7,c*.03,0,Math.PI*2),a.fill(),a.stroke();a.fillStyle=l,a.beginPath(),a.ellipse(-6,0,26,17,0,0,Math.PI*2),a.fill(),a.stroke();for(let c=0;c<3;c++)a.fillStyle=c%2===0?"#ef4444":l,a.beginPath(),a.ellipse(16+c*10,0,9.5,13-c*2.1,0,0,Math.PI*2),a.fill(),a.stroke();a.fillStyle=b,a.beginPath(),a.ellipse(-10,-7,12,4,-.15,0,Math.PI*2),a.fill(),a.fillStyle="#0f172a";for(const c of[-1,1])a.beginPath(),a.arc(-28,c*6,3.2,0,Math.PI*2),a.fill()}else{const l=i==="salmon",S=l?"#4a7c9b":t.tubeDark,b=l?"#fb7185":t.tubePrimary,c=l?"#fed7aa":t.tubeLight;a.fillStyle=l?"#f97316":t.tubePrimary,a.strokeStyle="#1e293b",a.lineWidth=3,a.beginPath(),a.moveTo(26,0),a.lineTo(54,-22),a.quadraticCurveTo(44,0,54,22),a.closePath(),a.fill(),a.stroke(),a.fillStyle=l?"#fb923c":t.tubeLight,a.beginPath(),a.moveTo(-12,-18),a.quadraticCurveTo(4,-36,18,-16),a.closePath(),a.fill(),a.stroke();const u=a.createLinearGradient(0,-24,0,24);u.addColorStop(0,S),u.addColorStop(.45,b),u.addColorStop(1,c),a.fillStyle=u,a.beginPath(),a.ellipse(-8,0,42,22,0,0,Math.PI*2),a.fill(),a.stroke(),a.strokeStyle="rgba(255, 250, 242, 0.85)",a.lineWidth=3.2;for(const M of[-18,-6,6,17])a.beginPath(),a.moveTo(M-3,-15),a.quadraticCurveTo(M+5,0,M-2,15),a.stroke();a.fillStyle="#ffffff",a.beginPath(),a.arc(-32,-5,6.2,0,Math.PI*2),a.fill(),a.fillStyle="#0f172a",a.beginPath(),a.arc(-33.5,-5,3.4,0,Math.PI*2),a.fill(),a.fillStyle="#ffffff",a.beginPath(),a.arc(-34.8,-6.5,1.3,0,Math.PI*2),a.fill()}a.restore()})(e*.5);for(const f of[e*.25,e*.75])a.fillStyle="rgba(232, 227, 218, 0.72)",a.fillRect(f-10,0,20,n),a.fillStyle="rgba(130, 122, 114, 0.22)",a.fillRect(f-11,0,2,n),a.fillRect(f+9,0,2,n);const _=new bi(s);return _.colorSpace=fi,_.anisotropy=4,_.needsUpdate=!0,_}function Pp(i){const t=gs[i],e=128,n=document.createElement("canvas");n.width=e,n.height=e;const s=n.getContext("2d");s.fillStyle=t.pureeColor,s.fillRect(0,0,e,e);let a=i.charCodeAt(0)*137+19;const o=()=>(a=a*16807%2147483647,(a-1)/2147483646);for(let h=0;h<64;h++)s.fillStyle=h%3===0?t.pureeHighlight:t.pureeSpeck,s.globalAlpha=.14+o()*.16,s.beginPath(),s.ellipse(o()*e,o()*e,2+o()*5,1.5+o()*3,o()*Math.PI,0,Math.PI*2),s.fill();s.globalAlpha=1;const r=new bi(n);return r.colorSpace=fi,r.needsUpdate=!0,r}function Rp(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#cfd5dd",e.fillRect(0,0,128,128);for(let s=0;s<128;s+=6)e.fillStyle="rgba(255,255,255,0.42)",e.fillRect(0,s,128,2),e.fillStyle="rgba(72,82,96,0.22)",e.fillRect(0,s+3,128,2);const n=new bi(t);return n.colorSpace=fi,n.wrapS=Hs,n.wrapT=Hs,n.needsUpdate=!0,n}function Cp(i){const t=Number.parseInt(String(Gs),10),e=Number.isFinite(t)&&t<=162,n=[{api:"webgl2",contextName:"webgl2",antialias:!0,attrs:{alpha:!0,antialias:!0,depth:!0,stencil:!1,premultipliedAlpha:!0,powerPreference:"low-power",failIfMajorPerformanceCaveat:!1}},{api:"webgl2",contextName:"webgl2",antialias:!1,attrs:{alpha:!0,antialias:!1,depth:!0,stencil:!1,premultipliedAlpha:!0,failIfMajorPerformanceCaveat:!1}},{api:"webgl2",contextName:"webgl2",antialias:!1,attrs:{alpha:!0,antialias:!1}}];if(e)for(const a of["webgl","experimental-webgl"])n.push({api:"webgl1",contextName:a,antialias:!0,attrs:{alpha:!0,antialias:!0,depth:!0,stencil:!1,premultipliedAlpha:!0,failIfMajorPerformanceCaveat:!1}},{api:"webgl1",contextName:a,antialias:!1,attrs:{alpha:!0,antialias:!1,depth:!0,stencil:!1,premultipliedAlpha:!0,failIfMajorPerformanceCaveat:!1}},{api:"webgl1",contextName:a,antialias:!1,attrs:{alpha:!0,antialias:!1}});const s=[];for(const a of n){let o=null;try{o=i.getContext(a.contextName,a.attrs)}catch(r){s.push(`${a.contextName}(aa=${a.antialias}): ${String(r)}`);continue}if(!o||o.isContextLost()){s.push(`${a.contextName}(aa=${a.antialias}): null`);continue}try{const r=new tp({canvas:i,context:o,antialias:a.antialias,alpha:!0,depth:!0,stencil:!1,premultipliedAlpha:!0,powerPreference:"low-power"});let h="unknown",d="unknown";try{h=String(o.getParameter(o.VERSION)||"unknown"),d=String(o.getParameter(o.RENDERER)||"unknown")}catch{}return console.info(`[KuroCat-3D] initialized: api=${a.api} aa=${a.antialias} rev=${Gs} version=${h} renderer=${d}`),r}catch(r){s.push(`${a.contextName}(aa=${a.antialias}) renderer: ${String(r)}`)}}throw new Error(`WebGL unavailable (${s.slice(0,6).join("; ")})`)}class Lp{showKeyBubbles=!0;privacyMode=!1;canvas;renderer;scene=new ic;camera;desk;furSystem=new dp;catRoot=new it;homePos=new U(.02,0,-.02);capGeoStart=Fo(0);capGeoEnd=Fo(1);bodyGeo;earGeo;disposed=!1;bodyMesh;outlineSamplePts;currentContour=xa(null);lastContourKey="";tailFluffy=!1;tailHidden=!1;tailStyle="classic";eyeEyeliner=!1;cheekTuftsGeo;cheekTuftsMesh;neckRuffGeo;neckRuffMesh;earMountX=.295;earMountY=.255;earMountZ=-.015;earBaseTilt=.06;earBaseScale=1;eyePatchRx=ds;eyePatchRy=us;noseBaseY=-.042;mouthEnabled=!0;whiskerMesh;eyebrowMesh;noseMesh;mouthTube;blepMesh;eyebrowMat=new ot({color:"#4a3d35",depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});blepMat=new ot({color:"#f489a0",depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});yawnGroup=new it;yowlGroup=new it;yowlFangsGroup=new it;noseRimMesh;earsHidden=!1;lickTongueMesh;catShadow;hindPaws=[];tailHitMeshes=[];headMount=new it;headsetGroup=new it;headsetShaderMats=[];headsetLedMat=new ot({color:"#d4f53d"});headsetMicLedMat=new ot({color:"#52f7d4"});sHeadset=new ut(0,5.4,.7);headsetOn=!1;collarGroup=new it;collarMat;bellGroup=new it;collarY=1.32;collarR;nameTag3d;plushFurConfig=null;bodyPlushShells=[];earPlushShells=[];redRibbonGroup=null;redRibbonMat=null;redRibbonTailPivot=null;redRibbonVisible=!1;ribbonSwayPhase=0;ears=[];eyes=[];faceGroup=new it;pawMat;toeMat=new ot({color:"#343640",depthTest:!0});lidArcMat=new ot({color:"#d4f044",depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});squintMat=new ot({color:"#d4f044",depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});whiskerMat=new ot({color:"#d4d8e0",transparent:!0,opacity:.62,depthTest:!0,depthWrite:!1});noseMat=new ot({color:"#ee8e9e",depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});noseRimMat=new ot({color:"#252932",depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});mouthMat=new ot({color:"#5c524c",depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});blushMat=new ot({color:"#f4889e",map:Tp(),transparent:!0,opacity:0,depthTest:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});tuckLineMat=new ot({color:"#aeb4c0",transparent:!0,opacity:.36,depthTest:!0,depthWrite:!1});arms=[];tailLimb;tailCurve;tailRestPts=[new U(.56,.24,-.14),new U(.84,.16,-.18),new U(1.1,.24,-.2),new U(1.26,.42,-.18),new U(1.36,.56,-.16),new U(1.48,.62,-.14)];tailPlumeRestPts=[new U(.5,.17,-.14),new U(.76,.14,-.15),new U(1.01,.19,-.13),new U(1.2,.32,-.1),new U(1.31,.5,-.07),new U(1.33,.67,-.05)];tailSleepPts=[new U(.56,.12,-.14),new U(.96,.1,.02),new U(1.14,.1,.3),new U(1.04,.1,.58),new U(.82,.1,.72),new U(.56,.1,.76)];tailThumpPts=[new U(.56,.24,-.14),new U(.84,.12,-.12),new U(1.08,.06,-.02),new U(1.26,.05,.1),new U(1.42,.05,.18),new U(1.56,.06,.22)];tailStretchPts=[new U(.54,.28,-.16),new U(.76,.56,-.24),new U(.92,.92,-.28),new U(.98,1.24,-.26),new U(.9,1.46,-.2),new U(.76,1.54,-.14)];tailScruffPts=[new U(.5,.14,-.16),new U(.68,-.06,-.18),new U(.78,-.26,-.16),new U(.82,-.44,-.12),new U(.76,-.56,-.06),new U(.66,-.62,0)];tailRecoilPts=[new U(.52,.16,-.12),new U(.68,.12,.04),new U(.72,.1,.22),new U(.62,.1,.36),new U(.46,.1,.42),new U(.32,.1,.42)];angerSprite;dizzyStars=[];popups=[];fxList=[];petMeshes=[];raycaster=new nc;sShift=new ut(0,1.85,.72);sHunch=new ut(0,1.75,.78);sMouseLean=new ut(0,2.4,.78);sSquash=new ut(0,2.3,.54);sYaw=new ut(0,2.8,.72);sPitch=new ut(-.04,2.6,.7);sRoll=new ut(0,2.4,.62);sGazeX=new ut(0,9.2,.94);sGazeY=new ut(0,9.2,.94);sEars=new ut(0,5.2,.36);sCross=new ut(0,1.8,.88);sCurious=new ut(0,3.6,.74);sDeskHop=new ut(0,9.2,.34);sScruff=new ut(0,5,.72);sScruffSwing=new ut(0,2.9,.24);sTailRecoil=new ut(0,7.6,.42);sPeek=new ut(0,4.4,.72);sPeekHover=new ut(0,5.8,.74);orbitAzimuthTarget=0;orbitElevTarget=24.5;sOrbitAz=new ut(0,4.2,.86);sOrbitEl=new ut(24.5,4.2,.86);camAnchor=new U(.06,.82,.36);currentSkin=null;privacyTypingAt=-1/0;currentPalette=null;renderStyle="3d";collarId="none";chromaKeyBg=null;embedded=!1;renderScale=1;tailKeyMode="smart";tailKeyIdSet=new Set(Cr);bend={x:0,z:0,squash:0,bellySwell:0};headRot={pitch:-.04,yaw:0,roll:0};paws;tailTap={keyId:null,t0:-100,dur:.17,from:0,down:!1,landAt:-100,reach:0,hover:.12,tip:new U};rafId=null;idleTimer=null;isIdlePacing=!1;running=!1;displaySleeping=!1;deepSleepSinceMs=0;deepSleepFrozen=!1;lastFrameMs=0;nextActiveFrameMs=0;directRafMs=null;refreshMs=1e3/60;gameActive=!1;lastCamKey="";elapsed=0;lastInput=0;lastKey=-100;lastRealKey=-100;lastKeySynthetic=!1;lastMouse=-100;lastMouseNX=.5;lastMouseNY=.5;hasGlobalScreenCursor=!1;eyeGazeMode="screen";screenGazeAnchor=null;cursorOverCat=!1;lastCursorRelX=.49;lastCursorRelY=.37;leftMouseDown=!1;rightMouseDown=!1;cursorNdc=new xt(0,0);cursorActiveAt=-100;pointerSamples=[];lastSampleX=null;lastSampleY=null;lastSampleT=-100;petting=!1;petUntil=-100;petX=0;rub=0;petStrokePrevX=null;petStrokePrevY=null;petStrokeDirX=0;petStrokeDirY=0;petStrokeTravel=0;petStrokeCount=0;petStrokeLastT=-100;squintAmt=0;asleep=!1;sleepAmt=0;wakeAt=-100;nextBlink=2.8;nextZ=0;agentThinking=!1;thinkAmt=0;thinkPhase=0;nextThinkFx=0;privacyClose=0;strokes=[];excite=0;tailPhase=0;annoy=0;lastPoke=-100;isCross=!1;crossSince=-100;crossCooldownUntil=-100;crossHuffDir=-1;thumpPhase=0;thumpLift=0;thumpLash=0;lastSlam=-100;curiousUntil=-100;idleAct=null;nextIdleAct=4.5;dozeLidClose=0;dozeNod=0;dozeJoltFired=!1;yawnAmt=0;stretchAmt=0;groomAmt=0;groomLickAmt=0;groomEarPressL=0;groomEarPressR=0;groomSparkleFired=!1;kneadAmt=0;kneadPhase=0;hadHeartyPet=!1;petEndedAt=-100;yawnDoneThisIdle=!1;dozeDoneThisIdle=!1;isDragging=!1;scruffDemoUntil=-100;scruffAmt=0;scruffSwing=0;scruffDragVelX=0;dizzyUntil=-100;dizzyAmt=0;dizzyPhase=0;dizzyWobblePhase=0;dizzyStarPhase=0;lastDizzySfxAt=-100;scruffShakeXDir=0;scruffShakeXOpp=0;scruffShakeXTimes=[];scruffShakeYDir=0;scruffShakeYOpp=0;scruffShakeYTimes=[];scruffShakeLastAt=-100;boopStartAt=-100;boopUntil=-100;boopAmt=0;boopCrossEye=0;boopSneezeFired=!1;boopShake=0;chinUntil=-100;chinAmt=0;nextHeartAt=0;tailRecoil=0;tailGlanceUntil=-100;tailGlanceAmt=0;tailPokeTimes=[];tailLastPokeCurve=null;tailLastPokeAt=-100;tailYowlStartAt=-100;tailYowlAmt=0;tailYowlWidth=1;peekEdge="none";peekPreviewEdge="none";peekVisualEdge="left";peekAmt=0;peekHover=0;peekHoveredNow=!1;tmpV1=new U;tmpV2=new U;tmpV3=new U;tmpVec2=new xt;tmpTailAttached=new U;tmpTailLoose=new U;tmpTailScratch=new U;tmpTailPath=[new U,new U,new U,new U];tmpPawLocal=new U;tmpPawQuatBase=new xn;tmpPawQuatPriv=new xn;tmpPawEuler=new cs;tmpArmOff=new U;tmpFxPos=new U;tmpMat4=new li;tmpPeekC1=new U;tmpPeekC2=new U;tmpGpL=new U;tmpGpR=new U;tmpGpTail=new U;gpTailTipSmooth=new U;gpTailReach=0;gpTailHasPos=!1;lastGamepadInput=-100;gpLastButtons=0;gpLastLtActive=!1;gpLastRtActive=!1;gpStickX=0;gpStickY=0;gpInputLive=!1;fpsCap=0;sleepTrimSent=!1;onDeepSleep=null;onInteractionSync=null;onTreatUpdate=null;treatGroup=new it;treatPropBuilt=!1;treatBodyMesh;treatNozzleMesh;treatRolledMesh;treatPureeMesh;treatTailCharmGroup=new it;treatCharmChicken=new it;treatCharmFish=new it;treatCharmLobster=new it;treatLobsterClaws=new it;treatFishDorsal;treatFishTailMat;treatBodyMat;treatPureeMat;externalRenderHook=null;crownGroup=null;crownLoading=!1;crownVisible=!1;knittingProps3d=null;santaHat3d=null;knittingPersisted={...Lr};knittingActive=!1;knittingSessionSec=0;knittingFinishedThisIdle=!1;knittingTimeScale=1;knittingMaxSessionSec=Dr;knittingLastEmitMs=0;knitAmt=0;knitPhase=0;knitGlanceAmt=0;knitNextGlanceAt=11.5;knitGlanceUntil=-100;santaHatPopUntil=-100;knitStitchCenter=new U;knitYarnHome=new U;knitYarnCtrl=new U;onKnittingChange=null;treatPouchTexCache=new Map;treatPureeTexCache=new Map;customAdapters={};activeCustomAdapter=null;plazaCustomAdapter=null;plazaCustomSig="";plazaCustomLoadToken=0;plazaModulePromise=null;naiwaIdleDisposeTimer=null;naiwaModulePromise=null;customAdapterLoading=new Set;customFrameState={elapsed:0,dt:1/60,rootPos:new U,rootRot:new cs,rootScale:.9,leftPawWorld:new U,rightPawWorld:new U,leftPawActive:!1,rightPawActive:!1,leftPawDown:!1,rightPawDown:!1,leftPawMode:"rest",rightPawMode:"rest",tailTargetWorld:new U,tailActive:!1,tailReach:0,lookX:0,lookY:0,blinkAmt:0,happyAmt:0,crossAmt:0,curiousAmt:0,sleepAmt:0,privacyAmt:0,petEnergy:0,boopAmt:0,chinAmt:0,dizzyAmt:0,scruffAmt:0,scruffSwing:0,peekEdge:"none",peekAmt:0,typingEnergy:0,squash:0,bodyBob:0,mouseActive:!1,mouseLeftDown:!1,mouseRightDown:!1,knitAmt:0,knitPhase:0,knitGlanceAmt:0,thinkAmt:0,thinkPhase:0,renderStyle:"3d",skin:{id:"black",name:"小黑猫",furColor:"#141314",eyeColorTop:"#d4f044"}};treatActive=!1;treatFlavor="tuna";treatPhase="idle";treatAmount=1;treatFedCount=0;treatAutoDemo=!1;treatAutoStartMs=0;treatSqueezing=!1;treatHasPointer=!1;treatPointerClientX=0;treatPointerClientY=0;treatNearTime=0;treatSwatUntil=-100;treatSwatSide=1;treatAfterglowUntil=-100;treatLickAmt=0;treatHugAmt=0;treatBlissAmt=0;treatImpatientAmt=0;treatPopScale=0;treatLickPhase=0;treatPawBouncePhase=0;treatSniffPhase=0;treatLastLickCycle=0;treatNextHeartAt=0;treatLastEmitMs=0;treatPos=new U(.65,1.32,.56);treatGoalPos=new U(.65,1.32,.56);treatMouthWorld=new U(0,1.36,.25);treatDirVec=new U(.86,-.42,.24).normalize();treatGripL=new U;treatGripR=new U;treatPlane=new zo(new U(0,0,1),-.56);treatHit=new U;treatNdc=new xt;treatQuat=new xn;treatXAxis=new U(1,0,0);desktopStage;stageViewActive=!1;viewportSize=new xt;film=null;handoverCoalesceTimer=null;pendingHandoverFrom=null;pendingHandoverTarget=null;handleContextRestored=()=>{this.applyChromaKeyState(),this.wakeRendering()};constructor(t,e){this.canvas=t,this.embedded=!!(e!=null&&e.embedded),!this.embedded&&(e!=null&&e.stageHost)&&(this.desktopStage=new cp(e.stageHost,t,()=>{this.disposed||this.resize()})),this.renderer=Cp(t),this.renderer.setPixelRatio(Math.min(1.25,window.devicePixelRatio||1)),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=fi,this.renderer.localClippingEnabled=!0,this.camera=new rs(22,1.35,.1,100),this.desk=new sc(this.scene),this.desk.setGamepadHome(this.homePos.x,this.homePos.z+.98),this.pawMat=this.furSystem.createMaterial("PAW"),this.catRoot.position.copy(this.homePos),this.catRoot.scale.setScalar(.9),this.scene.add(this.catRoot),this.catShadow=new Ae(new Ci(2.15,1.75),new ot({map:wp(),transparent:!0,depthWrite:!1,opacity:.78})),this.catShadow.rotation.order="ZYX",this.catShadow.rotation.set(-Math.PI/2,0,0),this.catShadow.position.set(0,.003,.02),this.catRoot.add(this.catShadow);const n=new gi([[0,0],[.46,.006],[.6,.06],[.74,.19],[.8,.43],[.76,.67],[.68,.91],[.6,1.12],[.57,1.32],[.65,1.5],[.61,1.69],[.52,1.87],[.34,1.948],[0,Sn]].map(([l,S])=>new U(l,S,0)),!1,"centripetal");this.outlineSamplePts=n.getSpacedPoints(360);const s=n.getSpacedPoints(48).map(l=>new xt(Math.max(0,l.x),l.y));s[0].x=0,s[s.length-1].x=0,this.bodyGeo=new Ls(s,56);const a=this.bodyGeo.attributes.position;for(let l=0;l<a.count;l++)a.setZ(l,a.getZ(l)*mi);this.bodyGeo.computeVertexNormals(),this.bodyGeo.setAttribute("rest",this.bodyGeo.attributes.position.clone()),this.bodyMesh=new Ae(this.bodyGeo,this.furSystem.createMaterial("CAT_BODY")),this.bodyMesh.frustumCulled=!1,this.catRoot.add(this.bodyMesh),this.petMeshes.push(this.bodyMesh);const o=this.makePlushPawGeo();for(const l of[-1,1]){const S=new Ae(o,this.pawMat);S.scale.set(.185,.11,.165);const b=l*.56,c=.065,u=.34;S.position.set(b,c,u),S.rotation.y=l*.24,this.catRoot.add(S),this.hindPaws.push({mesh:S,baseX:b,baseY:c,baseZ:u})}this.collarR=this.radiusAtY(this.collarY);const r=.055;this.collarMat=_n(new ot({color:"#d9483b"}),r);const h=_n(new ot({color:"#edb938"}),r);ns(this.collarGroup,{segments:38,radial:8,fill:this.collarMat,capGeoStart:this.capGeoStart,capGeoEnd:this.capGeoEnd,order:2}).update((l,S)=>{const b=K(-1.35,1.35,l);S.set(Math.sin(b)*(this.collarR+.012),.012*(1-Math.cos(b)),Math.cos(b)*(this.collarR+.012)*mi)},l=>.032*(.28+.72*De(0,.22,Math.min(l,1-l))));{const S=new Ae(new Ht(.068,20,14),h),b=w=>_n(new ot({color:w,depthTest:!1}),r+.01),c=new Ae(new Ci(.068,.012),b("#1d1d1b"));c.position.set(0,-.02,Math.sqrt(.068*.068-.02*.02)+.002),c.rotation.x=-.33;const u=new Ae(new Ds(.014,12),b("#fff6d8"));u.position.set(-.02,.022,Math.sqrt(.068*.068-.02*.02-.022*.022)+.002),u.rotation.set(-.35,-.35,0);const M=new Ae(new Li(.019,.006,8,16),_n(new ot({color:"#1d1d1b"}),r));M.position.y=.068+.009;const T=new it;T.position.y=-.084,T.add(S,c,u,M),this.bellGroup.add(T),this.bellGroup.position.set(0,-.012,(this.collarR+.044)*mi)}this.collarGroup.add(this.bellGroup),this.collarGroup.visible=!1,this.catRoot.add(this.collarGroup),this.nameTag3d=new pp(this.collarR),this.catRoot.add(this.nameTag3d.collarTagRoot),this.headMount.position.set(0,ji,0),this.catRoot.add(this.headMount),this.earGeo=this.buildEarGeometry("cat");for(const l of[-1,1]){const S=new it;S.position.set(l*.295,.255,-.015),S.rotation.set(-.06,0,-l*.06),S.scale.set(1,1.04,1);const b=new Ae(this.earGeo,this.furSystem.createMaterial("EAR",l));b.scale.set(1,1,.56),S.add(b),this.headMount.add(S),this.ears.push({group:S,mesh:b,s:l,tilt:.06}),this.petMeshes.push(b)}this.cheekTuftsGeo=this.buildYuumiCheekTuftsGeometry(1.01),this.cheekTuftsMesh=new Ae(this.cheekTuftsGeo,this.furSystem.createMaterial("CAT_BODY")),this.cheekTuftsMesh.visible=!1,this.headMount.add(this.cheekTuftsMesh),this.petMeshes.push(this.cheekTuftsMesh),this.neckRuffGeo=this.buildYuumiNeckRuffGeometry(1.01,1),this.neckRuffMesh=new Ae(this.neckRuffGeo,this.furSystem.createMaterial("CAT_BODY")),this.neckRuffMesh.visible=!1,this.catRoot.add(this.neckRuffMesh),this.petMeshes.push(this.neckRuffMesh);for(const l of[-1,1]){const S=l*.232,b=.105,c=this.makeCurvedFacePatchGeo(S,b,ds,us,.024,20),u=Ep(l),M=new Ae(c,u);M.renderOrder=10;const T=new di(18,6,this.lidArcMat,14);T.update((A,z)=>{const I=S+K(-.132,.132,A),L=b-.042*Math.sin(A*Math.PI);z.set(I,L,this.surfaceZ(I,L)+.028)},A=>.012+.005*Math.sin(A*Math.PI)),T.mesh.visible=!1;const w=new di(18,6,this.squintMat,14);w.update((A,z)=>{const I=S+K(-.132,.132,A),L=b-.012*Math.sin(A*Math.PI)-l*(A-.5)*.016;z.set(I,L,this.surfaceZ(I,L)+.028)},A=>.011+.004*Math.sin(A*Math.PI)),w.mesh.visible=!1;const P=new di(18,6,this.lidArcMat,14);P.update((A,z)=>{const I=S+K(-.128,.128,A),L=b-.014+.05*Math.sin(A*Math.PI);z.set(I,L,this.surfaceZ(I,L)+.028)},A=>.012+.005*Math.sin(A*Math.PI)),P.mesh.visible=!1;const y=this.makeCurvedFacePatchGeo(S+l*.06,b-.155,.1,.056,.016,8),m=new Ae(y,this.blushMat);m.renderOrder=9,m.visible=!1,this.headMount.add(m,M,T.mesh,w.mesh,P.mesh),this.eyes.push({s:l,mesh:M,mat:u,closedArc:T.mesh,closedArcTube:T,squintSlit:w.mesh,squintSlitTube:w,happyArc:P.mesh,happyArcTube:P,blush:m})}this.whiskerMesh=new Ae(this.buildWhiskersGeometry(),this.whiskerMat),this.whiskerMesh.renderOrder=12,this.eyebrowMesh=new Ae(new en,this.eyebrowMat),this.eyebrowMesh.renderOrder=13,this.eyebrowMesh.visible=!1,this.headMount.add(this.whiskerMesh,this.eyebrowMesh);{this.noseMesh=new Ae(this.buildNoseGeometry("cat",1),this.noseMat),this.noseMesh.position.set(0,-.042,this.surfaceZ(0,-.042)+.024),this.noseMesh.renderOrder=12,this.noseRimMesh=new Ae(this.noseMesh.geometry,this.noseRimMat),this.noseRimMesh.position.set(0,.001,-.0025),this.noseRimMesh.scale.set(1.26,1.3,1),this.noseRimMesh.renderOrder=11,this.noseRimMesh.visible=!1,this.noseMesh.add(this.noseRimMesh),this.mouthTube=new di(24,4,this.mouthMat,12),this.updateMouthTube("w",1,-.042,0);const S=new ki;S.moveTo(-.024,0),S.bezierCurveTo(-.028,-.052,.028,-.052,.024,0),S.closePath(),this.blepMesh=new Ae(new Ni(S,10),this.blepMat),this.blepMesh.position.set(0,-.042-.036,this.surfaceZ(0,-.042-.046)+.022),this.blepMesh.renderOrder=11,this.blepMesh.visible=!1,this.faceGroup.add(this.noseMesh,this.mouthTube.mesh,this.blepMesh),this.headMount.add(this.faceGroup);const b=-.092,c=Math.max(this.surfaceZ(0,b),this.surfaceZ(0,b-.06))+.03,u=new ki;u.moveTo(0,-.008),u.quadraticCurveTo(.036,.005,.068,-.014),u.bezierCurveTo(.082,-.048,.058,-.104,0,-.104),u.bezierCurveTo(-.058,-.104,-.082,-.048,-.068,-.014),u.quadraticCurveTo(-.036,.005,0,-.008);const M=new Ae(new Ni(u,18),new ot({color:"#6d2c3e",depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));M.renderOrder=15;const T=new ki;T.moveTo(-.046,-.064),T.quadraticCurveTo(0,-.045,.046,-.064),T.bezierCurveTo(.042,-.097,-.042,-.097,-.046,-.064);const w=new Ae(new Ni(T,14),new ot({color:"#ff9bb3",depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));w.position.set(0,0,.004),w.renderOrder=16,this.yawnGroup.add(M,w),this.yawnGroup.position.set(0,b,c),this.yawnGroup.rotation.x=.14,this.yawnGroup.visible=!1,this.headMount.add(this.yawnGroup);const P=new ki;P.moveTo(0,-.009),P.quadraticCurveTo(.032,.004,.062,-.014),P.bezierCurveTo(.072,-.044,.048,-.094,0,-.094),P.bezierCurveTo(-.048,-.094,-.072,-.044,-.062,-.014),P.quadraticCurveTo(-.032,.004,0,-.009);const y=new Ae(new Ni(P,18),new ot({color:"#632234",depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));y.renderOrder=16;const m=new ki;m.moveTo(-.039,-.056),m.quadraticCurveTo(0,-.04,.039,-.056),m.bezierCurveTo(.035,-.088,-.035,-.088,-.039,-.056);const A=new Ae(new Ni(m,14),new ot({color:"#ff8fa8",depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5}));A.position.set(0,0,.004),A.renderOrder=17;const z=new ot({color:"#fffef8",depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5});for(const I of[-1,1]){const L=new ki;L.moveTo(-.01,0),L.lineTo(.01,0),L.lineTo(0,-.028),L.closePath();const N=new Ae(new Ni(L,4),z);N.position.set(I*.028,-.008,.005),N.renderOrder=18,this.yowlFangsGroup.add(N);const B=new ki;B.moveTo(-.008,0),B.lineTo(.008,0),B.lineTo(0,.02),B.closePath();const R=new Ae(new Ni(B,4),z);R.position.set(I*.022,-.082,.005),R.renderOrder=18,this.yowlFangsGroup.add(R)}this.yowlFangsGroup.visible=!1,this.yowlGroup.add(y,A,this.yowlFangsGroup),this.yowlGroup.position.set(0,b,c+.001),this.yowlGroup.rotation.x=.14,this.yowlGroup.visible=!1,this.headMount.add(this.yowlGroup),this.lickTongueMesh=new Ae(new Ds(.04,16),new ot({color:"#ff9bb3",depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),this.lickTongueMesh.scale.set(.88,1.08,1),this.lickTongueMesh.position.set(0,-.112,this.surfaceZ(0,-.112)+.032),this.lickTongueMesh.renderOrder=16,this.lickTongueMesh.visible=!1,this.headMount.add(this.lickTongueMesh)}this.buildGamingHeadset(),this.tailCurve=new gi(this.tailRestPts.map(l=>l.clone()),!1,"catmullrom",.5),this.tailLimb=ns(this.scene,{segments:28,radial:14,fill:this.furSystem.createMaterial("TAIL"),capGeoStart:this.capGeoStart,capGeoEnd:this.capGeoEnd,capStart:!1}),this.tailHitMeshes.push(this.tailLimb.fill.mesh,...this.tailLimb.caps);const x=new Ci(.024,.28);x.rotateX(-Math.PI/2);const _=_i([{geo:x,matrix:new li().makeTranslation(-.28,.68,.7)},{geo:x,matrix:new li().makeTranslation(.28,.68,.7)}]);x.dispose();for(const l of[-1,1]){const S=ns(this.scene,{segments:20,radial:12,fill:this.furSystem.createMaterial("ARM",l),capGeoStart:this.capGeoStart,capGeoEnd:this.capGeoEnd,order:18,capStart:!1}),b=new Ae(o,this.pawMat);b.renderOrder=20;const c=new Ae(_,this.toeMat);c.renderOrder=21,b.add(c);const u=new Ae;u.visible=!1,this.scene.add(b),this.arms.push({s:l,limb:S,paw:b,tuckArc:u,shoulderLocal:new U(l*.35,.86,.38),shoulder:new U,c1:new U,c2:new U,hand:new U,mouseBlend:0})}const f=l=>{const S=new U(l*.28,.34,.62);return{side:l,pos:S,from:S.clone(),last:S.clone(),spring:new oc(S,3.6,.78),keyId:null,t0:-100,dur:.08,down:!1,lastActive:-100,tuckWeight:1}};this.paws={L:f(-1),R:f(1)},this.angerSprite=new jn(new Jn({map:Fs("anger"),depthTest:!1,transparent:!0})),this.angerSprite.renderOrder=45,this.angerSprite.visible=!1,this.scene.add(this.angerSprite);for(let l=0;l<3;l++){const S=new jn(new Jn({map:Fs("dizzyStar"),depthTest:!1,transparent:!0}));S.renderOrder=46,S.visible=!1,this.scene.add(S),this.dizzyStars.push(S)}this.treatGroup.visible=!1,this.canvas.addEventListener("webglcontextrestored",this.handleContextRestored),this.applyChromaKeyState(),this.resize()}buildGamingHeadset(){const t=yi("#242934",.28,.28,"#8da4c9"),e=yi("#384050",.12,.16,"#7f8da6"),n=yi("#a2afc4",.58,.34,"#e6f0ff"),s=yi("#202530",.2,.2,"#7889a6");this.headsetShaderMats.push(t,e,n,s);const a=[],o=[],r=[],h=[],d=[],x=(N,B,R)=>{const q=new li,Z=new xn().setFromEuler(new cs(B[0],B[1],B[2]));return q.compose(new U(...N),Z,new U(...R)),q},_=new gi([new U(-.675,.09,-.015),new U(-.635,.33,-.068),new U(-.36,.495,-.106),new U(0,.535,-.114),new U(.36,.495,-.106),new U(.635,.33,-.068),new U(.675,.09,-.015)],!1,"centripetal"),f=new On(_,28,.046,10,!1),l=f.attributes.position;for(let N=0;N<l.count;N++){const B=l.getZ(N),R=l.getY(N),q=De(.18,.52,R);l.setZ(N,B-q*.012)}f.computeVertexNormals(),a.push({geo:f}),d.push(f);const S=[];for(let N=0;N<=12;N++){const B=K(.24,.76,N/12),R=_.getPoint(B);S.push(new U(R.x*.96,R.y-.036,R.z+.012))}const b=new On(new gi(S,!1,"centripetal"),16,.032,8,!1);o.push({geo:b}),d.push(b);for(const N of[-1,1]){const B=[_.getPoint(N<0?.02:.98),_.getPoint(N<0?.09:.91),_.getPoint(N<0?.16:.84)],R=new On(new gi(B),8,.052,8,!1);r.push({geo:R}),d.push(R)}const c=new Li(.145,.058,12,20);c.rotateY(Math.PI/2);const u=new Ht(.185,16,12),M=new Li(.155,.022,10,20);M.rotateY(Math.PI/2);const T=new Li(.112,.015,8,22);T.rotateY(Math.PI/2);const w=new Ji(.068,.078,.032,14);w.rotateZ(Math.PI/2);const P=new Ht(.024,10,8),y=new Ji(.036,.042,.09,10);d.push(c,u,M,T,w,P,y);for(const N of[-1,1]){const B=x([N*.652,.045,.012],[0,N*.08,-N*.1],[1,1,1]),R=(q,Z,X,ae,Q)=>{q.push({geo:Z,matrix:B.clone().multiply(x(X,ae,Q))})};R(o,c,[0,0,0],[0,0,0],[.95,1.18,.94]),R(a,u,[N*.048,0,0],[0,0,0],[.56,1.12,.9]),R(r,M,[N*.068,0,0],[0,0,0],[.85,1.12,.91]),R(r,w,[N*.132,0,0],[0,0,0],[1,1.08,.92]),R(h,T,[N*.138,0,0],[0,0,0],[1,1.1,.92]),R(h,P,[N*.15,0,0],[0,0,0],[.45,1,1]),R(r,y,[N*.032,.195,-.025],[0,0,N*.16],[1,1,1])}const m=new gi([new U(-.64,-.065,.075),new U(-.585,-.148,.31),new U(-.415,-.168,.495),new U(-.235,-.132,.562)]),A=new Ae(new On(m,16,.017,8,!1),s);this.headsetGroup.add(A);const z=new Ht(.032,10,8);r.push({geo:z,matrix:x([-.645,-.062,.072],[0,0,0],[1,1,1])}),d.push(z);const I=new Ht(.044,12,10);o.push({geo:I,matrix:x([-.222,-.128,.568],[0,-.35,.22],[1.32,.88,.88])}),d.push(I),this.headsetGroup.add(new Ae(_i(a),t),new Ae(_i(o),e),new Ae(_i(r),n),new Ae(_i(h),this.headsetLedMat));for(const N of d)N.dispose();const L=new Ae(new Ht(.014,8,6),this.headsetMicLedMat);L.position.set(-.172,-.118,.588),this.headsetGroup.add(L),this.headsetGroup.visible=!1,this.headMount.add(this.headsetGroup)}makePlushPawGeo(){const t=new Ht(1,18,12),e=t.attributes.position;for(let n=0;n<e.count;n++){const s=e.getX(n),a=e.getY(n),o=e.getZ(n);e.setXYZ(n,s*(1+.1*o),a<0?a*.48:a,o)}return t.computeVertexNormals(),t}radiusAtY(t){const e=$(t,0,Sn),n=this.outlineSamplePts;for(let s=0;s<n.length-1;s++){const a=n[s],o=n[s+1];if(e>=a.y&&e<=o.y||e<=a.y&&e>=o.y){const r=o.y-a.y,h=Math.abs(r)>1e-6?$((e-a.y)/r,0,1):0;return K(a.x,o.x,h)}}return n[n.length-1].x}buildNoseGeometry(t,e){const n=Math.max(.45,Math.min(1.9,e)),s=new ki;return t==="round"?s.absellipse(0,0,.042*n,.032*n,0,Math.PI*2,!1,0):t==="wide"?(s.moveTo(-.06*n,.014*n),s.quadraticCurveTo(0,.028*n,.06*n,.014*n),s.quadraticCurveTo(.054*n,-.022*n,0,-.03*n),s.quadraticCurveTo(-.054*n,-.022*n,-.06*n,.014*n)):t==="small"?s.absellipse(0,0,.025*n,.019*n,0,Math.PI*2,!1,0):(s.moveTo(-.04*n,.011*n),s.quadraticCurveTo(0,.023*n,.04*n,.011*n),s.quadraticCurveTo(.044*n,.003*n,.011*n,-.022*n),s.quadraticCurveTo(0,-.028*n,-.011*n,-.022*n),s.quadraticCurveTo(-.044*n,.003*n,-.04*n,.011*n)),new Ni(s,10)}updateMouthTube(t,e,n,s){const a=Math.max(.5,Math.min(1.8,e)),o=n-.032-s*.048,r=.064*a,h=.005*Math.max(.8,Math.sqrt(a));t==="smile"?this.mouthTube.update((d,x)=>{const _=K(-r*1.05,r*1.05,d),f=o+.006-.034*a*Math.sin(d*Math.PI);x.set(_,f,this.surfaceZ(_,f)+.024)},()=>h):t==="flat"?this.mouthTube.update((d,x)=>{const _=K(-r*.95,r*.95,d),f=o-.008+.004*Math.sin(d*Math.PI);x.set(_,f,this.surfaceZ(_,f)+.024)},()=>h):this.mouthTube.update((d,x)=>{const _=K(-r,r,d),f=o-.02*a*Math.sin(Math.abs(_)/Math.max(.01,r)*Math.PI);x.set(_,f,this.surfaceZ(_,f)+.024)},()=>h)}buildEyebrowsGeometry(t){if(t.eyebrowStyle==="none")return new en;const e=[],n=t.eyeScale,s=t.eyeAspect,a=.105-t.eyeOffsetY*.085,o=t.eyebrowStyle==="angry",r=a+.136*n*s+(o?.032:.056),h=(o?.105:.095)*Math.max(.75,n);for(const x of[-1,1]){const _=x*.232*t.eyeSpacing,f=new di(12,5,this.eyebrowMat,13);t.eyebrowStyle==="thick"?f.update((l,S)=>{const b=_+x*K(-.04,.026,l)*n,c=r+.01*Math.sin(l*Math.PI)+x*(l-.5)*.012;S.set(b,c,this.surfaceZ(b,c)+.028)},l=>(.014+.015*Math.sin(l*Math.PI))*Math.max(.75,n)):t.eyebrowStyle==="angry"?f.update((l,S)=>{const b=_+x*K(-h,h,l),c=r+K(-.028,.032,l);S.set(b,c,this.surfaceZ(b,c)+.028)},l=>.011+.005*Math.sin(l*Math.PI)):t.eyebrowStyle==="worried"?f.update((l,S)=>{const b=_+x*K(-h,h,l),c=r+K(.028,-.028,l)+.008*Math.sin(l*Math.PI);S.set(b,c,this.surfaceZ(b,c)+.028)},l=>.009+.004*Math.sin(l*Math.PI)):f.update((l,S)=>{const b=_+x*K(-h,h,l),c=r-.008+.028*Math.sin(l*Math.PI);S.set(b,c,this.surfaceZ(b,c)+.028)},l=>.008+.003*Math.sin(l*Math.PI)),e.push({geo:f.mesh.geometry})}const d=_i(e);for(const x of e)x.geo.dispose();return d}buildEarGeometry(t){let e;switch(t){case"round":e=[[.16,-.04],[.21,.02],[.22,.09],[.2,.16],[.155,.215],[.09,.252],[.032,.268],[0,.272]];break;case"tall":e=[[.19,-.05],[.18,.06],[.155,.18],[.12,.3],[.072,.4],[.032,.455],[.01,.472],[0,.478]];break;case"small":e=[[.18,-.04],[.165,.03],[.14,.1],[.105,.165],[.062,.215],[.026,.242],[0,.25]];break;case"wide":e=[[.28,-.05],[.26,.04],[.22,.14],[.165,.24],[.098,.32],[.04,.365],[.012,.38],[0,.386]];break;case"folded":e=[[.23,-.05],[.22,.03],[.2,.11],[.165,.19],[.112,.26],[.052,.315],[.016,.342],[0,.35]];break;case"floppy":e=[[.08,.08],[.145,.02],[.185,-.08],[.21,-.22],[.205,-.36],[.16,-.47],[.085,-.53],[0,-.55]];break;default:e=[[.23,-.05],[.21,.03],[.18,.12],[.135,.21],[.082,.28],[.036,.322],[.012,.336],[0,.34]];break}const n=[new xt(0,e[0][1]),...e.map(([a,o])=>new xt(a,o))],s=new Ls(new ac(n).getSpacedPoints(24),26);if(t==="folded"){s.setAttribute("rest",s.attributes.position.clone());const a=s.attributes.position,o=24;for(let r=0;r<a.count;r++){const h=a.getX(r),d=a.getY(r),x=a.getZ(r);let _=-.05,f=0,l=0;if(d>-.05){const M=(d- -.05)/o;for(let T=0;T<o;T++){const w=-.05+(T+.5)*M,P=2.4*De(.02,.16,w);_+=Math.cos(P)*M,f+=Math.sin(P)*M*1.24}l=2.4*De(.02,.16,d)}const S=K(.32,.42,De(.16,.3,d)),b=x*S,c=_-Math.sin(l)*b,u=f+Math.cos(l)*b;a.setXYZ(r,h,c,u)}return s.computeVertexNormals(),s}else if(t==="floppy"){const a=s.attributes.position;for(let o=0;o<a.count;o++){const r=a.getX(o),h=a.getY(o),d=a.getZ(o),x=De(.06,-.54,h);a.setXYZ(o,r,h,d*.82+x*.13)}s.computeVertexNormals()}return s.setAttribute("rest",s.attributes.position.clone()),s}buildWhiskersGeometry(){const t=this.currentContour.headWidth,e=this.currentContour.whiskerLength;if(e<=.01)return new en;const n=.38*K(1,t,.55),s=[];for(const o of[-1,1])for(let r=0;r<3;r++){const h=new di(8,4,this.whiskerMat,12),d=-.085-r*.048,x=o*n,_=this.surfaceZ(x,d)+.012,f=new U(x,d,_),l=new U(o*(n+.1*e),d-(.008+r*.006)*e,_-.03*e),S=new U(o*(n+.2*e),d-(.022+r*.016)*e,_-.09*e);h.update((b,c)=>{const u=1-b;c.set(u*u*f.x+2*u*b*l.x+b*b*S.x,u*u*f.y+2*u*b*l.y+b*b*S.y,u*u*f.z+2*u*b*l.z+b*b*S.z)},b=>.0042*(1-.35*b)),s.push({geo:h.mesh.geometry})}const a=_i(s);for(const o of s)o.geo.dispose();return a}tailRadiusAt(t){if(this.tailStyle==="plume"){const s=De(0,.62,t),a=1-.24*De(.66,1,t);return K(.08,.156,s)*a}const e=this.plushFurConfig?Math.max(0,Math.min(1,this.plushFurConfig.amount))*.28:0,n=(this.tailFluffy?1.28:1)+e;return K(.092,.078,t)*n*(1+.06*Math.sin(t*Math.PI))}buildYuumiCheekTuftsGeometry(t){const e=[],n=(h,d,x,_)=>{const f=new gi(d.map(([I,L,N])=>new U(h*I,L,N)),!1,"centripetal"),l=9,S=12,b=[],c=[],u=new U,M=new U,T=new U(0,1,0),w=new U,P=new U;for(let I=0;I<=l;I++){const L=I/l;f.getPoint(L,u),f.getTangent(L,M).normalize(),w.crossVectors(M,T),w.lengthSq()<1e-4?w.set(0,0,1):w.normalize(),P.crossVectors(w,M).normalize();const N=Math.pow(Math.max(.02,1-L),.78)*(1+.12*Math.sin(L*Math.PI)),B=L===1?.008:x*N,R=L===1?.007:_*N;for(let q=0;q<S;q++){const Z=q/S*Math.PI*2,X=Math.cos(Z)*B,ae=Math.sin(Z)*R;b.push(u.x+P.x*X+w.x*ae,u.y+P.y*X+w.y*ae,u.z+P.z*X+w.z*ae)}}for(let I=0;I<l;I++)for(let L=0;L<S;L++){const N=(L+1)%S,B=I*S+L,R=I*S+N,q=(I+1)*S+L,Z=(I+1)*S+N;c.push(B,R,q,R,Z,q)}const y=b.length/3,m=f.getPoint(1);b.push(m.x+h*.005,m.y,m.z);const A=l*S;for(let I=0;I<S;I++){const L=(I+1)%S;c.push(A+I,A+L,y)}const z=new en;return z.setAttribute("position",new fs(b,3)),z.setIndex(c),z.computeVertexNormals(),z},s=new li;for(const h of[-1,1])e.push({geo:n(h,[[.54*t,-.015,.036],[.68*t,-.022,.03],[.77*t,-.032,.018]],.072,.068),matrix:s}),e.push({geo:n(h,[[.55*t,-.078,.036],[.7*t,-.092,.028],[.8*t,-.106,.016]],.08,.074),matrix:s}),e.push({geo:n(h,[[.5*t,-.142,.03],[.64*t,-.158,.022],[.73*t,-.172,.012]],.066,.062),matrix:s});const a=_i(e);for(const h of e)h.geo.dispose();const o=a.attributes.position,r=new Float32Array(o.count*3);for(let h=0;h<o.count;h++)r[h*3]=o.getX(h),r[h*3+1]=o.getY(h)+ji,r[h*3+2]=o.getZ(h);return a.setAttribute("rest",new An(r,3)),a}buildYuumiNeckRuffGeometry(t,e){const n=[],s=.5*K(e,t,.35),a=(f,l,S,b,c,u)=>{const M=Math.sin(f),T=Math.cos(f),w=s*.88,P=s+S*.58,y=s+S,m=new gi([new U(M*w,u,T*w*mi),new U(M*P,u-l*.45,T*P*mi),new U(M*y,u-l,T*y*mi)]),A=7,z=10,I=[],L=[],N=new U,B=new U,R=new U(M,.15,T*mi).normalize(),q=new U,Z=new U;for(let ie=0;ie<=A;ie++){const ue=ie/A;m.getPoint(ue,N),m.getTangent(ue,B).normalize(),q.crossVectors(R,B),q.lengthSq()<1e-4?q.set(1,0,0):q.normalize(),Z.crossVectors(B,q).normalize();const Ee=Math.sin($(ue*.88+.12,0,1)*Math.PI)*Math.pow(1-ue*.72,.55),V=ue===1?.008:Math.max(.012,b*Ee),j=ue===1?.006:Math.max(.008,c*(1-ue*.68));for(let se=0;se<z;se++){const xe=se/z*Math.PI*2,Se=Math.cos(xe)*V,Ne=Math.sin(xe)*j;I.push(N.x+q.x*Se+Z.x*Ne,N.y+q.y*Se+Z.y*Ne,N.z+q.z*Se+Z.z*Ne)}}for(let ie=0;ie<A;ie++)for(let ue=0;ue<z;ue++){const Ee=(ue+1)%z,V=ie*z+ue,j=ie*z+Ee,se=(ie+1)*z+ue,xe=(ie+1)*z+Ee;L.push(V,j,se,j,xe,se)}const X=I.length/3,ae=m.getPoint(1);I.push(ae.x,ae.y-.008,ae.z);const Q=A*z;for(let ie=0;ie<z;ie++){const ue=(ie+1)%z;L.push(Q+ie,Q+ue,X)}const H=new en;return H.setAttribute("position",new fs(I,3)),H.setIndex(L),H.computeVertexNormals(),H},o=new li,r=11;for(let f=0;f<r;f++){const l=f/(r-1)*2-1,S=l*1.95,b=Math.cos(l*Math.PI*.5),c=f%2===0?1:.86,u=(.14+.14*b)*c,M=.13+.08*b,T=.088+.036*b;n.push({geo:a(S,u,M,T,.052,.04+f%2*.015),matrix:o})}const h=7;for(let f=0;f<h;f++){const l=f/(h-1)*2-1,S=l*1.32,b=Math.cos(l*Math.PI*.5);n.push({geo:a(S,.12+.08*b,.15+.06*b,.075,.044,.07),matrix:o})}const d=_i(n);for(const f of n)f.geo.dispose();const x=d.attributes.position,_=new Float32Array(x.count*3);for(let f=0;f<x.count;f++)_[f*3]=x.getX(f)*.35,_[f*3+1]=$(x.getY(f)+1.2,.85,1.22),_[f*3+2]=Math.max(.38,Math.abs(x.getZ(f))+.32);return d.setAttribute("rest",new An(_,3)),d}applyContourGeometry(t){const e=xa(t);if(this.currentContour=e,this.tailFluffy=!!t.tailFluffy,this.tailHidden=!!t.tailHidden,this.tailStyle=t.tailStyle==="plume"?"plume":"classic",this.eyeEyeliner=!!t.eyeEyeliner,this.tailHidden){this.tailTap.down=!1,this.tailTap.reach=0,this.tailLimb.fill.mesh.visible=!1;for(const H of this.tailLimb.caps)H.visible=!1}else if(this.catRoot.visible&&this.peekAmt<.5){this.tailLimb.fill.mesh.visible=!0;for(const H of this.tailLimb.caps)H.visible=!0}const n=[e.faceShape,e.headWidth.toFixed(3),e.jawSquareness.toFixed(3),e.earShape,e.earScale.toFixed(3),e.earSpacing.toFixed(3),e.earTilt.toFixed(3),e.eyeScale.toFixed(3),e.eyeAspect.toFixed(3),e.eyeSpacing.toFixed(3),e.eyeOffsetY.toFixed(3),this.eyeEyeliner?"1":"0",e.noseShape,e.noseScale.toFixed(3),e.noseOffsetY.toFixed(3),e.mouthShape,e.mouthScale.toFixed(3),e.mouthOffsetY.toFixed(3),e.whiskerLength.toFixed(3),e.eyebrowStyle,e.blushScale.toFixed(3),e.bodyChubbiness.toFixed(3)].join("|");if(n===this.lastContourKey)return;this.lastContourKey=n;const s=e.headWidth,a=e.jawSquareness,o=e.bodyChubbiness,r=e.faceShape==="fox",h=e.faceShape==="oval",d=e.faceShape==="wide",x=e.faceShape==="yuumi",_=e.earShape==="none",f=x?[[0,0],[.46*K(1,o,.65),.006],[.6*o,.06],[.74*o,.19],[.78*o,.43],[.73*o,.67],[.63*o,.91],[.46*K(o,s,.22),1.15],[.56*s*(1+a*.04),1.3],[.71*s*(1+a*.04),1.48],[.64*s*(1+a*.06),1.68],[.5*s*(1+a*.12),1.86],[.32*s*(1+a*.25),1.946-a*.015],[0,Sn-a*.02]]:[[0,0],[.46*K(1,o,.65),.006],[.6*o,.06],[.74*o,.19],[.8*o,.43],[.76*o,.67],[.68*o,.91],[(_?.65:.6)*K(o,s,.25),1.12],[(_?.655:.57)*K(o,s,.55)*(1+a*.06-(r?.08:0)),1.32],[(_?.665:.65)*s*(r?.9:d?1.04:1)*(1+a*.05),1.5],[.61*s*(1+a*.08)*(h?.96:1),_?1.71:1.69],[(_?.46:.52)*s*(1+a*.18)*(h?.95:1),_?1.9:1.87],[(_?.24:.34)*s*(1+a*.38),_?2.005:1.948-a*.018+(h?.025:0)],[0,_?Sn+.064:Sn-a*.022+(h?.04:0)]],l=new gi(f.map(([H,ie])=>new U(H,ie,0)),!1,"centripetal");this.outlineSamplePts=l.getSpacedPoints(360);const S=l.getSpacedPoints(48).map(H=>new xt(Math.max(0,H.x),H.y));S[0].x=0,S[S.length-1].x=0;const b=new Ls(S,56),c=b.attributes.position;for(let H=0;H<c.count;H++){let ie=c.getX(H);const ue=c.getY(H);let Ee=c.getZ(H);if(a>.02){const V=De(1.24,1.46,ue)*(1-De(1.9,1.97,ue)),j=a*V;if(j>.005){const se=Math.hypot(ie,Ee);if(se>1e-5){const xe=Math.abs(ie/se),Se=Math.abs(Ee/se),Ne=K(2,4.4,j),rt=1/Math.pow(Math.pow(xe,Ne)+Math.pow(Se,Ne),1/Ne);ie*=K(1,rt,.85),Ee*=K(1,rt,.72)}}}c.setXYZ(H,ie,ue,Ee*mi)}b.computeVertexNormals(),b.setAttribute("rest",b.attributes.position.clone());const u=this.bodyGeo;this.bodyGeo=b,this.bodyMesh.geometry=b;for(const H of this.bodyPlushShells)H.geometry=b;if(u.dispose(),this.cheekTuftsMesh&&(this.cheekTuftsMesh.visible=x,x)){const H=this.buildYuumiCheekTuftsGeometry(s),ie=this.cheekTuftsGeo;this.cheekTuftsGeo=H,this.cheekTuftsMesh.geometry=H,ie.dispose()}if(this.neckRuffMesh&&(this.neckRuffMesh.visible=x,x)){const H=this.buildYuumiNeckRuffGeometry(s,o),ie=this.neckRuffGeo;this.neckRuffGeo=H,this.neckRuffMesh.geometry=H,ie.dispose()}for(const H of this.arms)H.shoulderLocal.set(H.s*.35*o,.86,.38*o);const M=this.buildEarGeometry(e.earShape),T=this.earGeo;this.earGeo=M,this.earMountX=(e.earShape==="floppy"?.56*s+a*.055:.295*K(1,s,.78)+a*.075+(e.earShape==="round"?.05:e.earShape==="folded"?.06:0))*e.earSpacing,this.earMountY=(e.earShape==="floppy"?.22+a*.04:.255+a*.105+(e.earShape==="round"?.068:e.earShape==="small"?.065:e.earShape==="folded"?.03:0))+(h?.028:0),this.earMountZ=e.earShape==="floppy"?.04:e.earShape==="folded"?.165+a*.04:-.015,this.earBaseTilt=(e.earShape==="wide"?.24:e.earShape==="round"?.3:e.earShape==="small"?.14:e.earShape==="folded"?.48:e.earShape==="floppy"?-.24:.06)+e.earTilt,this.earBaseScale=e.earScale,this.earsHidden=e.earShape==="none",this.furSystem.uniforms.uEarInnerStyle.value=e.earShape==="round"?1:e.earShape==="folded"?2:0;const w=this.earsHidden,P=e.earShape==="folded"?1:.56;for(const H of this.ears)H.mesh.geometry=M,H.mesh.scale.set(1,1,P),H.tilt=this.earBaseTilt,H.group.visible=!w,H.mesh.visible=!w,H.group.scale.set(this.earBaseScale,this.earBaseScale*1.04,this.earBaseScale),H.group.visible=!this.earsHidden;for(const H of this.earPlushShells)H.geometry=M,H.visible=!this.earsHidden&&this.plushFurConfig!==null;T.dispose();const y=e.eyeScale,m=e.eyeAspect,A=this.eyeEyeliner?1.38:1,z=this.eyeEyeliner?1.2:1;this.eyePatchRx=ds*Math.max(1,y*1.05)*A,this.eyePatchRy=us*Math.max(1,y*m*1.05)*z;const I=.105-e.eyeOffsetY*.085,L=e.blushScale;for(const H of this.eyes){const ie=H.s*.232*e.eyeSpacing,ue=I,Ee=H.mesh.geometry;H.mesh.geometry=this.makeCurvedFacePatchGeo(ie,ue,this.eyePatchRx,this.eyePatchRy,.024,20),Ee.dispose();const V=H.blush.geometry;H.blush.geometry=this.makeCurvedFacePatchGeo(ie+H.s*(.06*s),ue-.155,.1*L,.056*L,.016,8),V.dispose();const j=.132*y;H.closedArcTube.update((xe,Se)=>{const Ne=ie+K(-j,j,xe),rt=ue-.042*y*Math.sin(xe*Math.PI);Se.set(Ne,rt,this.surfaceZ(Ne,rt)+.028)},xe=>.012+.005*Math.sin(xe*Math.PI)),H.squintSlitTube.update((xe,Se)=>{const Ne=ie+K(-j,j,xe),rt=ue-.012*y*Math.sin(xe*Math.PI)-H.s*(xe-.5)*.016*y;Se.set(Ne,rt,this.surfaceZ(Ne,rt)+.028)},xe=>.011+.004*Math.sin(xe*Math.PI));const se=.128*y;H.happyArcTube.update((xe,Se)=>{const Ne=ie+K(-se,se,xe),rt=ue-.014+.05*y*Math.sin(xe*Math.PI);Se.set(Ne,rt,this.surfaceZ(Ne,rt)+.028)},xe=>.012+.005*Math.sin(xe*Math.PI))}const N=-.042-e.noseOffsetY*.055;this.noseBaseY=N;const B=this.noseMesh.geometry,R=this.buildNoseGeometry(e.noseShape,e.noseScale);this.noseMesh.geometry=R,this.noseRimMesh.geometry=R,B.dispose(),this.noseMesh.position.set(0,N,this.surfaceZ(0,N)+.024);const q=-.092-e.mouthOffsetY*.048,Z=Math.max(this.surfaceZ(0,q),this.surfaceZ(0,q-.06))+.03;this.yawnGroup.position.set(0,q,Z),this.yowlGroup.position.set(0,q,Z+.001),this.lickTongueMesh.position.set(0,-.112,this.surfaceZ(0,-.112)+.032),this.updateMouthTube(e.mouthShape,e.mouthScale,N,e.mouthOffsetY);const X=N-.034-e.mouthOffsetY*.048;this.blepMesh.position.set(0,X,this.surfaceZ(0,X-.02)+.022),this.blepMesh.scale.setScalar(e.mouthScale);const ae=this.whiskerMesh.geometry;this.whiskerMesh.geometry=this.buildWhiskersGeometry(),ae.dispose(),this.whiskerMesh.visible=e.whiskerLength>.01;const Q=this.eyebrowMesh.geometry;this.eyebrowMesh.geometry=this.buildEyebrowsGeometry(e),Q.dispose(),this.eyebrowMesh.visible=e.eyebrowStyle!=="none"}surfaceZ(t,e){const n=ji+e,s=Math.max(.05,this.radiusAtY(n)),a=$(t/s,-.985,.985),o=this.currentContour.jawSquareness;if(o>.02){const r=De(1.24,1.46,n)*(1-De(1.9,1.97,n)),h=o*r;if(h>.005){const d=K(2,4.4,h),x=Math.pow(Math.max(0,1-Math.pow(Math.abs(a),d)),1/d);return s*mi*x}}return s*mi*Math.sqrt(Math.max(0,1-a*a))}makeCurvedFacePatchGeo(t,e,n,s,a,o=16){const r=new Ci(2,2,o,o),h=r.attributes.position;for(let d=0;d<h.count;d++){const x=h.getX(d),_=h.getY(d),f=t+x*n,l=e+_*s;h.setXYZ(d,f,l,this.surfaceZ(f,l)+a)}return r.computeVertexNormals(),r.computeBoundingSphere(),r}spineWeight(t){return De(.14,1.75,t)**1.45}sinkWeight(t){return De(.18,Sn,t)}attachLocal(t,e){const n=this.spineWeight(t.y),s=1+this.bend.bellySwell*De(1.3,.65,t.y)*De(0,.25,t.y);return e.set(t.x*s+this.bend.x*n,t.y*(1-this.bend.squash*this.sinkWeight(t.y)),t.z*s+this.bend.z*n).applyMatrix4(this.catRoot.matrixWorld)}deformCatBody(){this.furSystem.setBodyDeform(this.bend.x,this.bend.z,this.bend.squash,this.bend.bellySwell,this.headRot.pitch,this.headRot.yaw,this.headRot.roll)}placeHeadAndCollar(t=0){const e=this.spineWeight(ji),n=this.sinkWeight(ji);if(this.headMount.position.set(this.bend.x*e,ji*(1-this.bend.squash*n),this.bend.z*e),this.headMount.rotation.set(this.headRot.pitch,this.headRot.yaw,this.headRot.roll,"YXZ"),this.neckRuffMesh&&this.neckRuffMesh.visible){const l=this.spineWeight(1.2),S=(this.spineWeight(1.2+.01)-this.spineWeight(1.2-.01))/.02;this.neckRuffMesh.position.set(this.bend.x*l,1.2*(1-this.bend.squash*this.sinkWeight(1.2)),this.bend.z*l);const b=$(Math.atan(this.bend.z*S)*.42,-.14,.14),c=$(-Math.atan(this.bend.x*S)*.42,-.14,.14);this.neckRuffMesh.rotation.set(b,this.headRot.yaw*.22,c)}const s=this.collarGroup.visible,a=!!(this.redRibbonGroup&&this.redRibbonGroup.visible);if(!s&&!a)return;const o=this.collarY-.18*$(this.headRot.pitch+.06,0,.45),r=this.radiusAtY(o)/Math.max(.05,this.collarR),h=this.spineWeight(o),d=(this.spineWeight(o+.01)-this.spineWeight(o-.01))/.02,x=$(Math.atan(this.bend.z*d)*.45,-.16,.16),_=$(-Math.atan(this.bend.x*d)*.45,-.16,.16);if(s&&(this.collarGroup.scale.set(r,1,r),this.collarGroup.position.set(this.bend.x*h,o*(1-this.bend.squash*this.sinkWeight(o)),this.bend.z*h),this.collarGroup.rotation.set(x,0,_),this.bellGroup.rotation.set(-x,0,-_)),a&&this.redRibbonGroup&&(this.redRibbonGroup.scale.set(r,1,r),this.redRibbonGroup.position.set(this.bend.x*h,(o-.03)*(1-this.bend.squash*this.sinkWeight(o)),this.bend.z*h),this.redRibbonGroup.rotation.set(x,0,_),this.redRibbonTailPivot)){t>0&&(this.ribbonSwayPhase=(this.ribbonSwayPhase+t*(2.2+this.excite*2.6))%(Math.PI*2));const f=Math.sin(this.ribbonSwayPhase)*(.08+this.excite*.06);this.redRibbonTailPivot.rotation.z=f-_*1.4-this.headRot.roll*.45,this.redRibbonTailPivot.rotation.y=Math.cos(this.ribbonSwayPhase*.5)*.07+this.headRot.yaw*.25}}resize(){var h,d;const t=this.canvas.parentElement,e=Math.max(1,t?t.clientWidth:this.canvas.clientWidth||640),n=Math.max(1,t?t.clientHeight:this.canvas.clientHeight||420),s=((h=this.desktopStage)==null?void 0:h.geometry)??null,a=s!==null&&e>s.baseWidth+2&&Math.abs(n-s.baseHeight)<=Math.max(4,s.baseHeight*.05);this.stageViewActive=a;const o=a?1:Math.min(1.25,window.devicePixelRatio||1),r=Math.abs(this.renderer.getPixelRatio()-o)>.001;r&&this.renderer.setPixelRatio(o),this.renderer.getSize(this.viewportSize),(r||e!==this.viewportSize.x||n!==this.viewportSize.y)&&this.renderer.setSize(e,n,!1),this.viewportSize.set(e,n),a&&s?(this.camera.aspect=s.baseWidth/Math.max(1,s.baseHeight),this.camera.setViewOffset(s.baseWidth,s.baseHeight,-s.offsetX,-s.offsetY,e,n)):((d=this.camera.view)!=null&&d.enabled&&this.camera.clearViewOffset(),this.camera.aspect=e/n,this.camera.updateProjectionMatrix()),this.lastCamKey="",a&&!this.disposed&&this.renderer.render(this.scene,this.camera)}renderSnapshot(){!this.disposed&&!this.isContextLost()&&this.renderer.render(this.scene,this.camera)}onDesktopStageCancelled(t){var e;(e=this.desktopStage)!=null&&e.owns(t)&&this.cancelHandover()}start(){this.disposed||(this.running=!0,!(this.displaySleeping||this.rafId!==null||this.idleTimer!==null)&&(this.lastFrameMs=performance.now(),this.nextActiveFrameMs=0,this.directRafMs=null,this.isIdlePacing=!1,this.deepSleepFrozen=!1,this.rafId=requestAnimationFrame(this.renderFrame)))}cancelInactiveNaiwaDispose(){this.naiwaIdleDisposeTimer!==null&&(window.clearTimeout(this.naiwaIdleDisposeTimer),this.naiwaIdleDisposeTimer=null)}scheduleInactiveNaiwaDispose(){this.cancelInactiveNaiwaDispose(),!(this.disposed||!this.customAdapters.naiwa||this.activeCustomAdapter===this.customAdapters.naiwa)&&(this.naiwaIdleDisposeTimer=window.setTimeout(()=>{this.naiwaIdleDisposeTimer=null,this.disposeInactiveCustomAdapters(!0)},25e3))}disposeInactiveCustomAdapters(t=!1){var n;if(this.disposed)return;this.syncCrownMount(),this.syncSantaHatMount();let e=!1;for(const s of Object.keys(this.customAdapters)){const a=this.customAdapters[s];!a||a===this.activeCustomAdapter||(this.scene.remove(a.root),a.dispose(),delete this.customAdapters[s],e=!0)}if(e){try{this.renderer.renderLists.dispose()}catch{}t&&((n=this.onDeepSleep)==null||n.call(this))}}stop(){this.running=!1,this.isHandoverActive()&&this.cancelHandover(),this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.idleTimer!==null&&(window.clearTimeout(this.idleTimer),this.idleTimer=null),this.isIdlePacing=!1,this.deepSleepFrozen=!1,this.nextActiveFrameMs=0,this.directRafMs=null}setDisplaySleeping(t){const e=!!t;this.displaySleeping!==e&&(this.displaySleeping=e,e?(this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.idleTimer!==null&&(window.clearTimeout(this.idleTimer),this.idleTimer=null),this.isIdlePacing=!1,this.deepSleepFrozen=!1,this.nextActiveFrameMs=0,this.directRafMs=null,this.releaseCachedResources()):this.running&&!this.disposed&&this.rafId===null&&this.idleTimer===null&&(this.deepSleepSinceMs=0,this.deepSleepFrozen=!1,this.lastFrameMs=performance.now(),this.rafId=requestAnimationFrame(this.renderFrame)))}setGameActive(t){const e=!!t;this.gameActive!==e&&(this.gameActive=e,!e&&!this.disposed&&this.idleTimer!==null&&!this.isIdlePacing&&(window.clearTimeout(this.idleTimer),this.idleTimer=null,this.nextActiveFrameMs=0,this.rafId=requestAnimationFrame(this.renderFrame)))}setFpsCap(t){this.fpsCap=t===30?30:t===60?60:0}setEyeGazeMode(t){const e=t==="window"?"window":"screen";this.eyeGazeMode!==e&&(this.eyeGazeMode=e,this.cursorActiveAt=this.elapsed,this.wakeRendering())}setScreenGazeAnchor(t){var n,s;const e=t?{x:$(Number.isFinite(t.x)?t.x:.5,0,1),y:$(Number.isFinite(t.y)?t.y:.5,0,1)}:null;((n=this.screenGazeAnchor)==null?void 0:n.x)===(e==null?void 0:e.x)&&((s=this.screenGazeAnchor)==null?void 0:s.y)===(e==null?void 0:e.y)||(this.screenGazeAnchor=e,this.cursorActiveAt=this.elapsed,this.wakeRendering())}isContextLost(){if(this.disposed)return!0;try{return this.renderer.getContext().isContextLost()}catch{return!0}}releaseCachedResources(){if(!this.disposed){if(this.popups.length===0&&bp(),!this.treatActive&&this.treatPopScale<=.01){for(const t of this.treatPouchTexCache.values())on(t);this.treatPouchTexCache.clear();for(const t of this.treatPureeTexCache.values())on(t);this.treatPureeTexCache.clear()}this.disposeInactiveCustomAdapters(!1)}}onExternalResourcesDisposed(){if(!this.disposed){try{this.renderer.renderLists.dispose()}catch{}this.releaseCachedResources(),!this.displaySleeping&&!this.isContextLost()&&this.renderer.render(this.scene,this.camera)}}dispose(){if(!this.disposed){this.disposed=!0,this.cancelHandover(),this.cancelInactiveNaiwaDispose(),this.canvas.removeEventListener("webglcontextrestored",this.handleContextRestored),this.stop(),this.knittingProps3d&&(this.scene.remove(this.knittingProps3d.root),this.knittingProps3d.dispose(),this.knittingProps3d=null),this.santaHat3d&&(this.santaHat3d.root.removeFromParent(),this.santaHat3d.dispose(),this.santaHat3d=null),this.crownGroup&&(this.crownGroup.removeFromParent(),this.crownGroup.traverse(t=>{const e=t;e.geometry&&e.geometry.dispose();const n=e.material;if(Array.isArray(n))for(const s of n)s.dispose();else n&&n.dispose()}),this.crownGroup=null);for(const t of Object.values(this.customAdapters))t&&(this.scene.remove(t.root),t.dispose());this.plazaCustomAdapter&&(this.scene.remove(this.plazaCustomAdapter.root),this.plazaCustomAdapter.dispose(),this.plazaCustomAdapter=null),this.plazaCustomSig="",this.activeCustomAdapter=null,this.nameTag3d.dispose(),this.desk.dispose(),this.scene.traverse(t=>{var s,a;const e=t;e.geometry&&e.geometry.dispose();const n=e.material;if(Array.isArray(n))for(const o of n)(s=o.map)==null||s.dispose(),o.dispose();else n&&((a=n.map)==null||a.dispose(),n.dispose())});for(const t of this.treatPouchTexCache.values())on(t);this.treatPouchTexCache.clear();for(const t of this.treatPureeTexCache.values())on(t);this.treatPureeTexCache.clear(),this.capGeoStart.dispose(),this.capGeoEnd.dispose(),$s(),xp(),this.renderer.dispose();try{this.renderer.forceContextLoss()}catch{}}}renderFrame=t=>{var S,b,c,u,M;if(this.disposed)return;const e=this.rafId;if(this.directRafMs!==null&&t>this.directRafMs){const T=t-this.directRafMs;T>=2.5&&T<=25&&(this.refreshMs=Math.min(1e3/60,T))}this.directRafMs=t;const n=this.gameActive&&this.fpsCap!==60,s=n||this.fpsCap===30;if(!this.isIdlePacing&&this.nextActiveFrameMs>0){const T=Math.min(2.2,this.refreshMs*.35);if(t+T<this.nextActiveFrameMs){this.rafId=requestAnimationFrame(this.renderFrame);return}}const a=performance.now(),o=Math.min(.05,Math.max(.001,(t-this.lastFrameMs)/1e3));if(this.lastFrameMs=t,this.update(o),(S=this.externalRenderHook)==null||S.call(this,o),this.externalRenderHook&&!this.privacyMode&&!this.treatActive&&(this.updateNameTag3D(o),this.catRoot.updateMatrixWorld(!0)),this.renderer.render(this.scene,this.camera),this.rafId!==e)return;const r=Math.abs(this.sHeadset.v)>.02||Math.abs(this.sHeadset.x-(this.headsetOn?1:0))>.01,h=this.elapsed-this.lastInput<3||this.elapsed-this.cursorActiveAt<2.8||this.isCross||this.petting||this.idleAct!==null||this.scruffAmt>.02||this.dizzyAmt>.02||this.peekAmt>.01&&this.peekAmt<.99||Math.abs(this.sPeek.v)>.02||Math.abs(this.sPeekHover.v)>.02||this.boopAmt>.02||this.chinAmt>.02||this.tailGlanceAmt>.02||this.tailYowlAmt>.02||this.tailRecoil>.02||this.isHandoverActive()||this.treatActive||!!this.externalRenderHook||this.treatPopScale>.01||this.treatLickAmt>.01||this.treatBlissAmt>.01||this.elapsed<this.curiousUntil||this.desk.isGamepadActive()&&(this.gpInputLive||this.gpTailReach>.02||this.elapsed-this.lastGamepadInput<1.25)||this.popups.length>0||this.fxList.some(T=>T.kind!=="z")||this.sleepAmt>.02&&this.sleepAmt<.98||this.knitAmt>.01&&this.knitAmt<.96||this.thinkAmt>.02||this.agentThinking||this.elapsed<this.santaHatPopUntil||this.privacyClose>.01&&this.privacyClose<.99||this.privacyMode&&this.elapsed-this.privacyTypingAt<.5||r||this.paws.L.spring.v.lengthSq()>.0025||this.paws.R.spring.v.lengthSq()>.0025||this.paws.L.tuckWeight>.01&&this.paws.L.tuckWeight<.99||this.paws.R.tuckWeight>.01&&this.paws.R.tuckWeight<.99||Math.abs(this.sShift.v)>.015||Math.abs(this.sYaw.v)>.02||Math.abs(this.sPitch.v)>.02||Math.abs(this.sRoll.v)>.02||Math.abs(this.sGazeX.v)>.03||Math.abs(this.sGazeY.v)>.03||!!((c=(b=this.activeCustomAdapter)==null?void 0:b.isAnimating)!=null&&c.call(b))||Math.abs(this.sOrbitAz.v)>.05||Math.abs(this.sOrbitEl.v)>.05;this.sleepAmt>.96?(this.deepSleepSinceMs===0&&(this.deepSleepSinceMs=t),this.sleepTrimSent||(this.sleepTrimSent=!0,this.releaseCachedResources(),(u=this.onDeepSleep)==null||u.call(this))):this.sleepAmt<.2?(this.sleepTrimSent=!1,this.deepSleepSinceMs=0,this.deepSleepFrozen=!1):this.sleepAmt<=.95&&(this.deepSleepSinceMs=0,this.deepSleepFrozen=!1);const d=this.film!==null&&!this.film.visible&&this.film.player.state==="pending";if(h&&!d){if(n){this.nextActiveFrameMs=0,this.directRafMs=null;const P=performance.now()-a,y=Math.max(8,Math.round(42-P-this.refreshMs*.35));this.rafId=null,this.isIdlePacing=!1,this.idleTimer=window.setTimeout(()=>{this.idleTimer=null,!this.disposed&&(this.rafId=requestAnimationFrame(this.renderFrame))},y);return}const T=1e3/(s?30:60),w=this.nextActiveFrameMs;this.nextActiveFrameMs=w>0&&t-w<T?w+T:t+T,this.isIdlePacing=!1,this.rafId=requestAnimationFrame(this.renderFrame);return}this.nextActiveFrameMs=0,this.directRafMs=null;const x=performance.now()-a,_=this.sleepAmt>.96&&this.deepSleepSinceMs>0?Math.max(0,t-this.deepSleepSinceMs):0;if(!this.embedded&&!d&&!this.externalRenderHook&&!this.knittingActive&&!this.agentThinking&&_>=6e5&&this.popups.length===0&&this.fxList.length===0){this.rafId=null,this.idleTimer=null,this.isIdlePacing=!0,this.deepSleepFrozen=!0,this.releaseCachedResources(),(M=this.onDeepSleep)==null||M.call(this);return}const f=d?66:this.knittingActive&&this.knitAmt>=.96?this.embedded||this.knittingTimeScale>1?33:this.knittingSessionSec>=120?100:66:this.sleepAmt>.96?_>=3e5?500:_>=3e4?250:n?110:100:n?75:55,l=Math.max(4,Math.round(f-x-this.refreshMs*.35));this.rafId=null,this.isIdlePacing=!0,this.idleTimer=window.setTimeout(()=>{this.idleTimer=null,this.isIdlePacing=!1,!(this.disposed||this.displaySleeping||!this.running)&&(this.rafId=requestAnimationFrame(this.renderFrame))},l)};createCustomAdapter(t,e){let n=this.customAdapters[t];if(!n){let s=null;s=new e({desk:this.desk,getPawKeyIds:()=>({left:this.paws.L.keyId,right:this.paws.R.keyId}),warmupGpu:async(a,o,r)=>{if(this.disposed||this.isContextLost()||!s)return;const h=s.root.visible,d=a.visible,x=o.visible;s.root.visible=!0,a.visible=!0,o.visible=!0,s.root.updateMatrixWorld(!0);let _=null;try{_=this.renderer.compileAsync(s.root,this.camera)}catch{_=null}finally{s.root.visible=h,a.visible=d,o.visible=x}const f=new Set(r);a.traverse(l=>{const S=l;if(!S.isMesh||!S.material)return;const b=Array.isArray(S.material)?S.material:[S.material];for(const c of b){const u=c;for(const M of["map","normalMap","roughnessMap","metalnessMap","emissiveMap"]){const T=u[M];T&&T.isTexture&&f.add(T)}}});for(const l of f){if(this.disposed||this.isContextLost())return;try{this.renderer.initTexture(l)}catch{}}if(_)try{await _}catch{}if(!this.disposed&&!this.isContextLost()){const l=s.root.visible,S=a.visible,b=o.visible,c=this.renderer.getRenderTarget(),u=new xi(1,1);try{s.root.visible=!0,a.visible=!0,o.visible=!0,this.renderer.setRenderTarget(u),this.renderer.render(s.root,this.camera)}catch{}finally{this.renderer.setRenderTarget(c),s.root.visible=l,a.visible=S,o.visible=b,u.dispose()}}},onLoaded:()=>{!this.disposed&&s&&(this.activeCustomAdapter===s&&(this.setSeatedCatVisible(!1),this.syncCrownMount(),this.syncSantaHatMount(),this.syncDeskFloorShadows()),this.wakeRendering())}}),n=s,this.customAdapters[t]=n,this.scene.add(n.root)}return n}ensureCustomAdapterLoaded(t){if(this.customAdapters[t]||this.customAdapterLoading.has(t))return;this.customAdapterLoading.add(t),(this.naiwaModulePromise??(this.naiwaModulePromise=as(()=>import("./naiwaCharacter3d-CNlVnng1.js"),__vite__mapDeps([2,1,3,4,5,6]),import.meta.url))).then(({NaiwaCharacter3D:n})=>{var o,r,h;if(this.customAdapterLoading.delete(t),this.disposed||((o=this.currentSkin)==null?void 0:o.id)!==t)return;const s=this.createCustomAdapter(t,n);for(const[d,x]of Object.entries(this.customAdapters))x&&d!==t&&x.setVisible(!1);this.activeCustomAdapter=s,this.currentSkin&&((r=s.setSkin)==null||r.call(s,this.currentSkin)),s.setVisible(!0),this.syncCrownMount(),this.syncSantaHatMount();const a=((h=s.isReady)==null?void 0:h.call(s))!==!1;this.setSeatedCatVisible(!a),this.syncDeskFloorShadows(),this.wakeRendering()}).catch(n=>{this.customAdapterLoading.delete(t),console.warn("[KuroCat-3D] failed to lazy-load custom character adapter:",t,n)})}computePlazaCustomSig(t){if(!t)return"";if(t.kind==="procedural_3d"){const n=t.procedural3d,s=n.primitives||[];return`proc:${t.id}:${s.length}:${n.accentColor||""}:${JSON.stringify(s[0]??null)}:${JSON.stringify(s[s.length-1]??null)}`}const e=t.glb3d;return`glb:${t.id}:${e.assetId||""}:${e.dataUrl?e.dataUrl.length:e.url||""}:${e.scale??1}:${e.offsetY??0}:${e.facingYaw??0}`}setPlazaCustomCharacter(t){var a,o,r,h;const e=this.computePlazaCustomSig(t);if(e===this.plazaCustomSig){if(this.plazaCustomAdapter&&((a=this.currentSkin)==null?void 0:a.id)!=="naiwa"){this.activeCustomAdapter&&this.activeCustomAdapter!==this.plazaCustomAdapter&&this.activeCustomAdapter.setVisible(!1),this.activeCustomAdapter=this.plazaCustomAdapter,this.plazaCustomAdapter.setVisible(!0);const d=((r=(o=this.plazaCustomAdapter).isReady)==null?void 0:r.call(o))!==!1;this.setSeatedCatVisible(!d),this.wakeRendering()}return}this.plazaCustomSig=e,this.plazaCustomLoadToken+=1;const n=this.plazaCustomLoadToken;if(this.plazaCustomAdapter){const d=this.plazaCustomAdapter;this.plazaCustomAdapter=null,this.activeCustomAdapter===d&&(this.activeCustomAdapter=null),d.setVisible(!1),this.scene.remove(d.root),d.dispose()}if(!t){((h=this.currentSkin)==null?void 0:h.id)!=="naiwa"&&this.setSeatedCatVisible(!0),this.syncCrownMount(),this.syncSantaHatMount(),this.syncDeskFloorShadows(),this.wakeRendering();return}(this.plazaModulePromise??(this.plazaModulePromise=as(()=>import("./plazaCharacter3d-BklRErfP.js"),__vite__mapDeps([7,4,5,1,3,6]),import.meta.url))).then(({PlazaProcedural3DAdapter:d,PlazaGlb3DAdapter:x})=>{var f,l;if(this.disposed||n!==this.plazaCustomLoadToken)return;let _;if(t.kind==="procedural_3d"?_=new d(t.id,t.procedural3d):_=new x(t.id,t.glb3d,()=>{this.disposed||n!==this.plazaCustomLoadToken||(this.activeCustomAdapter===_&&(this.setSeatedCatVisible(!1),this.syncCrownMount(),this.syncSantaHatMount(),this.syncDeskFloorShadows()),this.wakeRendering())}),this.plazaCustomAdapter=_,this.scene.add(_.root),((f=this.currentSkin)==null?void 0:f.id)!=="naiwa"){this.activeCustomAdapter&&this.activeCustomAdapter!==_&&this.activeCustomAdapter.setVisible(!1),this.treatActive&&this.stopTreatMode(),this.activeCustomAdapter=_,_.setVisible(!0);const S=((l=_.isReady)==null?void 0:l.call(_))!==!1;this.setSeatedCatVisible(!S),this.syncCrownMount(),this.syncSantaHatMount(),this.syncDeskFloorShadows(),this.wakeRendering()}}).catch(d=>{console.warn("[KuroCat-3D] failed to lazy-load Plaza 3D character:",t.id,d)})}setCatSkin(t){var r,h,d,x,_;if(this.clearPendingHandoverCoalesce(!0),this.film&&this.releaseCastHandover(),this.currentSkin=t,t.id==="naiwa"){this.plazaCustomAdapter&&this.plazaCustomAdapter.setVisible(!1),this.treatActive&&this.stopTreatMode(),this.cancelInactiveNaiwaDispose();const f=this.customAdapters[t.id];if(f){for(const[b,c]of Object.entries(this.customAdapters))c&&b!==t.id&&c.setVisible(!1);this.activeCustomAdapter=f,(r=f.setSkin)==null||r.call(f,t),f.setVisible(!0),this.syncCrownMount(),this.syncSantaHatMount();const S=((h=f.isReady)==null?void 0:h.call(f))!==!1;this.setSeatedCatVisible(!S)}else this.activeCustomAdapter=null,this.setSeatedCatVisible(!0),this.syncCrownMount(),this.syncSantaHatMount(),this.ensureCustomAdapterLoaded(t.id);const l=ks(t,this.renderStyle);this.currentPalette=l,this.desk.setAccentColors(l.accent,l.accentRight),this.desk.setStyle(this.renderStyle),this.desk.syncPrivacyLabel(!1),Bt.setPurrIntensity(0),this.petting=!1,this.petUntil=-100,this.chinUntil=-100,this.isCross=!1,this.annoy=0,this.dizzyAmt=0,this.boopUntil=-100,this.idleAct=null,this.scruffAmt=0,this.scruffSwing=0,this.scruffDemoUntil=-100,this.tailGlanceUntil=-100,this.tailYowlStartAt=-100,this.syncDeskFloorShadows(),this.wakeRendering();return}this.activeCustomAdapter&&this.activeCustomAdapter!==this.plazaCustomAdapter&&(this.activeCustomAdapter.setVisible(!1),this.activeCustomAdapter=this.plazaCustomAdapter,this.scheduleInactiveNaiwaDispose()),this.plazaCustomAdapter&&(this.activeCustomAdapter=this.plazaCustomAdapter,this.plazaCustomAdapter.setVisible(!0)),this.desk.deskGroup.scale.setScalar(1),this.desk.deskGroup.position.set(0,0,0),this.desk.boardGroup.position.set(.24,.015,1.08),this.syncDeskFloorShadows();const e=!!(this.plazaCustomAdapter&&((x=(d=this.plazaCustomAdapter).isReady)==null?void 0:x.call(d))!==!1);this.setSeatedCatVisible(!e),this.syncCrownMount(),this.syncSantaHatMount(),this.santaHat3d&&this.santaHat3d.snapVisible(!Qi(t.id)&&this.knittingPersisted.santaHatUnlocked&&this.knittingPersisted.wearSantaHat&&!this.crownVisible),this.applyContourGeometry(t),this.collarGroup.visible=this.collarId!=="none"&&!this.nameTag3d.isCollarTagActive();const n=ks(t,this.renderStyle);this.currentPalette=n,this.furSystem.applyPalette(n,t.spots||[]),this.desk.setAccentColors(n.accent,n.accentRight),this.desk.setStyle(this.renderStyle),this.toeMat.color.set(((_=this.plushFurConfig)==null?void 0:_.toeColor)||n.toe),this.whiskerMat.color.set(n.whisker),this.whiskerMat.opacity=n.whiskerOpacity,this.blushMat.color.set(n.blush||"#f4889e"),this.lidArcMat.color.set(n.lid),this.squintMat.color.set(n.squintLine),this.tuckLineMat.color.set(n.isDarkFur?"#b2b8c4":"#7b6e64"),this.tuckLineMat.opacity=n.isDarkFur?.36:.24;const s=!!n.nose&&this.currentContour.noseShape!=="none";this.mouthEnabled=!!n.mouth&&this.currentContour.mouthShape!=="none",this.faceGroup.visible=s||this.mouthEnabled,this.noseMesh.visible=s,this.noseRimMesh.visible=!1,this.yowlFangsGroup.visible=!1,this.mouthTube.mesh.visible=this.mouthEnabled,this.blepMesh.visible=this.mouthEnabled&&this.currentContour.mouthShape==="blep",n.nose&&this.noseMat.color.set(n.nose),n.mouth&&this.mouthMat.color.set(n.mouth),this.eyebrowMat.color.set(n.eyebrow||n.lid);const a=this.currentContour.pupilShape==="round"?1:this.currentContour.pupilShape==="slit"?2:this.currentContour.pupilShape==="dot"?3:0,o=n.isDarkFur?"#0b0c10":n.lid;for(const f of this.eyes){const l=f.s===1&&n.rightEyeTop?n.rightEyeTop:n.eyeTop,S=f.s===1&&n.rightEyeBottom?n.rightEyeBottom:n.eyeBottom;f.mat.uniforms.uEyeTop.value.set(l),f.mat.uniforms.uEyeBottom.value.set(S),f.mat.uniforms.uPupilCol.value.set(n.pupil),f.mat.uniforms.uLashCol.value.set(o),f.mat.uniforms.uRestSquint.value=this.currentContour.eyeSquint,f.mat.uniforms.uRestCross.value=n.restCross??0,f.mat.uniforms.uLowerSquint.value=n.lowerSquint??0,f.mat.uniforms.uEyelinerAmt.value=n.eyelinerAmt??0,f.mat.uniforms.uPupilShape.value=a,f.mat.uniforms.uIs3D.value=this.renderStyle==="3d"?1:0,f.mat.uniforms.uLimbalAmt.value=n.isDarkFur?.22:.56,f.mat.uniforms.uEyeliner.value=this.eyeEyeliner?1:0}this.wakeRendering()}setRenderStyle(t){if(this.renderStyle===t)return;this.film&&this.cancelHandover(),this.renderStyle=t;const e=t==="3d"?1:0;for(const n of this.headsetShaderMats)n.uniforms.uIs3D.value=e;this.nameTag3d.setRenderStyle3D(t==="3d"),this.currentSkin&&this.setCatSkin(this.currentSkin)}isHandoverActive(){return this.film!==null||this.handoverCoalesceTimer!==null}clearPendingHandoverCoalesce(t=!1){var n;const e=this.handoverCoalesceTimer!==null;this.handoverCoalesceTimer!==null&&(window.clearTimeout(this.handoverCoalesceTimer),this.handoverCoalesceTimer=null),this.pendingHandoverFrom=null,this.pendingHandoverTarget=null,t&&e&&!this.film&&((n=this.desktopStage)==null||n.end())}setSeatedCatVisible(t){var s,a;const e=!!(this.activeCustomAdapter&&((a=(s=this.activeCustomAdapter).isReady)==null?void 0:a.call(s))!==!1),n=t&&!e;this.catRoot.visible=n,this.tailLimb.fill.mesh.visible=n;for(const o of this.tailLimb.caps)o.visible=n;for(const o of this.arms){o.limb.fill.mesh.visible=n;for(const r of o.limb.caps)r.visible=n;o.paw.visible=n}if(!n){this.angerSprite.visible=!1,this.treatGroup.visible=!1;for(const o of this.dizzyStars)o.visible=!1}}cancelHandover(){const t=this.pendingHandoverTarget;this.clearPendingHandoverCoalesce(!0),this.film?this.finishCastHandover(!1):t&&(this.setCatSkin(t),this.resetSeatedRestPose())}finishCastHandover(t){if(!this.film)return;const{nextSkin:e}=this.film;this.releaseCastHandover(t),this.setCatSkin(e),this.resetSeatedRestPose(),t&&(this.lastMouse=-1/0),this.lastInput=this.elapsed}releaseCastHandover(t=!1,e=!1){var s;const n=this.film;n&&(this.film=null,n.player.dispose(),e||(s=this.desktopStage)==null||s.end(),n.yowled&&!t&&Bt.stopHandoverYowl(),this.setSeatedCatVisible(!0),!e&&typeof window<"u"&&this.onDeepSleep&&window.setTimeout(()=>{var a;!this.disposed&&!this.film&&this.handoverCoalesceTimer===null&&((a=this.onDeepSleep)==null||a.call(this))},2500))}handoverInterrupted(){return this.privacyMode||this.treatActive||this.peekEdge!=="none"||this.peekPreviewEdge!=="none"||this.isDragging||this.scruffAmt>.25}matchesCastView(){return this.renderStyle==="3d"&&Math.abs(this.orbitAzimuthTarget)<2&&Math.abs(this.orbitElevTarget-24.5)<2&&Math.abs(this.sOrbitAz.x)<2&&Math.abs(this.sOrbitEl.x-24.5)<2}resetSeatedRestPose(){this.catRoot.position.copy(this.homePos),this.catRoot.rotation.set(0,0,0),this.catRoot.scale.setScalar(.9),this.catShadow.rotation.set(-Math.PI/2,0,0),this.sMouseLean.set(0),this.bend.x=0,this.bend.z=0,this.bend.squash=0,this.bend.bellySwell=0,this.headRot.pitch=-.04,this.headRot.yaw=0,this.headRot.roll=0,this.tailYowlStartAt=-100,this.tailYowlAmt=0,this.tailYowlWidth=1,this.deformCatBody(),this.placeHeadAndCollar(0),this.yawnGroup.visible=!1,this.yowlGroup.visible=!1,this.mouthTube.mesh.visible=this.mouthEnabled;const t=this.currentContour.earShape==="floppy",e=this.currentContour.earShape==="folded";for(const l of this.ears)t?(l.group.rotation.z=-l.s*l.tilt,l.group.rotation.x=-.02,l.group.position.set(l.s*this.earMountX,this.earMountY,this.earMountZ)):e?(l.group.rotation.z=-l.s*l.tilt,l.group.rotation.x=0,l.group.position.set(l.s*this.earMountX,this.earMountY,this.earMountZ)):(l.group.rotation.z=-l.s*l.tilt,l.group.rotation.x=-.06,l.group.position.set(l.s*this.earMountX,this.earMountY,this.earMountZ));const n=this.currentContour.eyeScale,s=this.currentContour.eyeAspect,a=this.currentContour.pupilScale*n,o=this.currentContour.pupilShape,r=.156*n,h=Math.max(.02,.136*n*s);let d,x;if(o==="round"){const l=Math.max(.028,Math.min(r-.01,h-.007)),S=$(.11*a,.028,l);d=S,x=S}else if(o==="slit")d=$(.03*a,.016,r-.018),x=$(.104*a*s,.036,h-.006);else if(o==="dot"){const l=Math.max(.018,Math.min(r-.018,h-.008)),S=$(.04*a,.018,l);d=S,x=S}else d=$(.064*a,.024,r-.018),x=$(.094*a*s,.032,h-.008);for(const l of this.eyes)l.mesh.visible=!0,l.closedArc.visible=!1,l.happyArc.visible=!1,l.squintSlit.visible=!1,l.mat.uniforms.uScale.value.set(r/this.eyePatchRx,h/this.eyePatchRy),l.mat.uniforms.uTilt.value=l.s*-(.06+this.currentContour.eyeTilt),l.mat.uniforms.uPupilCenter.value.set(0,0),l.mat.uniforms.uPupilRad.value.set(d/r,x/h),l.mat.uniforms.uCross.value=0,l.mat.uniforms.uCurious.value=0,l.mat.uniforms.uDizzy.value=0;this.catRoot.updateMatrixWorld(!0);const _=this.currentContour.bodyChubbiness;for(const l of this.arms){const S=l.s<0?this.paws.L:this.paws.R;l.mouseBlend=0,l.shoulderLocal.set(l.s*.35*_,.86,.38*_),this.tmpPawLocal.set(l.s*.24*_,.16,.56*_),this.attachLocal(this.tmpPawLocal,S.pos),S.last.copy(S.pos),S.spring.x.copy(S.pos),S.spring.v.set(0,0,0),this.attachLocal(l.shoulderLocal,l.shoulder),l.hand.copy(S.pos),l.c1.copy(l.shoulder).lerp(l.hand,.36),l.c1.x+=l.s*.055*_,l.c1.y-=.02,l.c1.z+=.105*_,l.c2.copy(l.shoulder).lerp(l.hand,.72),l.c2.x+=l.s*.022*_,l.c2.y-=.02,l.c2.z+=.082*_,l.limb.update((b,c)=>{const u=1-b,M=u*u,T=b*b;c.set(M*u*l.shoulder.x+3*M*b*l.c1.x+3*u*T*l.c2.x+T*b*l.hand.x,M*u*l.shoulder.y+3*M*b*l.c1.y+3*u*T*l.c2.y+T*b*l.hand.y,M*u*l.shoulder.z+3*M*b*l.c1.z+3*u*T*l.c2.z+T*b*l.hand.z)},b=>{const c=1+.2*Math.sin($(b,0,.84)/.84*Math.PI);return K(.142,.102,De(.12,.96,b))*c*K(.8,1,De(0,.18,b))}),l.paw.position.set(l.hand.x,l.hand.y-.006,l.hand.z+.016),l.paw.scale.set(.138,.092,.128),l.paw.rotation.set(0,0,0)}const f=this.tailStyle==="plume"?this.tailPlumeRestPts:this.tailRestPts;for(let l=0;l<f.length;l++)this.attachLocal(f[l],this.tailCurve.points[l]);this.tailLimb.update((l,S)=>this.tailCurve.getPoint(l,S),l=>this.tailRadiusAt(l))}launchCastHandover(t,e){var n,s;if(!this.disposed&&is(t)&&is(e)&&t.id!==e.id&&this.matchesCastView()&&!this.handoverInterrupted()){((n=this.currentSkin)==null?void 0:n.id)!==t.id&&this.setCatSkin(t);const a=this.desktopStage,o=()=>this.canvas.height*this.camera.projectionMatrix.elements[5]/(2*this.camera.position.distanceTo(this.camAnchor)),r=new lp(this.camAnchor,t.id,e.id,o,a?async h=>{var _;const d=await a.begin();if(((_=this.film)==null?void 0:_.player)!==h||this.disposed)return!1;const x=a.geometry;return d&&x!==null&&x.width>x.baseWidth+80?!0:"narrow"}:void 0,()=>({collar:this.collarId,headphones:this.headsetOn}),()=>{var h;!this.disposed&&!this.film&&this.handoverCoalesceTimer===null&&((h=this.onDeepSleep)==null||h.call(this))},()=>{var h;this.disposed||(h=this.onDeepSleep)==null||h.call(this)},()=>{this.disposed||this.wakeRendering()});if(r.state!=="failed"){this.film={player:r,previous:t,nextSkin:e,visible:!1,yowled:!1},this.scene.add(r.mesh),this.asleep=!1,this.idleAct=null,this.lastInput=this.elapsed,Bt.prewarmHandoverYowl(),this.wakeRendering();return}r.dispose()}(s=this.desktopStage)==null||s.end(),this.setCatSkin(e),this.wakeRendering()}transitionToSkin(t,e){var r;const n=this.film,s=this.handoverCoalesceTimer!==null,a=this.pendingHandoverFrom??(n?n.visible?n.nextSkin:n.previous:void 0)??e??this.currentSkin;if(!(!this.disposed&&is(a)&&is(t)&&this.matchesCastView()&&!this.handoverInterrupted())||a.id===t.id){this.clearPendingHandoverCoalesce(!0),this.film&&this.releaseCastHandover(!1,!1),this.setCatSkin(t),this.resetSeatedRestPose(),this.wakeRendering();return}if(n||s){if(this.handoverCoalesceTimer!==null&&(window.clearTimeout(this.handoverCoalesceTimer),this.handoverCoalesceTimer=null),n){if(this.releaseCastHandover(!1,!0),((r=this.currentSkin)==null?void 0:r.id)!==a.id){this.currentSkin=a,this.applyContourGeometry(a);const h=ks(a,this.renderStyle);this.currentPalette=h,this.furSystem.applyPalette(h,a.spots||[])}this.resetSeatedRestPose()}this.pendingHandoverFrom=a,this.pendingHandoverTarget=t,this.handoverCoalesceTimer=window.setTimeout(()=>{var x;this.handoverCoalesceTimer=null;const h=this.pendingHandoverFrom,d=this.pendingHandoverTarget;this.pendingHandoverFrom=null,this.pendingHandoverTarget=null,!this.disposed&&h&&d?this.launchCastHandover(h,d):((x=this.desktopStage)==null||x.end(),d&&!this.disposed&&this.setCatSkin(d))},140),this.wakeRendering();return}this.launchCastHandover(a,t)}setCollar(t){this.collarId=t,t==="none"||this.nameTag3d.isCollarTagActive()?this.collarGroup.visible=!1:(this.collarGroup.visible=!0,this.collarMat.color.set(ko[t]),this.placeHeadAndCollar(0))}setPlushFur(t){var n;this.plushFurConfig=t&&t.amount>.005?{...t}:null,this.furSystem.setPlushFur(this.plushFurConfig);const e=this.plushFurConfig!==null;if(e&&this.bodyPlushShells.length===0){[.25,.5,.75,1].forEach((o,r)=>{const h=new Ae(this.bodyGeo,this.furSystem.createPlushShellMaterial("CAT_BODY",o));h.frustumCulled=!1,h.renderOrder=2+r,this.catRoot.add(h),this.bodyPlushShells.push(h)});const a=[.33,.67,1];for(const o of this.ears)a.forEach((r,h)=>{const d=new Ae(this.earGeo,this.furSystem.createPlushShellMaterial("EAR",r));d.scale.set(1,1,.56),d.renderOrder=2+h,o.group.add(d),this.earPlushShells.push(d)})}for(const s of this.bodyPlushShells)s.visible=e;for(const s of this.earPlushShells)s.visible=e&&!this.earsHidden;(n=this.plushFurConfig)!=null&&n.toeColor?this.toeMat.color.set(this.plushFurConfig.toeColor):this.currentPalette&&this.toeMat.color.set(this.currentPalette.toe),this.wakeRendering()}setRedRibbon(t,e="#d62646"){if(this.redRibbonVisible=t,!t){this.redRibbonGroup&&(this.redRibbonGroup.visible=!1),this.wakeRendering();return}if(!this.redRibbonGroup){const n=new it,s=.062,a=_n(new ot({color:e}),s),o=_n(new ot({color:"#b41935"}),s+.006);this.redRibbonMat=a;const r=ns(n,{segments:38,radial:8,fill:a,capGeoStart:this.capGeoStart,capGeoEnd:this.capGeoEnd,order:24,capStart:!1,capEnd:!1}),h=this.collarR+.015;r.update((T,w)=>{const P=T*Math.PI*2;w.set(Math.sin(P)*h,-.018*Math.cos(P),Math.cos(P)*h*mi)},T=>{const w=T*Math.PI*2;return .0105-Math.max(0,Math.cos(w))*.0028});const d=-1.1,x=Math.sin(d)*(h+.014),_=-.018*Math.cos(d)+.016,f=Math.cos(d)*(h+.014)*mi,l=new it;l.position.set(x,_,f);const S=new Ae(new Ht(.028,12,10),o);S.scale.set(1.15,.85,.78),S.renderOrder=26,l.add(S);const b=new gi([new U(0,0,0),new U(-.075,.048,.018),new U(-.095,.008,.022),new U(0,-.006,.004)]),c=new di(14,6,a,25);c.update((T,w)=>b.getPoint(T,w),T=>.011+.004*Math.sin(T*Math.PI)),c.mesh.scale.set(1,1,.55),l.add(c.mesh);const u=new di(18,6,a,25);u.update((T,w)=>{w.set(-.02-T*.27-Math.sin(T*Math.PI)*.025,.005+Math.sin(T*Math.PI*1.15)*.036-T*.068,.015+T*.045+Math.sin(T*Math.PI*2)*.014)},T=>.016*(1-.24*T)),u.mesh.scale.set(1,1,.36),l.add(u.mesh);const M=new di(14,6,o,24);M.update((T,w)=>{w.set(-.015-T*.17,-.012-T*.135-Math.sin(T*Math.PI)*.012,.018+T*.055)},T=>.014*(1-.28*T)),M.mesh.scale.set(1,1,.36),l.add(M.mesh),n.add(l),this.catRoot.add(n),this.redRibbonGroup=n,this.redRibbonTailPivot=l}this.redRibbonGroup.visible=!0,this.redRibbonMat&&this.redRibbonMat.color.set(e),this.placeHeadAndCollar(0),this.wakeRendering()}setNameTag(t){this.nameTag3d.setConfig(t),this.nameTag3d.isCollarTagActive()?this.collarGroup.visible=!1:(this.collarGroup.visible=this.collarId!=="none",this.collarGroup.visible&&this.collarMat.color.set(ko[this.collarId])),this.placeHeadAndCollar(0),this.updateNameTag3D(1/60),this.wakeRendering()}getNameTagConfig(){return this.nameTag3d.getConfig()}hitTestNameTagAtClientPoint(t,e){if(this.nameTag3d.hitMeshes.length===0)return!1;const n=this.canvas.getBoundingClientRect();if(n.width<4||n.height<4)return!1;const s=(t-n.left)/n.width*2-1,a=-((e-n.top)/n.height*2-1);return this.camera.updateMatrixWorld(!1),this.raycaster.setFromCamera(this.tmpVec2.set(s,a),this.camera),this.raycaster.intersectObjects(this.nameTag3d.hitMeshes,!1).length>0}onNameTagPointerMove(t,e){const n=this.hitTestNameTagAtClientPoint(t,e);return this.nameTag3d.setHovered(n),n&&this.wakeRendering(),n}callCatByName(){if(this.privacyMode)return;this.wake("gentle"),this.wakeAt=-100,this.isCross=!1,this.annoy=0,this.curiousUntil=this.elapsed+2.8,this.sCurious.kick(2.6),this.sEars.kick(2.9),this.sRoll.kick((Math.random()<.5?-1:1)*1.15),this.sSquash.kick(.45),this.nameTag3d.triggerGlint(),this.nameTag3d.kickTag(1.15);const t=this.catRoot.position.x+this.headMount.position.x,e=this.catRoot.position.y+this.headMount.position.y,n=this.catRoot.position.z+this.headMount.position.z;for(let s=0;s<2;s++)this.spawnFx("heart",new U(t+(s===0?-.34:.34),e+.44+s*.08,n+.25),new U(s===0?-.14:.14,.52+s*.12,.04),.22,1.15+s*.18),this.spawnFx("sparkle",new U(t+(s===0?.44:-.44),e+.22+s*.14,n+.3),new U(s===0?.08:-.08,.28,.02),.19,.78+s*.14);this.wakeRendering()}updateNameTag3D(t){const e=this.collarY-.18*$(this.headRot.pitch+.06,0,.45),n=this.spineWeight(e),s=(this.spineWeight(e+.01)-this.spineWeight(e-.01))/.02;this.nameTag3d.update({dt:t,collarY:e,collarRadiusAtY:this.radiusAtY(e),spineWeight:n,spineSlope:s,sinkWeight:this.sinkWeight(e),bendX:this.bend.x,bendZ:this.bend.z,squash:this.bend.squash,bellySwell:this.bend.bellySwell,sleepAmt:this.sleepAmt,scruffAmt:this.scruffAmt,scruffSwing:this.scruffSwing})}setHeadphones(t){const e=!!t;e!==this.headsetOn&&(this.headsetOn=e,e&&this.sHeadset.kick(1.8),this.wakeRendering())}setTabletActive(t){const e=!!t;e!==this.desk.isTabletActive()&&(this.desk.setTabletActive(e),this.lastCamKey="",this.wakeRendering())}setGamepadActive(t){const e=!!t;e!==this.desk.isGamepadActive()&&(this.desk.setGamepadActive(e),e?(this.sDeskHop.kick(.24),this.sSquash.kick(.32)):(this.gpInputLive=!1,this.gpLastButtons=0,this.gpLastLtActive=!1,this.gpLastRtActive=!1,this.gpStickX=0,this.gpStickY=0,this.gpTailReach=0,this.gpTailHasPos=!1),this.lastCamKey="",this.wakeRendering())}onGamepadState(t){this.desk.setGamepadState(t);const e=(Number(t.buttons)||0)&65535,n=$(Number(t.lx)||0,-1,1),s=$(Number(t.ly)||0,-1,1),a=$(Number(t.rx)||0,-1,1),o=$(Number(t.ry)||0,-1,1),r=$(Number(t.lt)||0,0,1),h=$(Number(t.rt)||0,0,1),d=e!==0||Math.abs(n)>=.04||Math.abs(s)>=.04||Math.abs(a)>=.04||Math.abs(o)>=.04||r>=.04||h>=.04;this.gpInputLive=d,this.gpStickX=Math.abs(n)>=Math.abs(a)?n:a,this.gpStickY=Math.abs(s)>=Math.abs(o)?s:o;const x=e&~this.gpLastButtons,_=r>.18,f=h>.18,l=_&&!this.gpLastLtActive||f&&!this.gpLastRtActive;this.gpLastButtons=e,this.gpLastLtActive=_,this.gpLastRtActive=f,d&&(this.wake("gentle"),this.lastGamepadInput=this.elapsed,(x!==0||l)&&(this.strokes.push(this.elapsed),this.sSquash.kick(.18)),this.wakeRendering())}setKeyboardConfig(t,e,n=!1){this.desk.rebuildBoard(t,e,n),this.syncDeskFloorShadows(),this.paws.L.keyId=null,this.paws.R.keyId=null,this.tailTap.keyId=null}setTrackpad(t){this.desk.setTrackpad(t),this.lastCamKey="",this.wakeRendering()}setMouseStyle(t){this.desk.setMouseStyle(t),this.wakeRendering()}onTrackpad(t){this.externalRenderHook||this.desk.pad.enabled&&(this.desk.setContacts(t),t.length&&(this.wake("abrupt"),this.lastMouse=this.elapsed,this.paws.L.lastActive=this.elapsed),this.wakeRendering())}setChromaKeyBg(t){const e=typeof t=="string"&&t.trim()?t.trim():null;this.chromaKeyBg=e,this.applyChromaKeyState(),this.wakeRendering()}applyChromaKeyState(){this.disposed||(this.chromaKeyBg?(this.renderer.setClearColor(new Ue(this.chromaKeyBg),1),this.catShadow.visible=!1):(this.renderer.setClearColor(0,0),this.catShadow.visible=$(this.peekAmt,0,1)<.35),this.syncDeskFloorShadows())}syncDeskFloorShadows(){var e;const t=this.chromaKeyBg===null&&((e=this.currentSkin)==null?void 0:e.id)!=="naiwa";this.desk.deskGroup.traverse(n=>{if(!(n instanceof Ae)||!(n.geometry instanceof Ci)||n.renderOrder!==0||Math.abs(n.rotation.x+Math.PI/2)>.01||n.position.y>.01)return;const s=n.material;s instanceof ot&&s.transparent&&!s.depthWrite&&s.map&&(n.visible=t)})}setTailKeyConfig(t,e){this.tailKeyMode=t==="custom"||t==="edge"||t==="off"?t:"smart",this.tailKeyIdSet=new Set((Array.isArray(e)?e:[]).map(n=>String(n).trim().toLowerCase()).filter(Boolean)),this.tailKeyMode==="off"&&(this.tailTap.down=!1,this.tailTap.keyId=null)}setRenderScale(t){const e=$(t,.2,2);Math.abs(e-this.renderScale)>1e-4&&(this.renderScale=e,this.wakeRendering())}onPrivacyTyping(){if(this.privacyMode){this.privacyTypingAt=this.elapsed;const t=1-$(this.peekAmt,0,1);t>.2&&this.sSquash.kick(.22*t),this.wakeRendering()}}getSleepStatus(){return{asleep:this.asleep,sleepAmt:this.sleepAmt,idleSec:Math.max(0,this.elapsed-this.lastInput),sleepAfterSec:this.embedded?18:28}}syncPrivacyLabel(){var e;this.desk.syncPrivacyLabel(((e=this.currentSkin)==null?void 0:e.id)==="dafeiyu")&&(this.privacyMode||this.privacyClose>.01)&&this.wakeRendering()}setPrivacyMode(t){var e;if(this.privacyMode=t,this.desk.syncPrivacyLabel(((e=this.currentSkin)==null?void 0:e.id)==="dafeiyu"),t){this.isHandoverActive()&&this.cancelHandover(),this.desk.releaseAllKeys(),this.paws.L.down=!1,this.paws.R.down=!1,this.tailTap.down=!1,this.isCross=!1,this.curiousUntil=-100,this.dizzyUntil=-100,this.dizzyAmt=0,this.tailYowlStartAt=-100,this.tailYowlAmt=0,this.tailYowlWidth=1,this.resetScruffShakeDetector();for(const n of this.popups)this.scene.remove(n.sprite),n.sprite.material.dispose();this.popups.length=0}this.wakeRendering()}setThinkingMode(t){const e=this.agentThinking!==t;this.agentThinking=t,t?(this.lastInput=this.elapsed,this.asleep=!1,this.idleAct=null,this.yawnDoneThisIdle=!1,this.dozeDoneThisIdle=!1,this.knittingActive&&this.stopKnittingInternal(!1),e&&(this.nextThinkFx=this.elapsed+.45),this.wakeRendering()):e&&this.wakeRendering()}addOrbitDelta(t,e){this.orbitAzimuthTarget=$(this.orbitAzimuthTarget+t,-165,165),this.orbitElevTarget=$(this.orbitElevTarget+e,6,58),this.wakeRendering()}resetOrbit(){this.orbitAzimuthTarget=0,this.orbitElevTarget=24.5,this.wakeRendering()}triggerCuriousDemo(t=3.6){this.wake("gentle"),this.wakeAt=-100,this.isCross=!1,this.annoy=0,this.curiousUntil=this.elapsed+t,this.sCurious.kick(2.4),this.sEars.kick(2.2)}triggerCrossDemo(){this.wake("gentle"),this.wakeAt=-100,this.curiousUntil=-100,this.idleAct=null,this.boopUntil=-100,this.boopAmt=0,this.boopCrossEye=0,this.dizzyUntil=-100,this.dizzyAmt=0,this.petting=!1,this.petUntil=-100,this.chinUntil=-100,this.chinAmt=0,this.squintAmt=0,this.dozeLidClose=0,this.crossCooldownUntil=-100,this.annoy=1,this.lastPoke=this.elapsed,this.isCross=!0,this.crossSince=this.elapsed,this.crossHuffDir=this.cursorNdc.x>=0?-1:1,this.thumpPhase=0,this.sCross.kick(2.6),this.sEars.kick(-1.8),this.wakeRendering()}triggerSleepDemo(){this.isCross=!1,this.annoy=0,this.curiousUntil=-100,this.idleAct=null,this.asleep=!0,this.lastInput=this.elapsed-90,this.nextZ=this.elapsed+.45}triggerTailPatDemo(){if(this.privacyMode)return;this.wake("gentle"),this.wakeAt=-100,this.isCross=!1;const t=this.desk.getKeyById("enter")?"enter":"space";this.triggerTailKey(t,t==="enter"?"Enter":"Space"),window.setTimeout(()=>{this.tailTap.keyId===t&&(this.tailTap.down=!1)},180)}triggerHappyDemo(t=2.6){this.privacyMode||(this.wake("gentle"),this.wakeAt=-100,this.isCross=!1,this.annoy=0,this.curiousUntil=-100,this.petting=!0,this.petUntil=Math.max(this.petUntil,this.elapsed+t),this.sSquash.kick(.32),this.wakeRendering())}triggerWakeDemo(){this.wake("gentle"),this.wakeAt=-100,this.isCross=!1,this.annoy=0,this.curiousUntil=-100,this.idleAct=null,this.boopUntil=-100,this.boopAmt=0,this.boopCrossEye=0,this.dizzyUntil=-100,this.dizzyAmt=0,this.petting=!1,this.petUntil=-100,this.chinUntil=-100,this.chinAmt=0,this.squintAmt=0,this.dozeLidClose=0,this.tailYowlStartAt=-100,this.tailYowlAmt=0,this.tailYowlWidth=1,this.wakeRendering()}startIdleVignette(t,e,n=Math.random()<.5?-1:1){var s;((s=this.currentSkin)==null?void 0:s.id)!=="naiwa"&&(this.wake("gentle"),this.wakeAt=-100,this.isCross=!1,this.annoy=0,this.curiousUntil=-100,this.boopUntil=-100,this.chinUntil=-100,this.dozeJoltFired=!1,this.groomSparkleFired=!1,this.kneadPhase=0,this.idleAct={kind:t,t0:this.elapsed,dur:e,side:n},this.nextIdleAct=this.elapsed+e+3.6+Math.random()*4,this.wakeRendering())}triggerDozeDemo(){this.startIdleVignette("doze",3.5)}triggerYawnDemo(){this.startIdleVignette("yawn",2.5)}triggerStretchDemo(){this.startIdleVignette("stretch",2.7)}triggerGroomDemo(){this.startIdleVignette("groom",3.4)}triggerKneadDemo(){this.startIdleVignette("knead",4)}setPeekEdge(t){var s;const e=t==="left"||t==="right"?t:"none",n=this.peekPreviewEdge!=="none";this.peekPreviewEdge="none",e!==this.peekEdge?(this.peekEdge=e,e!=="none"?(this.peekVisualEdge=e,this.isCross=!1,this.annoy=0,this.idleAct=null,this.asleep=!1,this.sPeek.kick(1.4)):(this.sSquash.kick(.95),((s=this.currentSkin)==null?void 0:s.id)!=="naiwa"&&Bt.playSoftLand()),this.wakeRendering()):n&&this.wakeRendering()}setPeekPreview(t){const e=t==="left"||t==="right"?t:"none";e!==this.peekPreviewEdge&&(this.peekPreviewEdge=e,e!=="none"&&(this.peekVisualEdge=e,this.sEars.kick(1.6)),this.wakeRendering())}getPeekEdge(){return this.peekEdge}triggerScruffDemo(t=2.6){var e;((e=this.currentSkin)==null?void 0:e.id)!=="naiwa"&&(this.wake("gentle"),this.wakeAt=-100,this.isCross=!1,this.annoy=0,this.idleAct=null,this.curiousUntil=-100,this.scruffDemoUntil=this.elapsed+t,this.sScruff.kick(2.6),this.sScruffSwing.kick(4.2),this.wakeRendering())}setDragging(t,e=0){var s;if(((s=this.currentSkin)==null?void 0:s.id)==="naiwa"){this.isDragging=!!t,this.scruffDemoUntil=-100,this.scruffDragVelX=0,this.scruffAmt=0,this.scruffSwing=0,this.resetScruffShakeDetector(),this.wakeRendering();return}const n=this.isDragging||this.elapsed<this.scruffDemoUntil;this.isDragging=!!t,t?(this.isHandoverActive()&&this.cancelHandover(),this.scruffDemoUntil=-100,this.wake("gentle"),this.wakeAt=-100,this.isCross=!1,this.annoy=0,this.idleAct=null,this.curiousUntil=-100,this.tailYowlStartAt=-100,this.tailYowlAmt=0,this.tailYowlWidth=1,this.scruffDragVelX=$(e,-2.8,2.8),n||(this.resetScruffShakeDetector(),this.sScruff.kick(2.4),this.sScruffSwing.kick((Math.random()<.5?-1:1)*1.9)),this.wakeRendering()):(this.scruffDemoUntil=-100,this.scruffDragVelX=0,this.resetScruffShakeDetector(),n&&this.scruffAmt>.22&&this.onScruffLand(),this.wakeRendering())}updateDragVelocity(t,e=0){var a;if(!this.isDragging||((a=this.currentSkin)==null?void 0:a.id)==="naiwa")return;const n=$(t,-2.8,2.8),s=$(e,-2.8,2.8);this.scruffDragVelX=this.scruffDragVelX*.4+n*.6,this.sScruffSwing.kick(-n*2.1),this.privacyMode||this.recordScruffShake(n,s,this.elapsed),this.wakeRendering()}resetScruffShakeDetector(){this.scruffShakeXDir=0,this.scruffShakeXOpp=0,this.scruffShakeXTimes=[],this.scruffShakeYDir=0,this.scruffShakeYOpp=0,this.scruffShakeYTimes=[],this.scruffShakeLastAt=-100}recordScruffShake(t,e,n){var r;n-this.scruffShakeLastAt>.7&&(this.scruffShakeXDir=0,this.scruffShakeXOpp=0,this.scruffShakeYDir=0,this.scruffShakeYOpp=0),this.scruffShakeLastAt=n;const s=(h,d,x,_)=>{const f=Math.abs(h);if(f<.08)return{dir:d,opp:x,times:_,triggered:!1};const l=h>0?1:-1;if(d===0){const b=x+f;return b>=.8?{dir:l,opp:0,times:_,triggered:!1}:{dir:0,opp:b,times:_,triggered:!1}}if(l===d)return{dir:d,opp:Math.max(0,x-f*.5),times:_,triggered:!1};const S=x+f;if(S>=1.15){const b=_.length>0?_[_.length-1]:-100,c=_.filter(M=>n-M<=2.4);n-b>=.09&&c.push(n);const u=c.length>=3;return{dir:l,opp:0,times:u?c.slice(-2):c,triggered:u}}return{dir:d,opp:S,times:_,triggered:!1}},a=s(t,this.scruffShakeXDir,this.scruffShakeXOpp,this.scruffShakeXTimes);this.scruffShakeXDir=a.dir,this.scruffShakeXOpp=a.opp,this.scruffShakeXTimes=a.times;const o=s(e,this.scruffShakeYDir,this.scruffShakeYOpp,this.scruffShakeYTimes);this.scruffShakeYDir=o.dir,this.scruffShakeYOpp=o.opp,this.scruffShakeYTimes=o.times,(a.triggered||o.triggered)&&(this.triggerDizzyDemo(3.8),(r=this.onInteractionSync)==null||r.call(this,{kind:"emotion",emotion:"dizzy",source:"desktop"}))}triggerDizzyDemo(t=3.8){var e;this.privacyMode||((e=this.currentSkin)==null?void 0:e.id)==="naiwa"||(this.wake("gentle"),this.wakeAt=-100,this.isCross=!1,this.annoy=0,this.idleAct=null,this.curiousUntil=-100,this.boopUntil=-100,this.boopAmt=0,this.boopCrossEye=0,this.petting=!1,this.petUntil=-100,this.chinUntil=-100,this.chinAmt=0,this.squintAmt=0,this.dozeLidClose=0,this.yawnAmt=0,this.tailYowlStartAt=-100,this.tailYowlAmt=0,this.tailYowlWidth=1,this.stretchAmt=0,this.groomAmt=0,this.kneadAmt=0,this.resetPetRub(),this.dizzyUntil=Math.max(this.dizzyUntil,this.elapsed+t),this.sRoll.kick((Math.random()<.5?-1:1)*1.45),this.sEars.kick(-1.5),this.elapsed-this.lastDizzySfxAt>2.4&&(this.lastDizzySfxAt=this.elapsed,Bt.playDizzy()),this.wakeRendering())}onScruffLand(){var t;if(((t=this.currentSkin)==null?void 0:t.id)!=="naiwa"){this.elapsed<this.dizzyUntil&&(this.dizzyUntil=Math.max(this.dizzyUntil,this.elapsed+2.8)),this.sSquash.kick(1.45),this.sDeskHop.kick(.46),Bt.playSoftLand();for(const e of[-1,1])this.spawnFx("dust",new U(this.homePos.x+e*.52,.1,this.homePos.z+.22),new U(e*.48,.26,.14),.15,.42)}}triggerBoopDemo(){var t;this.privacyMode||((t=this.currentSkin)==null?void 0:t.id)==="naiwa"||(this.wake("gentle"),this.wakeAt=-100,this.isCross=!1,this.annoy=0,this.idleAct=null,this.curiousUntil=-100,this.petting=!1,this.petUntil=-100,this.chinUntil=-100,this.chinAmt=0,this.squintAmt=0,this.dozeLidClose=0,this.dizzyUntil=-100,this.dizzyAmt=0,this.yawnAmt=0,this.tailYowlStartAt=-100,this.tailYowlAmt=0,this.tailYowlWidth=1,this.stretchAmt=0,this.groomAmt=0,this.kneadAmt=0,this.resetPetRub(),this.boopStartAt=this.elapsed,this.boopUntil=this.elapsed+1.65,this.boopSneezeFired=!1,this.sSquash.kick(-.55),this.sPitch.kick(-1.1),this.sRoll.kick((Math.random()<.5?-1:1)*1.2),this.sEars.kick(1.8),Bt.playBoopSneeze(),this.wakeRendering())}triggerChinScratchDemo(t=2.8){this.privacyMode||(this.wake("gentle"),this.wakeAt=-100,this.isCross=!1,this.annoy=0,this.idleAct=null,this.curiousUntil=-100,this.chinUntil=Math.max(this.chinUntil,this.elapsed+t),this.nextHeartAt=Math.min(this.nextHeartAt,this.elapsed+.08),this.wakeRendering())}triggerTailPokeDemo(){var e;if(this.privacyMode||((e=this.currentSkin)==null?void 0:e.id)==="naiwa")return;this.wake("gentle"),this.wakeAt=-100,this.idleAct=null,this.curiousUntil=-100,this.tailPokeTimes=this.tailPokeTimes.filter(n=>this.elapsed-n<6),(this.tailPokeTimes.length===0||this.tailRecoil<.25)&&(this.tailLastPokeCurve=new gi(this.tailCurve.points.map(n=>n.clone()))),this.tailLastPokeAt=this.elapsed,this.tailPokeTimes.push(this.elapsed),this.sTailRecoil.kick(5),this.tailGlanceUntil=this.elapsed+1.55,this.sSquash.kick(-.35),this.sYaw.kick(1.2);const t=this.tailCurve.points[this.tailCurve.points.length-1];this.spawnFx("sparkle",new U(t.x,t.y+.14,t.z+.05),new U(.14,.34,.04),.22,.44),this.tailPokeTimes.length>=3?(this.tailPokeTimes=[],this.tailYowlStartAt=this.elapsed,this.sPitch.kick(-.65),Bt.playTailFlick(!0,()=>{this.tailYowlStartAt=this.elapsed,this.wakeRendering()}),this.triggerCrossDemo()):Bt.playTailFlick(!1),this.wakeRendering()}hitTestTailCurveInClientSpace(t,e,n,s,a,o=a){if(this.peekAmt>=.5)return!1;this.camera.updateMatrixWorld(!1);const r=10;let h=0,d=0,x=1/0;for(let _=0;_<=r;_++){const f=_/r;t.getPoint(f,this.tmpV1),this.tmpV1.project(this.camera);const l=s.left+(this.tmpV1.x*.5+.5)*s.width,S=s.top+(-this.tmpV1.y*.5+.5)*s.height,b=Math.hypot(e-l,n-S);if(_===r&&b<=o)return!0;if(b<x&&(x=b),_>0){const c=l-h,u=S-d,M=c*c+u*u,T=M>1e-4?$(((e-h)*c+(n-d)*u)/M,0,1):0,w=Math.hypot(e-(h+c*T),n-(d+u*T));w<x&&(x=w)}h=l,d=S}return x<=a}hitTestKeyAtClientPoint(t,e){if(this.disposed||this.privacyMode||this.desk.isGamepadActive()||this.peekAmt>.35||this.isDragging||this.film!==null)return null;const n=this.canvas.getBoundingClientRect();if(n.width<4||n.height<4)return null;const s=(t-n.left)/n.width*2-1,a=-((e-n.top)/n.height*2-1);return this.raycaster.setFromCamera(this.tmpVec2.set(s,a),this.camera),this.desk.hitTestKey(this.raycaster)}hitTestCatZoneAtClientPoint(t,e){const n=this.canvas.getBoundingClientRect();if(n.width<4||n.height<4)return null;const s=(t-n.left)/n.width*2-1,a=-((e-n.top)/n.height*2-1);this.raycaster.setFromCamera(new xt(s,a),this.camera);const o=$(n.width/420,.32,1.35);if(!this.activeCustomAdapter&&(this.hitTestTailCurveInClientSpace(this.tailCurve,t,e,n,36*o,42*o)||this.tailLastPokeCurve&&this.elapsed-this.tailLastPokeAt<3&&this.hitTestTailCurveInClientSpace(this.tailLastPokeCurve,t,e,n,42*o,46*o)||this.peekAmt<.5&&this.raycaster.intersectObjects(this.tailHitMeshes,!1).length>0))return"tail";const r=this.activeCustomAdapter?this.raycaster.intersectObjects(this.activeCustomAdapter.root.children,!0):this.raycaster.intersectObjects(this.petMeshes,!1);if(r.length===0)return null;this.headMount.updateMatrixWorld(!0);const h=r[0].point.clone();return this.headMount.worldToLocal(h),Math.abs(h.x)<.36&&h.y>-.26&&h.y<.26&&h.z>.02?"nose":Math.abs(h.x)<.38&&h.y<=-.2&&h.y>-.54&&h.z>.04?"chin":h.y>=-.05?"head":"body"}onCatTapAtClientPoint(t,e){if(this.treatActive||this.externalRenderHook)return null;const n=this.hitTestCatZoneAtClientPoint(t,e);return!n||this.privacyMode||this.applyRemoteTap(n),n}applyRemoteTap(t){var e,n,s;if(!(!t||this.privacyMode||this.treatActive||this.externalRenderHook)){if((n=(e=this.activeCustomAdapter)==null?void 0:e.onTapZone)==null||n.call(e,t),((s=this.currentSkin)==null?void 0:s.id)==="naiwa"){this.wake("gentle"),this.wakeRendering();return}t==="tail"?this.triggerTailPokeDemo():t==="nose"||t==="head"||t==="chin"?this.triggerBoopDemo():t==="body"&&(this.wake("gentle"),this.sSquash.kick(.55),this.wakeRendering())}}applyRemotePet(t,e=0){var n;this.privacyMode||this.treatActive||this.externalRenderHook||((n=this.currentSkin)==null?void 0:n.id)==="naiwa"||(t==="chin"?(this.chinUntil=Math.max(this.chinUntil,this.elapsed+.62),this.nextHeartAt=Math.min(this.nextHeartAt,this.elapsed+.14)):(this.petting=!0,this.petUntil=Math.max(this.petUntil,this.elapsed+.55),this.petX=$(e,-1,1),this.hadHeartyPet=!0),this.wake("gentle"),this.wakeAt=-100,this.isCross=!1,this.annoy=0,this.wakeRendering())}getHitZoneScreenMarkers(){const t=this.canvas.getBoundingClientRect();if(t.width<4||t.height<4)return[];const e=r=>{const h=r.clone().project(this.camera);return{x:(h.x*.5+.5)*t.width,y:(-h.y*.5+.5)*t.height}};this.headMount.updateMatrixWorld(!0);const n=new U(0,-.03,.5).applyMatrix4(this.headMount.matrixWorld),s=new U(0,-.34,.44).applyMatrix4(this.headMount.matrixWorld),a=new U(0,.28,.36).applyMatrix4(this.headMount.matrixWorld),o=this.tailCurve.points[Math.min(4,this.tailCurve.points.length-1)].clone();return[{zone:"head",...e(a)},{zone:"nose",...e(n)},{zone:"chin",...e(s)},{zone:"tail",...e(o)}]}getSmallStageAtten(){var a,o,r;const t=((o=(a=this.desktopStage)==null?void 0:a.geometry)==null?void 0:o.baseWidth)??((r=this.viewportSize)==null?void 0:r.x)??0,e=Number.isFinite(this.renderScale)?this.renderScale:1,n=t>0?t*Math.min(1,Math.max(.25,e)):480;return n>=220?1:.35+.65*$((n-150)/70,0,1)}onKeyDown(t,e=!1,n=!1,s=!1){var S,b,c,u;if(this.externalRenderHook)return;if(this.privacyMode){!e&&!s&&(this.sSquash.kick(.25*this.getSmallStageAtten()),this.wakeRendering());return}const a=this.desk.resolveKey(t);if(!a||(n&&!e&&(this.lastMouse=-100,this.leftMouseDown=!1),this.wake(e||s?"gentle":"abrupt"),e))return;this.lastKey=this.elapsed,this.lastKeySynthetic=s,s||(this.lastRealKey=this.elapsed,this.strokes.push(this.elapsed),this.strokes.filter(T=>this.elapsed-T<.18).length>=4&&((S=this.currentSkin)==null?void 0:S.id)!=="naiwa"&&this.pokeAnnoy(.32));const o=(s?.42:1)*this.getSmallStageAtten(),r=((b=this.currentSkin)==null?void 0:b.id)==="naiwa"?!1:this.tailKeyMode==="custom"?this.tailKeyIdSet.has(a.spec.id):!this.isCross&&this.tailKeyMode!=="off"&&(this.desk.isRightEdgeTailKey(a.spec.id)||this.tailKeyMode==="smart"&&(a.spec.id==="space"||a.spec.id==="enter")),h=Ir(t,a.spec,this.desk.getLayoutId())||a.spec.label||a.spec.id;if(r){this.triggerTailKey(a.spec.id,h,o);return}const d=this.isMousing(),x=a.x<.05,_=d?"R":x?"L":"R",f=this.paws[_];f.from.copy(f.pos),f.keyId=a.spec.id,f.t0=this.elapsed,f.lastActive=this.elapsed;const l=this.desk.pawKeyTopWorld(a.spec.id,f.side,this.tmpV1);f.dur=$(f.pos.distanceTo(l)*.085,.06,.095),f.down=!0,this.desk.setKeyDown(a.spec.id,!0),this.sSquash.kick(.32*o),this.sPitch.kick(.75*o),(u=(c=this.activeCustomAdapter)==null?void 0:c.onKeyDown)==null||u.call(c,l,f.side,!1),this.nameTag3d.onTypingImpulse(f.side),this.showKeyBubbles&&this.spawnKeyPopup(a.spec.id,h,f.side)}onKeyUp(t){if(this.externalRenderHook)return;const e=this.desk.resolveKey(t);if(e){this.tailTap.keyId===e.spec.id&&(this.tailTap.down=!1),this.desk.setKeyDown(e.spec.id,!1),this.paws.L.keyId===e.spec.id&&(this.paws.L.down=!1),this.paws.R.keyId===e.spec.id&&(this.paws.R.down=!1);for(const n of this.popups)n.keyId===e.spec.id&&n.upAt===null&&(n.upAt=this.elapsed);this.wakeRendering()}}onGlobalMouseMove(t,e){if(this.externalRenderHook)return;this.embedded||(this.hasGlobalScreenCursor=!0);const n=Math.hypot(t-this.lastMouseNX,e-this.lastMouseNY),s=this.asleep||this.sleepAmt>.35||this.knittingActive||this.knitAmt>.35?.006:.0028;if(n<s||(this.lastMouseNX=t,this.lastMouseNY=e,this.cursorActiveAt=this.elapsed,(this.elapsed-this.lastKey<.5||this.paws.L.down||this.paws.R.down)&&n<.015))return;this.wake("abrupt");const o=this.elapsed-this.lastSampleT;if(this.lastSampleX!==null&&this.lastSampleY!==null&&o>0&&o<=.14){const r=Math.hypot(t-this.lastSampleX,e-this.lastSampleY);r>.0015&&r<.45&&this.pointerSamples.push({t:this.elapsed,dist:r})}this.lastSampleX=t,this.lastSampleY=e,this.lastSampleT=this.elapsed,this.desk.setMouseNormalized($(t,0,1),$(e,0,1)),this.lastMouse=this.elapsed,this.paws.L.lastActive=this.elapsed}resetPetRub(){this.petStrokePrevX=null,this.petStrokePrevY=null,this.petStrokeDirX=0,this.petStrokeDirY=0,this.petStrokeTravel=0,this.petStrokeCount=0}advancePetRub(t,e,n,s){if(this.elapsed-this.petStrokeLastT>.45&&this.resetPetRub(),this.petStrokeLastT=this.elapsed,this.petStrokePrevX===null||this.petStrokePrevY===null)return this.petStrokePrevX=t,this.petStrokePrevY=e,!1;const a=t-this.petStrokePrevX,o=e-this.petStrokePrevY,r=Math.hypot(a,o);if(this.petStrokePrevX=t,this.petStrokePrevY=e,r<n*.08||r>s)return this.petStrokeCount>=1;const h=a/r,d=o/r;return this.petStrokeDirX===0&&this.petStrokeDirY===0?(this.petStrokeDirX=h,this.petStrokeDirY=d,this.petStrokeTravel=r):h*this.petStrokeDirX+d*this.petStrokeDirY>.25?(this.petStrokeTravel+=r,this.petStrokeTravel>=n*5.2&&(this.petStrokeCount+=1,this.petStrokeTravel=n)):this.petStrokeTravel>=n?(this.petStrokeCount+=1,this.petStrokeDirX=h,this.petStrokeDirY=d,this.petStrokeTravel=r):(this.petStrokeDirX=h,this.petStrokeDirY=d,this.petStrokeTravel=r),this.petStrokeCount>=1}onWindowCursor(t,e,n){var o,r;const s=Math.hypot(t-this.lastCursorRelX,e-this.lastCursorRelY);this.lastCursorRelX=t,this.lastCursorRelY=e,this.cursorOverCat=n;const a=this.peekEdge!=="none"&&n;a!==this.peekHoveredNow&&(this.peekHoveredNow=a,this.wakeRendering()),s>.0015&&(this.cursorNdc.set($(t*2-1,-1.6,1.6),$(1-e*2,-1.4,1.4)),this.cursorActiveAt=this.elapsed,this.wakeRendering()),n&&!this.privacyMode&&!this.treatActive&&!this.externalRenderHook&&!this.leftMouseDown&&!this.rightMouseDown&&this.elapsed>=this.boopUntil&&s>.004?this.advancePetRub(t,e,.032,.28)&&(e>=.44&&e<=.62&&t>=.36&&t<=.64?(this.chinUntil=Math.max(this.chinUntil,this.elapsed+.52),this.nextHeartAt=Math.min(this.nextHeartAt,this.elapsed+.14),(o=this.onInteractionSync)==null||o.call(this,{kind:"pet",zone:"chin"})):(this.petting=!0,this.petUntil=this.elapsed+.36,this.petX=$(this.cursorNdc.x*2,-1,1),this.hadHeartyPet=!0,(r=this.onInteractionSync)==null||r.call(this,{kind:"pet",zone:"head",petX:this.petX})),this.wake("gentle"),this.wakeAt=-100,this.isCross=!1,this.annoy=0):n||this.resetPetRub()}onMouseDown(t,e){this.externalRenderHook||(this.desk.pad.enabled&&this.desk.pad.press(e),this.wake("abrupt"),this.lastMouse=this.elapsed,this.paws.L.lastActive=this.elapsed,t==="left"&&(this.leftMouseDown=!0),t==="right"&&(this.rightMouseDown=!0),t==="middle"&&this.desk.pulseScrollWheel(),this.sSquash.kick(.24))}onMouseUp(t){this.externalRenderHook||(t==="left"&&(this.leftMouseDown=!1),t==="right"&&(this.rightMouseDown=!1))}onMouseWheel(t=0){this.externalRenderHook||(this.wake("abrupt"),this.lastMouse=this.elapsed,this.paws.L.lastActive=this.elapsed,this.desk.pulseScrollWheel(t))}onPointerMove(t,e,n,s){var l,S,b;const a=this.canvas.getBoundingClientRect();if(a.width<4||a.height<4)return!1;const o=(t-a.left)/a.width,r=(e-a.top)/a.height;this.lastCursorRelX=o,this.lastCursorRelY=r,this.cursorNdc.set(o*2-1,-(r*2-1)),this.cursorActiveAt=this.elapsed,this.wakeRendering();const h=t/1440,d=e/1440,x=this.elapsed-this.lastSampleT;if(this.lastSampleX!==null&&this.lastSampleY!==null&&x>0&&x<=.14){const c=Math.hypot(h-this.lastSampleX,d-this.lastSampleY);c>.0015&&c<.45&&this.pointerSamples.push({t:this.elapsed,dist:c})}this.lastSampleX=h,this.lastSampleY=d,this.lastSampleT=this.elapsed,n&&(this.desk.setMouseNormalized($(o,0,1),$(r,0,1)),this.elapsed-this.lastKey>.45&&(this.lastMouse=this.elapsed,this.paws.L.lastActive=this.elapsed));let _=!1,f=!1;if(this.peekHoveredNow=!1,n&&s&&((l=this.currentSkin)==null?void 0:l.id)!=="naiwa"&&!this.treatActive&&!this.externalRenderHook&&!this.leftMouseDown&&!this.rightMouseDown&&!this.isDragging){this.hitTestTailCurveInClientSpace(this.tailCurve,t,e,a,28,32)&&(_=!0),this.raycaster.setFromCamera(this.cursorNdc,this.camera);const c=this.raycaster.intersectObjects(this.petMeshes,!1);if(c.length>0&&(this.peekAmt>.35||c[0].point.y>=.92)){this.headMount.updateMatrixWorld(!0);const u=c[0].point.clone();this.headMount.worldToLocal(u),this.peekAmt>.35&&(this.peekHoveredNow=!0),Math.abs(u.x)<.36&&u.y<=-.16&&u.y>-.52&&u.z>.04?(_=!0,f=!0,this.elapsed>=this.boopUntil&&this.advancePetRub(t,e,12,90)&&(this.chinUntil=Math.max(this.chinUntil,this.elapsed+.45),this.nextHeartAt=Math.min(this.nextHeartAt,this.elapsed+.14),this.wake("gentle"),this.wakeAt=-100,this.isCross=!1,this.annoy=0,(S=this.onInteractionSync)==null||S.call(this,{kind:"pet",zone:"chin"}))):(this.peekAmt>.35||c[0].point.y>=1.15)&&(_=!0,f=!0,this.elapsed>=this.boopUntil&&this.advancePetRub(t,e,12,90)&&(this.petting=!0,this.petUntil=this.elapsed+.36,this.petX=$(this.cursorNdc.x*2.5,-1,1),this.hadHeartyPet=!0,this.wake("gentle"),this.wakeAt=-100,this.isCross=!1,this.annoy=0,(b=this.onInteractionSync)==null||b.call(this,{kind:"pet",zone:"head",petX:this.petX})))}}return f||this.resetPetRub(),_}getStateSummary(){var s,a,o,r,h,d;const t=this.peekPreviewEdge!=="none",e=!t&&(this.isDragging||this.elapsed<this.scruffDemoUntil||this.scruffAmt>.35);return{mood:this.privacyMode?"隐私防偷窥 🙈":t?this.peekVisualEdge==="left"?"松手贴左边偷看 👀":"松手贴右边偷看 👀":this.dizzyAmt>.15?"被晃晕啦 😵‍💫":e?"被拎起后颈皮 🫳":this.peekAmt>.45?this.peekVisualEdge==="left"?"左侧贴边偷看 👀":"右侧贴边偷看 👀":this.boopAmt>.15?"戳鼻头斗鸡眼 🤧":this.isCross?"生气飞机耳 💢":this.tailGlanceAmt>.25?"被戳尾巴警惕 ⚡":this.chinAmt>.25?"挠下巴超享受 💛":this.sleepAmt>.5?"打瞌睡 Zzz":((s=this.idleAct)==null?void 0:s.kind)==="doze"?"点头钓鱼犯困 😵‍💫":((a=this.idleAct)==null?void 0:a.kind)==="yawn"?"打哈欠 🥱":((o=this.idleAct)==null?void 0:o.kind)==="stretch"?"伸大懒腰 🐱":((r=this.idleAct)==null?void 0:r.kind)==="groom"?"舔爪洗脸 🐾":((h=this.idleAct)==null?void 0:h.kind)==="knead"?"键盘踩奶 🍞":this.elapsed<this.curiousUntil?"好奇大圆瞳 ✨":this.petting?"被摸头呼噜中 💛":this.desk.isGamepadActive()&&(this.gpInputLive||this.elapsed-this.lastGamepadInput<3.5)?"手柄开黑中 🎮":"平静待机 3D 🐾",activeIdle:((d=this.idleAct)==null?void 0:d.kind)??null,peekEdge:this.peekEdge,orbitAz:Math.round(this.orbitAzimuthTarget),orbitEl:Math.round(this.orbitElevTarget),collar:this.collarId,style:this.renderStyle}}setExternalRenderHook(t){if(this.externalRenderHook=t,t){this.petting=!1,this.petUntil=-100,this.chinUntil=-100,this.boopUntil=-100,this.idleAct=null,this.paws.L.down=!1,this.paws.L.keyId=null,this.paws.R.down=!1,this.paws.R.keyId=null,this.tailTap.down=!1,this.tailTap.reach=0,this.tailTap.keyId=null,this.leftMouseDown=!1,this.rightMouseDown=!1,this.lastKey=-100,this.lastRealKey=-100,this.lastKeySynthetic=!1,this.lastMouse=-100,this.sShift.x=0,this.sShift.v=0,this.sHunch.x=0,this.sHunch.v=0;for(const e of this.popups)this.scene.remove(e.sprite),e.sprite.material.dispose();this.popups.length=0,this.resetPetRub(),this.wake("gentle"),this.wakeRendering()}else this.wakeRendering()}syncCrownMount(){var e,n,s;if(!this.crownGroup)return;const t=this.activeCustomAdapter;if(t&&((e=t.isReady)==null?void 0:e.call(t))!==!1){const a=((n=t.getAccessoryFit)==null?void 0:n.call(t))??null;a&&a.allowedSlots.includes("headTop")?(this.crownGroup.parent!==a.headTopMount&&a.headTopMount.add(this.crownGroup),this.crownGroup.visible=this.crownVisible):this.crownGroup.visible=!1;return}this.crownGroup.parent!==this.headMount&&this.headMount.add(this.crownGroup),this.crownGroup.visible=this.crownVisible&&!Qi((s=this.currentSkin)==null?void 0:s.id)}setCrownVisible(t){this.crownVisible=t,t&&this.knittingPersisted.wearSantaHat&&(this.knittingPersisted.wearSantaHat=!1,this.emitKnittingSnapshot("hat",!0)),t&&!this.crownGroup&&!this.crownLoading&&(this.crownLoading=!0,as(async()=>{const{buildRoyalCrown3D:e,WEARABLE_CROWN_CALIBRATION:n}=await import("./fishingCatches3d-ieV0wIeS.js");return{buildRoyalCrown3D:e,WEARABLE_CROWN_CALIBRATION:n}},__vite__mapDeps([8,4,5,1]),import.meta.url).then(({buildRoyalCrown3D:e,WEARABLE_CROWN_CALIBRATION:n})=>{if(this.crownLoading=!1,this.disposed||this.crownGroup||!this.crownVisible)return;const s=e(n.scale);s.position.set(...n.position),s.rotation.set(...n.rotation),this.headMount.add(s),this.crownGroup=s,this.syncCrownMount(),this.wakeRendering()}).catch(()=>{this.crownLoading=!1})),this.syncCrownMount(),this.wakeRendering()}ensureKnittingProps3D(){return this.knittingProps3d||(this.knittingProps3d=new Sp,this.scene.add(this.knittingProps3d.root)),this.knittingProps3d}ensureSantaHat3D(){return this.santaHat3d||(this.santaHat3d=new _p,this.headMount.add(this.santaHat3d.root)),this.santaHat3d}canActiveBreedWearSantaHat(){var e,n,s;const t=this.activeCustomAdapter;if(t&&((e=t.isReady)==null?void 0:e.call(t))!==!1){const a=((n=t.getAccessoryFit)==null?void 0:n.call(t))??null;return!!(a&&a.allowedSlots.includes("headTop"))}return!Qi((s=this.currentSkin)==null?void 0:s.id)}syncSantaHatMount(){var n,s,a;if(!this.santaHat3d)return;const t=this.knittingPersisted.santaHatUnlocked&&this.knittingPersisted.wearSantaHat&&!this.crownVisible,e=this.activeCustomAdapter;if(e&&((n=e.isReady)==null?void 0:n.call(e))!==!1){const o=((s=e.getAccessoryFit)==null?void 0:s.call(e))??null;o&&o.allowedSlots.includes("headTop")?(this.santaHat3d.root.parent!==o.headTopMount&&o.headTopMount.add(this.santaHat3d.root),this.santaHat3d.snapVisible(t)):this.santaHat3d.snapVisible(!1);return}this.santaHat3d.root.parent!==this.headMount&&this.headMount.add(this.santaHat3d.root),this.santaHat3d.snapVisible(t&&!Qi((a=this.currentSkin)==null?void 0:a.id))}emitKnittingSnapshot(t,e=!1){if(!this.onKnittingChange)return;const n=performance.now(),s=this.knittingTimeScale>1?120:2e3;!e&&n-this.knittingLastEmitMs<s||(this.knittingLastEmitMs=n,this.onKnittingChange(this.getKnittingSnapshot(),t))}getKnittingSnapshot(){return Ur(this.knittingPersisted,{active:this.knittingActive,sessionSeconds:this.knittingSessionSec,targetSeconds:In})}setKnittingState(t){const e=this.knittingPersisted.wearSantaHat,n=this.knittingPersisted.santaHatUnlocked,s=Nr({...this.knittingPersisted,...t});this.knittingPersisted=s;const a=e!==s.wearSantaHat||n!==s.santaHatUnlocked;s.wearSantaHat&&s.santaHatUnlocked?(this.crownVisible&&(this.crownVisible=!1,this.crownGroup&&(this.crownGroup.visible=!1)),(a||!this.santaHat3d)&&(this.ensureSantaHat3D(),this.syncSantaHatMount())):this.santaHat3d&&this.santaHat3d.snapVisible(!1),a&&(this.emitKnittingSnapshot("hat",!0),this.wakeRendering())}setKnittingEnabled(t){const e=!!t;this.knittingPersisted.enabled!==e&&(this.knittingPersisted.enabled=e,!e&&this.knittingActive&&this.stopKnittingInternal(!1),this.emitKnittingSnapshot("stop",!0))}setKnittingTimeScale(t){this.knittingTimeScale=Number.isFinite(t)&&t>0?$(t,1,7200):1}setKnittingProgress(t){const e=$(t,0,1);this.knittingPersisted.totalSeconds=e*In,e<1?(this.knittingPersisted.santaHatUnlocked=!1,this.knittingPersisted.wearSantaHat=!1,this.knittingPersisted.santaHatBubbleDismissed=!1,this.emitKnittingSnapshot("progress",!0)):this.triggerSantaHatUnlockCelebration(),this.wakeRendering()}setSantaHatVisible(t,e=!0){if(!!t){this.knittingPersisted.santaHatUnlocked=!0,this.knittingPersisted.wearSantaHat=!0,this.crownVisible&&(this.crownVisible=!1,this.crownGroup&&(this.crownGroup.visible=!1));const s=this.ensureSantaHat3D();this.syncSantaHatMount(),this.canActiveBreedWearSantaHat()&&(e?(s.triggerPopIn(!1),this.santaHatPopUntil=this.elapsed+1.2):s.snapVisible(!0))}else this.knittingPersisted.wearSantaHat=!1,this.santaHat3d&&(e?this.santaHatPopUntil=this.elapsed+.65:this.santaHat3d.snapVisible(!1));this.emitKnittingSnapshot("hat",!0),this.wakeRendering()}canActiveBreedKnit(){var t,e;return((t=this.currentSkin)==null?void 0:t.id)==="naiwa"?!0:!Qi((e=this.currentSkin)==null?void 0:e.id)}startKnittingDemo(){this.canActiveBreedKnit()&&(this.asleep=!1,this.knittingFinishedThisIdle=!1,this.beginKnittingSession())}stopKnitting(){this.knittingActive&&this.stopKnittingInternal(!1)}beginKnittingSession(){this.canActiveBreedKnit()&&(this.ensureKnittingProps3D(),this.knittingActive=!0,this.knittingSessionSec=0,this.knittingPersisted.sessionsCount+=1,this.idleAct=null,this.isCross=!1,this.knitNextGlanceAt=this.elapsed+9+Math.random()*5,this.knitGlanceUntil=-100,this.emitKnittingSnapshot("start",!0),this.wakeRendering())}stopKnittingInternal(t){this.knittingActive&&(this.knittingActive=!1,this.knitGlanceUntil=-100,t&&(this.sSquash.kick(-.26),this.sEars.kick(1.45)),this.emitKnittingSnapshot("stop",!0),this.wakeRendering())}triggerSantaHatUnlockCelebration(){var s,a,o,r,h;this.knittingPersisted.santaHatUnlocked=!0,this.knittingPersisted.wearSantaHat=!0,this.knittingPersisted.santaHatBubbleDismissed=!1,this.crownVisible&&(this.crownVisible=!1,this.crownGroup&&(this.crownGroup.visible=!1)),this.knittingActive=!1,this.knittingFinishedThisIdle=!0,this.knitGlanceUntil=-100,this.lastInput=this.elapsed;const t=this.ensureSantaHat3D();this.syncSantaHatMount(),t.triggerPopIn(!0),this.santaHatPopUntil=this.elapsed+1.8,this.sSquash.kick(-.42),this.sEars.kick(2.4);const e=this.activeCustomAdapter&&((a=(s=this.activeCustomAdapter).isReady)==null?void 0:a.call(s))!==!1?((h=(r=(o=this.activeCustomAdapter).getAccessoryFit)==null?void 0:r.call(o))==null?void 0:h.headTopMount)??null:null;e?e.updateMatrixWorld(!0):this.headMount.updateMatrixWorld(!1);const n=e?e.matrixWorld:this.headMount.matrixWorld;for(const d of[-1,0,1]){const x=new U(d*(e?.3:.34),(e?.52:.56)+(d===0?.14:0),.14).applyMatrix4(n);this.spawnFx(d===0?"heart":"sparkle",x,new U(d*.24,.52,.04),d===0?.25:.24,1.45)}this.emitKnittingSnapshot("unlocked",!0),this.wakeRendering()}startTreatMode(t){var e;Qi((e=this.currentSkin)==null?void 0:e.id)||(this.isHandoverActive()&&this.cancelHandover(),t&&(this.treatFlavor=t),this.treatPropBuilt?t&&this.applyTreatFlavorMaterials():(this.buildTreatProp(),this.treatPropBuilt=!0),this.wake("gentle"),this.isCross=!1,this.annoy=0,this.idleAct=null,this.petting=!1,this.petUntil=-100,this.chinUntil=-100,this.boopUntil=-100,this.resetPetRub(),this.treatActive=!0,this.treatAmount=1,this.treatPhase="tracking",this.treatNearTime=0,this.treatSwatUntil=-100,this.treatAfterglowUntil=-100,this.treatLastLickCycle=Math.floor(this.treatLickPhase/(Math.PI*2)),this.treatNextHeartAt=this.elapsed+.25,this.computeTreatMouthWorld(),this.treatGoalPos.set(this.treatMouthWorld.x+.72,this.treatMouthWorld.y+.14,this.treatMouthWorld.z+.28),this.treatPopScale<.05&&this.treatPos.copy(this.treatGoalPos),this.wakeRendering(),this.emitTreatStatus(!0))}stopTreatMode(){const t=this.treatActive||this.treatPhase!=="idle"||this.treatAutoDemo;this.treatActive=!1,this.treatAutoDemo=!1,this.treatSqueezing=!1,this.treatHasPointer=!1,this.treatPhase="idle",this.treatNearTime=0,this.treatSwatUntil=-100,this.treatAfterglowUntil=-100,t&&(this.wakeRendering(),this.emitTreatStatus(!0))}setTreatFlavor(t){this.treatFlavor=t,this.applyTreatFlavorMaterials(),this.emitTreatStatus(!0)}setTreatPointer(t,e,n){this.treatPointerClientX=t,this.treatPointerClientY=e,this.treatHasPointer=!0,this.treatSqueezing=!!n,this.treatActive&&(this.lastInput=this.elapsed,this.wakeRendering())}setTreatAutoDemo(t){const e=!!t;this.treatAutoDemo=e,this.treatAutoStartMs=performance.now(),e&&(!this.treatActive||this.treatPhase==="idle"||this.treatPhase==="afterglow")&&this.startTreatMode(this.treatFlavor),this.wakeRendering(),this.emitTreatStatus(!0)}getTreatStatus(){return{active:this.treatActive,phase:this.treatPhase,amount:$(this.treatAmount,0,1),flavor:this.treatFlavor,fedCount:this.treatFedCount,autoDemo:this.treatAutoDemo}}emitTreatStatus(t=!1){if(!this.onTreatUpdate)return;const e=performance.now();!t&&e-this.treatLastEmitMs<65||(this.treatLastEmitMs=e,this.onTreatUpdate(this.getTreatStatus()))}getTreatPouchTexture(t){let e=this.treatPouchTexCache.get(t);return e||(e=yp(t),this.treatPouchTexCache.set(t,e)),e}getTreatPureeTexture(t){let e=this.treatPureeTexCache.get(t);return e||(e=Pp(t),this.treatPureeTexCache.set(t,e)),e}buildTreatProp(){const t=gs[this.treatFlavor],e=this.getTreatPouchTexture(this.treatFlavor),n=this.getTreatPureeTexture(this.treatFlavor),s=Rp();this.treatBodyMat=Os(e,.22,.16,t.pouchBase,34),this.treatPureeMat=Os(n,.3,.18,t.pureeHighlight,22);const a=yi("#d5dce5",.44,.22,"#f5f8fc"),o=yi("#695446",.08,.05,"#8a705d"),r=Os(s,.48,.24,"#eef3f9",26),h=this.renderStyle==="3d"?1:0;for(const L of[this.treatBodyMat,this.treatPureeMat,a,o,r])L.uniforms.uIs3D.value=h;this.headsetShaderMats.push(this.treatBodyMat,this.treatPureeMat,a,o,r);const d=new Ht(.048,18,14);d.scale(1.26,.88,.88);const x=new Ht(.036,16,12);x.scale(1.12,.96,.92),x.translate(.024,.01,.008);const _=_i([{geo:d},{geo:x}]);d.dispose(),x.dispose(),this.treatPureeMesh=new Ae(_,this.treatPureeMat),this.treatPureeMesh.position.set(-.014,0,0),this.treatPureeMesh.renderOrder=32;const f=new Ji(.068,.042,.072,20);f.rotateZ(-Math.PI/2),f.scale(1,1,.46),this.treatNozzleMesh=new Ae(f,a),this.treatNozzleMesh.position.set(.042,0,0),this.treatNozzleMesh.renderOrder=31;const l=new Ds(.036,14);l.rotateY(-Math.PI/2),l.scale(1,1,.48);const S=new Ae(l,o);S.position.set(.005,0,0),S.renderOrder=31;const b=new Ji(.088,.07,1,24);b.rotateY(Math.PI),b.rotateZ(-Math.PI/2),b.translate(.5,0,0),b.scale(1,1,.44),this.treatBodyMesh=new Ae(b,this.treatBodyMat),this.treatBodyMesh.position.set(.076,0,0),this.treatBodyMesh.renderOrder=30;const c=new Ji(.028,.028,.195,16);this.treatRolledMesh=new Ae(c,r),this.treatRolledMesh.position.set(.68,0,0),this.treatRolledMesh.renderOrder=31;const u=yi("#faf5e8",.28,.22,"#ffffff");this.treatFishTailMat=yi("#f97316",.36,.26,"#fed7aa");const M=yi("#e11d48",.42,.28,"#fda4af"),T=yi("#f97316",.36,.24,"#fed7aa");for(const L of[u,this.treatFishTailMat,M,T])L.uniforms.uIs3D.value=h,this.headsetShaderMats.push(L);const w=new Ae(new Ji(.024,.029,.125,12),u);w.rotation.z=-Math.PI/2,w.position.set(.055,0,0),w.renderOrder=31;const P=new Ae(new Ht(.036,12,10),u);P.position.set(.118,.024,0),P.renderOrder=31;const y=new Ae(new Ht(.036,12,10),u);y.position.set(.118,-.024,0),y.renderOrder=31,this.treatCharmChicken.add(w,P,y);const m=new Is(.072,.165,10);m.scale(1,1,.26);const A=new Ae(m,this.treatFishTailMat);A.position.set(.068,.056,0),A.rotation.z=-1.06,A.renderOrder=31;const z=new Ae(m,this.treatFishTailMat);z.position.set(.068,-.056,0),z.rotation.z=-2.08,z.renderOrder=31,this.treatCharmFish.add(A,z);const I=new Is(.052,.115,8);I.scale(1.55,1,.24),this.treatFishDorsal=new Ae(I,this.treatFishTailMat),this.treatFishDorsal.position.set(.36,.105,0),this.treatFishDorsal.rotation.z=-.35,this.treatFishDorsal.renderOrder=30;for(const[L,N,B]of[[.056,-1.16,M],[0,-Math.PI/2,T],[-.056,-1.98,M]]){const R=new Ae(new Ht(.056,12,10),B);R.scale.set(1.55,.72,.28),R.position.set(.068,L,0),R.rotation.z=N+Math.PI/2,R.renderOrder=31,this.treatCharmLobster.add(R)}for(const L of[-1,1]){const N=new Ae(new Ht(.044,12,10),M);N.scale.set(1.45,.76,.52),N.position.set(.115,L*.105,.014),N.rotation.z=L*.34,N.renderOrder=31;const B=new Ae(new Is(.022,.055,8),T);B.position.set(.058,L*.088,.016),B.rotation.z=L*1.15,B.renderOrder=31,this.treatLobsterClaws.add(N,B)}this.treatTailCharmGroup.add(this.treatCharmChicken,this.treatCharmFish,this.treatCharmLobster),this.treatTailCharmGroup.position.set(.7,0,0),this.treatGroup.add(this.treatPureeMesh,S,this.treatNozzleMesh,this.treatBodyMesh,this.treatRolledMesh,this.treatTailCharmGroup,this.treatFishDorsal,this.treatLobsterClaws),this.applyTreatFlavorMaterials(),this.treatGroup.visible=!1,this.scene.add(this.treatGroup)}applyTreatFlavorMaterials(){const t=gs[this.treatFlavor];if(!this.treatBodyMat)return;this.treatBodyMat.uniforms.uMap.value=this.getTreatPouchTexture(this.treatFlavor),this.treatBodyMat.uniforms.uRim.value.set(t.pouchBase),this.treatPureeMat.uniforms.uMap.value=this.getTreatPureeTexture(this.treatFlavor),this.treatPureeMat.uniforms.uRim.value.set(t.pureeHighlight);const e=this.treatFlavor==="chicken",n=this.treatFlavor==="lobster",s=!e&&!n;if(this.treatCharmChicken.visible=e,this.treatCharmLobster.visible=n,this.treatLobsterClaws.visible=n,this.treatCharmFish.visible=s,this.treatFishDorsal.visible=s,this.treatFishTailMat&&s){const a=this.treatFlavor==="salmon"?"#f97316":t.tubePrimary;this.treatFishTailMat.uniforms.uBase.value.set(a),this.treatFishTailMat.uniforms.uRim.value.set(t.tubeLight)}}computeTreatMouthWorld(){this.headMount.updateMatrixWorld(!1);const t=this.surfaceZ(0,-.105)+.06;this.treatMouthWorld.set(0,-.105,t).applyMatrix4(this.headMount.matrixWorld)}updateTreatState3D(t,e){if(!this.treatActive){this.treatPopScale+=(0-this.treatPopScale)*Oe(14,t),this.treatPopScale<.005&&(this.treatPopScale=0),this.treatLickAmt+=(0-this.treatLickAmt)*Oe(14,t),this.treatHugAmt+=(0-this.treatHugAmt)*Oe(12,t),this.treatBlissAmt+=(0-this.treatBlissAmt)*Oe(9,t),this.treatImpatientAmt+=(0-this.treatImpatientAmt)*Oe(12,t),this.treatPopScale<=.005&&(this.treatGroup.visible=!1);return}if(this.privacyMode||this.peekEdge!=="none"){this.stopTreatMode();return}this.lastInput=e,this.computeTreatMouthWorld();const n=this.treatMouthWorld.z+.16,s=this.treatMouthWorld.y+.052;let a=this.treatSqueezing;if(this.treatAutoDemo){const T=(performance.now()-this.treatAutoStartMs)/1e3;if(this.treatPhase==="afterglow")a=!1;else if(T<.85){const w=T/.85;this.treatGoalPos.set(this.treatMouthWorld.x+(.68+Math.sin(w*Math.PI*2)*.16),s+.08+Math.cos(w*Math.PI*2)*.12,n+.05),a=!1}else if(T<1.25){const w=De(.85,1.25,T);this.treatGoalPos.set(K(this.treatMouthWorld.x+.68,this.treatMouthWorld.x+.01,w),K(s+.2,s,w),K(n+.05,n,w)),a=!1}else{const w=Math.sin(this.treatLickPhase*.25)*.016;this.treatGoalPos.set(this.treatMouthWorld.x+.01+w,s,n),a=!0}}else if(this.treatHasPointer){const T=this.canvas.getBoundingClientRect();if(T.width>4&&T.height>4){const w=$((this.treatPointerClientX-T.left)/T.width*2-1,-1.05,1.05),P=$(1-(this.treatPointerClientY-T.top)/T.height*2,-1.05,1.05);this.treatNdc.set(w,P),this.camera.updateMatrixWorld(!1),this.raycaster.setFromCamera(this.treatNdc,this.camera),this.treatPlane.constant=-n,this.raycaster.ray.intersectPlane(this.treatPlane,this.treatHit)&&this.treatGoalPos.set($(this.treatHit.x,this.treatMouthWorld.x-1.55,this.treatMouthWorld.x+1.55),$(this.treatHit.y,.32,this.treatMouthWorld.y+.72),n)}}const o=this.treatPhase,h=Math.hypot(this.treatGoalPos.x-this.treatMouthWorld.x,this.treatGoalPos.y-s)<.62;if(this.treatPhase==="afterglow"){if(e>=this.treatAfterglowUntil)if(this.treatAutoDemo)this.treatAmount=1,this.treatPhase="tracking",this.treatAutoStartMs=performance.now(),this.treatNearTime=0;else{this.stopTreatMode();return}}else if(h&&a&&this.treatAmount>.001){this.treatPhase="licking",this.treatNearTime=0,this.treatSwatUntil=-100,this.treatGoalPos.x=K(this.treatGoalPos.x,this.treatMouthWorld.x+.01,.72),this.treatGoalPos.y=K(this.treatGoalPos.y,s,.76),this.treatGoalPos.z=n,this.treatAmount=Math.max(0,this.treatAmount-t*.235),this.treatLickPhase=(this.treatLickPhase+t*15.8)%(Math.PI*200);const T=Math.floor(this.treatLickPhase/(Math.PI*2));if(T!==this.treatLastLickCycle&&(this.treatLastLickCycle=T,Bt.playTreatLick(),this.sSquash.kick(.14)),e>=this.treatNextHeartAt){this.treatNextHeartAt=e+.36+Math.random()*.2;const w=Math.random()<.5?-1:1,P=new U(this.treatMouthWorld.x+w*(.34+Math.random()*.16),this.treatMouthWorld.y+.18+Math.random()*.12,this.treatMouthWorld.z+.14);this.spawnFx("heart",P,new U(w*.1,.46,.02),.22,1.35)}if(this.treatAmount<=.001){this.treatAmount=0,this.treatPhase="afterglow",this.treatAfterglowUntil=e+2.55,this.treatFedCount+=1,Bt.playTreatFinish(),this.sSquash.kick(-.36);for(const w of[-1,0,1])this.spawnFx(w===0?"sparkle":"heart",new U(this.treatMouthWorld.x+w*.34,this.treatMouthWorld.y+.24+(w===0?.14:0),this.treatMouthWorld.z+.16),new U(w*.24,.54,.05),w===0?.26:.24,1.45);this.emitTreatStatus(!0)}}else h?(this.treatNearTime+=t,this.treatNearTime>3&&e>this.treatSwatUntil+1.4&&(this.treatSwatUntil=e+.95,this.treatSwatSide=this.treatGoalPos.x<this.treatMouthWorld.x?-1:1,this.treatNearTime=1.2,Bt.playTreatSwat(),this.sSquash.kick(.28),this.spawnFx("sparkle",new U(this.treatPos.x,this.treatPos.y+.12,this.treatPos.z+.06),new U(this.treatSwatSide*.2,.28,.04),.19,.55)),this.treatPhase=e<this.treatSwatUntil?"impatient":"approach"):(this.treatNearTime=Math.max(0,this.treatNearTime-t*1.4),this.treatPhase=e<this.treatSwatUntil?"impatient":"tracking");this.treatPhase==="afterglow"?this.treatLickPhase=(this.treatLickPhase+t*7.8)%(Math.PI*200):this.treatPhase!=="licking"&&(this.treatPawBouncePhase=(this.treatPawBouncePhase+t*(this.treatPhase==="approach"?9.5:6.4))%(Math.PI*2),this.treatSniffPhase=(this.treatSniffPhase+t*13)%(Math.PI*2));const d=this.treatPhase==="licking",x=this.treatPhase==="afterglow",_=this.treatPhase==="impatient";this.treatLickAmt+=((d?1:0)-this.treatLickAmt)*Oe(d?18:12,t),this.treatHugAmt+=((d?1:0)-this.treatHugAmt)*Oe(d?14:10,t),this.treatBlissAmt+=((d||x?1:0)-this.treatBlissAmt)*Oe(12,t),this.treatImpatientAmt+=((_?1:0)-this.treatImpatientAmt)*Oe(16,t);const f=x?0:1;if(this.treatPopScale+=(f-this.treatPopScale)*Oe(f?18:14,t),this.treatPos.lerp(this.treatGoalPos,Oe(d?24:20,t)),_){const T=Math.sin($((this.treatSwatUntil-e)/.95,0,1)*Math.PI);this.treatPos.x+=this.treatSwatSide*T*.04}const l=this.treatPos.x<this.treatMouthWorld.x-.14?-1:1;this.treatDirVec.set(l*.8,-.5,.32).normalize();const S=-this.treatDirVec.y*l,b=this.treatDirVec.x*l,c=Math.sin(this.treatLickPhase)*.014,u=.24,M=.36;l>0?(this.treatGripL.set(this.treatPos.x+this.treatDirVec.x*u-S*.105-.015,this.treatPos.y+this.treatDirVec.y*u-b*.105+.02+c,this.treatPos.z+this.treatDirVec.z*u+.075),this.treatGripR.set(this.treatPos.x+this.treatDirVec.x*M+S*.135+.02,this.treatPos.y+this.treatDirVec.y*M+b*.135-c,this.treatPos.z+this.treatDirVec.z*M+.075)):(this.treatGripL.set(this.treatPos.x+this.treatDirVec.x*M-S*.135-.02,this.treatPos.y+this.treatDirVec.y*M-b*.135+c,this.treatPos.z+this.treatDirVec.z*M+.075),this.treatGripR.set(this.treatPos.x+this.treatDirVec.x*u+S*.105+.015,this.treatPos.y+this.treatDirVec.y*u+b*.105+.02-c,this.treatPos.z+this.treatDirVec.z*u+.075)),(o!==this.treatPhase||d)&&this.emitTreatStatus(o!==this.treatPhase)}syncTreatPropTransform(){if(this.treatPopScale<=.008){this.treatGroup.visible=!1;return}this.treatGroup.visible=!0,this.treatGroup.position.copy(this.treatPos),this.treatQuat.setFromUnitVectors(this.treatXAxis,this.treatDirVec),this.treatGroup.quaternion.copy(this.treatQuat),this.treatGroup.scale.setScalar(this.treatPopScale);const t=$(this.treatAmount,.12,1),e=.24+t*.52;this.treatBodyMesh.scale.set(e,1,1),this.treatRolledMesh.position.x=.076+e+.014;const n=1+(1-t)*.62;this.treatRolledMesh.scale.set(n,1,n),this.treatTailCharmGroup.position.x=.076+e+.026,this.treatFishDorsal.position.x=.076+e*.52;const s=this.treatPhase==="licking",a=s?.5+.5*Math.sin(this.treatLickPhase):0,o=this.treatAmount>.01?s?1.08+.24*(1-a):this.treatSqueezing?1.18:.82:.01;this.treatPureeMesh.scale.setScalar(o),this.treatPureeMesh.visible=this.treatAmount>.01}wakeRendering(){if(!(this.disposed||this.displaySleeping||!this.running)){if(this.deepSleepFrozen){this.deepSleepFrozen=!1,this.deepSleepSinceMs=0,this.isIdlePacing=!1,this.rafId===null&&this.idleTimer===null&&(this.lastFrameMs=performance.now(),this.nextActiveFrameMs=0,this.directRafMs=null,this.rafId=requestAnimationFrame(this.renderFrame));return}this.idleTimer===null||!this.isIdlePacing||this.film!==null&&!this.film.visible&&!this.film.player.isReady||(window.clearTimeout(this.idleTimer),this.idleTimer=null,this.isIdlePacing=!1,this.rafId=requestAnimationFrame(this.renderFrame))}}wake(t="gentle"){const e=this.elapsed,n=this.asleep,s=this.knittingActive,a=n||this.sleepAmt>=.45||e-this.wakeAt<1.2;this.lastInput=e,this.scruffDemoUntil=-100,this.yawnDoneThisIdle=!1,this.dozeDoneThisIdle=!1,this.knittingFinishedThisIdle=!1,this.wakeRendering(),s&&this.stopKnittingInternal(t==="abrupt"),n&&(this.asleep=!1,this.wakeAt=e,this.sSquash.kick(-1.1)),t==="abrupt"&&a&&!this.privacyMode&&!this.petting&&!this.isCross&&(this.isCross=!0,this.crossSince=e,this.crossHuffDir=this.cursorNdc.x>=0?-1:1,this.thumpPhase=0,this.curiousUntil=-100,this.idleAct=null,this.annoy=Math.max(this.annoy,.44),this.lastPoke=e-1.2,this.wakeAt=-100)}isMousing(){return!this.privacyMode&&!this.asleep&&(this.leftMouseDown||this.rightMouseDown||this.desk.pad.enabled&&this.desk.pad.points.length>0||this.elapsed-this.lastMouse<1.35)}pokeAnnoy(t){this.isCross||this.elapsed<this.crossCooldownUntil||(this.annoy=Math.min(1,this.annoy+t),this.lastPoke=this.elapsed)}triggerTailKey(t,e,n=1){var s,a;this.tailTap.keyId=t,this.tailTap.from=this.tailTap.reach,this.tailTap.t0=this.elapsed,this.tailTap.dur=.135,this.tailTap.down=!0,this.tailTap.landAt=this.elapsed,this.desk.setKeyDown(t,!0),this.sSquash.kick(.24*n),(a=(s=this.activeCustomAdapter)==null?void 0:s.onKeyDown)==null||a.call(s,this.desk.keyTopWorld(t,this.tmpV2),1,!0),this.showKeyBubbles&&this.spawnKeyPopup(t,e,1),window.setTimeout(()=>{this.tailTap.down||this.desk.setKeyDown(t,!1)},170)}spawnKeyPopup(t,e,n){if(this.peekAmt>.35||this.desk.isGamepadActive())return;const s=e.length>6?e.slice(0,6):e,{tex:a,aspect:o}=Ap(s),r=new Jn({map:a,transparent:!0,depthTest:!1}),h=new jn(r),d=.25,x=d*o;h.scale.set(x,d,1),h.renderOrder=40;const _=this.desk.keyTopWorld(t,this.tmpV2);if(h.position.set(_.x,_.y+.14,_.z),this.scene.add(h),this.popups.push({keyId:t,sprite:h,baseW:x,baseH:d,t0:this.elapsed,upAt:null,side:n}),this.popups.length>5){const f=this.popups.shift();this.scene.remove(f.sprite),f.sprite.material.dispose()}}spawnFx(t,e,n,s,a){const o=new Jn({map:Fs(t),transparent:!0,depthTest:!1}),r=new jn(o);r.position.copy(e),r.scale.set(s,s,1),r.renderOrder=44,this.scene.add(r),this.fxList.push({sprite:r,kind:t,vel:n,t0:this.elapsed,dur:a,size:s,baseX:e.x})}spawnSlamFx(){this.lastSlam=this.elapsed,this.sDeskHop.kick(.7),this.sSquash.kick(.32);const t=this.tailCurve.points[this.tailCurve.points.length-1];this.spawnFx("bang",new U(t.x,t.y+.08,t.z+.04),new U(0,.08,0),.34,.22);for(const e of[-1,1])this.spawnFx("dust",new U(t.x+e*.07,t.y+.05,t.z+.06),new U(e*.45,.36,.16),.13,.38)}frustumEdgeX(t,e,n){this.tmpMat4.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse);const s=this.tmpMat4.elements,a=s[0]-t*s[3];return Math.abs(a)<1e-6?this.camAnchor.x:((t*s[7]-s[4])*e+(t*s[11]-s[8])*n+(t*s[15]-s[12]))/a}update(t){var js,Js,Kn,ea,ta,ia,Zn,na,$n,sa,aa,oa,ra,la,ca,ha,da,ua,fa,pa,ma,ga,va,Sa;this.elapsed+=t;const e=this.elapsed,n=this.sOrbitAz.step(this.orbitAzimuthTarget,t)*Math.PI/180,s=this.sOrbitEl.step(this.orbitElevTarget,t)*Math.PI/180,a=n*(1-$(this.peekAmt,0,1)),o=this.desk.getLayoutId(),r=this.desk.isTabletActive()?1:0,h=this.desk.pad.enabled&&!this.desk.isTabletActive()&&!this.desk.isGamepadActive(),d=`${h?1:0}|${a.toFixed(4)}|${s.toFixed(4)}|${o}|${r}|${this.camera.aspect.toFixed(4)}|${this.renderScale.toFixed(3)}`;if(d!==this.lastCamKey){this.lastCamKey=d;const p=o==="108"?9.7:o==="98"?8.95:8.1,oe=(o==="108"?1.98:o==="98"?1.79:1.56)+r*.12,le=Math.tan(this.camera.fov*Math.PI/360),Fe=oe/(le*Math.max(.55,this.camera.aspect)),ze=Math.max(p,Fe)/Math.max(.25,this.renderScale);if(this.camera.position.set(this.camAnchor.x+Math.sin(a)*Math.cos(s)*ze,this.camAnchor.y+Math.sin(s)*ze,this.camAnchor.z+Math.cos(a)*Math.cos(s)*ze),this.camera.lookAt(this.camAnchor),!this.stageViewActive)if(h){const je=this.camera.aspect,Qe=.2/oe;this.camera.setViewOffset(je,1,-je*Qe,-Qe/2,je*(1+Qe),1+Qe)}else(js=this.camera.view)!=null&&js.enabled&&this.camera.clearViewOffset()}if(this.film){const p=this.film,oe=p.player.currentTime,le=p.player.poll(this.gameActive&&this.fpsCap!==60||this.fpsCap===30?30:50),Fe=p.player.currentTime;if(this.handoverInterrupted())this.cancelHandover();else if(le==="failed"||!this.matchesCastView())this.finishCastHandover(!1);else if(le==="ended")this.finishCastHandover(!0);else if(le==="playing"){p.visible||(this.resetSeatedRestPose(),p.visible=!0,this.setSeatedCatVisible(!1),p.player.mesh.visible=!0),this.desk.update(t,this.leftMouseDown,this.rightMouseDown,this.sDeskHop.step(0,t),0,!1),this.catShadow.visible=!1,this.updateTransientFx(t,e),Bt.setPurrIntensity(0),!p.yowled&&oe>=np&&Fe>=kr.cueSeconds&&(p.yowled=!0,Bt.playHandoverSquabble("cat","cat","short"));return}}this.strokes=this.strokes.filter(p=>e-p<1);const x=this.strokes.length;this.excite+=(Math.min(1,x/7.5)-this.excite)*Oe(7.5,t);const _=((Js=this.currentSkin)==null?void 0:Js.id)==="naiwa",f=this.peekPreviewEdge!=="none",l=!_&&!this.privacyMode&&!f&&(this.isDragging||e<this.scruffDemoUntil),S=f||this.peekEdge!=="none"&&!l,b=f?.9:S?1:0;this.peekAmt=$(this.sPeek.step(b,t),0,1.06);const c=$(this.peekAmt,0,1),u=S&&!this.privacyMode&&(this.peekHoveredNow||this.petting||e<this.chinUntil)||f?1:0;this.peekHover=$(this.sPeekHover.step(u,t),0,1),!this.isDragging&&this.scruffDemoUntil>0&&e>=this.scruffDemoUntil&&(this.scruffDemoUntil=-100,!_&&this.scruffAmt>.25&&this.onScruffLand()),this.scruffAmt=_?0:$(this.sScruff.step(l?1:0,t),0,1.12);const M=$(this.scruffAmt,0,1),T=l?$(-this.scruffDragVelX*1.05+Math.sin(e*3.9)*(e<this.scruffDemoUntil?1.05:.44),-2,2):0;this.scruffSwing=_?0:$(this.sScruffSwing.step(T,t),-2.2,2.2),this.scruffDragVelX*=Math.exp(-5.5*t);const w=!_&&!this.privacyMode&&e<this.dizzyUntil;this.dizzyAmt+=((w?1:0)-this.dizzyAmt)*Oe(w?14:5.5,t),this.dizzyAmt<.004&&!w&&(this.dizzyAmt=0);const P=$(this.dizzyAmt,0,1);P>.004&&(this.dizzyPhase=(this.dizzyPhase+t*(7.2+P*3.6+Math.abs(this.scruffSwing)*2.1))%(Math.PI*2),this.dizzyWobblePhase=(this.dizzyWobblePhase+t*4.4)%(Math.PI*2),this.dizzyStarPhase=(this.dizzyStarPhase+t*3.4)%(Math.PI*2));const y=!_&&!this.privacyMode&&!l&&e<this.boopUntil,m=y?e-this.boopStartAt:-1;if(this.boopAmt+=((y?1:0)-this.boopAmt)*Oe(y?18:8,t),this.boopAmt<.004&&!y&&(this.boopAmt=0),this.boopCrossEye=y&&m>=0&&m<1.62?Math.sin(Math.min(1,m/.08)*(Math.PI*.5))*(1-Math.max(0,(m-1.18)/.44)):0,y&&m>=.42&&!this.boopSneezeFired){this.boopSneezeFired=!0,this.sSquash.kick(.85),this.sPitch.kick(1.2),this.headMount.updateMatrixWorld(!1);for(const p of[-1,0,1]){const oe=this.tmpFxPos.set(p*.08,-.05,.56).applyMatrix4(this.headMount.matrixWorld).clone();this.spawnFx("sneeze",oe,new U(p*.45,-.1+Math.random()*.12,.42),.16-Math.abs(p)*.03,.38)}}this.boopShake=y&&m>=.42&&m<.84?Math.sin((m-.42)*44)*.2*(1-(m-.42)/.42):0;const A=!_&&!this.privacyMode&&!this.isCross&&!l&&!y&&e<this.chinUntil;if(this.chinAmt+=((A?1:0)-this.chinAmt)*Oe(10,t),this.chinAmt<.004&&!A&&(this.chinAmt=0),A&&this.chinAmt>.42&&e>=this.nextHeartAt){this.nextHeartAt=e+.44+Math.random()*.24,this.headMount.updateMatrixWorld(!1);const p=Math.random()<.5?-1:1,oe=this.tmpFxPos.set(p*(.42+Math.random()*.14),.06+Math.random()*.12,.26).applyMatrix4(this.headMount.matrixWorld).clone();this.spawnFx("heart",oe,new U(p*.08,.44,.02),.22,1.45)}this.tailRecoil=$(this.sTailRecoil.step(0,t),0,1.2);const z=!this.privacyMode&&!this.isCross&&!l&&e<this.tailGlanceUntil;this.tailGlanceAmt+=((z?1:0)-this.tailGlanceAmt)*Oe(12,t),this.tailGlanceAmt<.004&&!z&&(this.tailGlanceAmt=0);const I=!this.privacyMode&&!l&&!y&&!w?Fr(e-this.tailYowlStartAt):{open:0,width:1};this.tailYowlAmt+=(I.open-this.tailYowlAmt)*Oe(38,t),this.tailYowlAmt<.004&&I.open<=0&&(this.tailYowlAmt=0),this.tailYowlWidth+=(I.width-this.tailYowlWidth)*Oe(28,t),this.updateTreatState3D(t,e);const L=10,N=this.embedded?20:28,B=e-this.lastInput,R=this.agentThinking||l||w||S||y||A||this.treatActive||this.petting||this.desk.pad.enabled&&this.desk.pad.points.length>0||this.idleAct!==null&&["doze","yawn","stretch","groom","knead"].includes(this.idleAct.kind),q=R||this.privacyMode||!this.canActiveBreedKnit()||!!((ea=(Kn=this.activeCustomAdapter)==null?void 0:Kn.isActionBlockingKnit)!=null&&ea.call(Kn))||!!this.externalRenderHook;if(this.knittingActive&&q&&this.stopKnittingInternal(!1),!this.asleep&&!this.knittingActive&&!this.privacyMode&&!R){const p=!this.knittingPersisted.santaHatUnlocked,oe=this.knittingPersisted.enabled&&(p||!this.knittingFinishedThisIdle)&&!q;p&&oe&&B>L?this.beginKnittingSession():B>N&&(oe&&Math.random()<.35?this.beginKnittingSession():(this.asleep=!0,this.isCross=!1,this.idleAct=null,this.nextZ=e+.9))}if(this.knittingActive&&(this.knitPhase=(this.knitPhase+t*3.15)%(Math.PI*2),e>=this.knitNextGlanceAt&&(this.knitGlanceUntil=e+1.65,this.knitNextGlanceAt=e+11.5+Math.random()*6),!this.displaySleeping&&this.knitAmt>.45)){this.knittingSessionSec+=t;const p=this.knittingPersisted.santaHatUnlocked;this.knittingPersisted.totalSeconds=Math.min(In*99,this.knittingPersisted.totalSeconds+t*this.knittingTimeScale),!p&&this.knittingPersisted.totalSeconds>=In?this.triggerSantaHatUnlockCelebration():this.knittingPersisted.santaHatUnlocked&&this.knittingTimeScale===1&&this.knittingSessionSec>=this.knittingMaxSessionSec?(this.knittingFinishedThisIdle=!0,this.stopKnittingInternal(!1),this.asleep=!0,this.nextZ=e+.9):this.emitKnittingSnapshot("progress",!1)}const Z=this.knittingActive&&!q?1:0;this.knitAmt+=(Z-this.knitAmt)*Oe(Z?5.2:14,t),this.knitAmt<.002&&!Z&&(this.knitAmt=0);const X=this.knittingActive&&e<this.knitGlanceUntil?1:0;this.knitGlanceAmt+=(X-this.knitGlanceAmt)*Oe(X?6.5:4.5,t),this.knitGlanceAmt<.002&&!X&&(this.knitGlanceAmt=0);const ae=this.asleep&&!this.knittingActive&&!this.agentThinking&&!this.privacyMode&&!l&&!w?1:0;this.sleepAmt+=(ae-this.sleepAmt)*Oe(ae?1.5:6.5,t),this.sleepAmt<.002&&!ae&&(this.sleepAmt=0),this.privacyClose+=((this.privacyMode?1:0)-this.privacyClose)*Oe(14,t),this.petting&&e>this.petUntil&&(this.petting=!1,this.hadHeartyPet&&(this.petEndedAt=e));const Q=!_&&this.petting&&!this.privacyMode&&!this.isCross&&!l&&!y&&!w;this.pointerSamples=this.pointerSamples.filter(p=>e-p.t<=.22);const H=this.pointerSamples.reduce((p,oe)=>p+oe.dist,0)/.22;!this.asleep&&!this.privacyMode&&!this.isCross&&!l&&!y&&!w&&!A&&e-this.lastKey>.9&&this.pointerSamples.length>=4&&H>.92&&(this.curiousUntil=Math.max(this.curiousUntil,e+2.2));const ue=!this.asleep&&!this.privacyMode&&!this.isCross&&!l&&!y&&!w&&(e<this.curiousUntil||this.treatActive&&(this.treatPhase==="tracking"||this.treatPhase==="approach")),Ee=$(this.sCurious.step(ue?1:0,t),0,1);if(!_&&!this.privacyMode&&!this.asleep&&!l)if(this.isCross){this.annoy=Math.max(0,this.annoy-.18*t);const p=e-this.crossSince;(p>=4.5||p>3.2&&this.annoy<.26)&&(this.isCross=!1,this.annoy=0,this.crossCooldownUntil=e+8)}else e<this.crossCooldownUntil?this.annoy=0:(x>8.5&&this.pokeAnnoy((x-8.5)*.055*t),e-this.lastPoke>2.2&&(this.annoy=Math.max(0,this.annoy-.15*t)),this.annoy>=.62&&(this.isCross=!0,this.crossSince=e,this.crossHuffDir=this.cursorNdc.x>=0?-1:1,this.thumpPhase=0,this.curiousUntil=-100,this.idleAct=null));else this.isCross=!1,this.annoy=Math.max(0,this.annoy-.35*t);const V=$(this.sCross.step(this.isCross?1:0,t),0,1);if((_||this.agentThinking)&&(this.idleAct=null),this.idleAct&&e>this.idleAct.t0+this.idleAct.dur&&(this.idleAct=null),!_&&!this.agentThinking&&!this.idleAct&&!this.asleep&&!this.knittingActive&&!this.privacyMode&&!l&&!S&&!y&&!w&&!A&&!Q&&!this.treatActive&&!this.isCross&&!ue){const p=new Date().getHours(),oe=p>=23||p<5,le=this.embedded?13.5:oe?16:20.5,Fe=this.embedded?10:oe?11.5:14.5;if(this.hadHeartyPet&&e-this.petEndedAt>1.2&&e-this.petEndedAt<6)this.hadHeartyPet=!1,this.kneadPhase=0,this.idleAct={kind:"knead",t0:e,dur:3.8,side:1},this.nextIdleAct=e+5.6;else if(!this.dozeDoneThisIdle&&B>le&&B<N-1.5)this.dozeDoneThisIdle=!0,this.dozeJoltFired=!1,this.idleAct={kind:"doze",t0:e,dur:3.5,side:Math.random()<.5?-1:1},this.nextIdleAct=e+4.8;else if(!this.yawnDoneThisIdle&&B>Fe&&B<le)this.yawnDoneThisIdle=!0,this.idleAct={kind:"yawn",t0:e,dur:2.5,side:Math.random()<.5?-1:1},this.nextIdleAct=e+4.2;else if(e>=this.nextIdleAct&&B>2.6){const ze=B>7.5?["tilt","ear","slowBlink","look","tail","groom","groom","stretch","knead","yawn"]:["tilt","tilt","ear","slowBlink","look","tail"],je=ze[Math.floor(Math.random()*ze.length)],Qe={tilt:1.9,ear:.46,slowBlink:1.45,look:2.1,tail:1.1,doze:3.5,yawn:2.5,stretch:2.7,groom:3.4,knead:3.8};this.dozeJoltFired=!1,this.groomSparkleFired=!1,this.kneadPhase=0,this.idleAct={kind:je,t0:e,dur:Qe[je],side:Math.random()<.5?-1:1},this.nextIdleAct=e+Qe[je]+3.2+Math.random()*4.2}}const j=this.idleAct,se=j?$((e-j.t0)/j.dur,0,1):0,xe=j?De(0,.25,se)*(1-De(.7,1,se)):0;let Se=0,Ne=0,rt=0,Be=0,dt=0,at=0,$e=0,Ot=0,Rt=0,Qt=0,ft=0,ti=0;if(j&&j.kind==="doze")if(se<.54){const p=se/.54,oe=p<.42?Math.sin(p/.42*Math.PI)*.45:De(.38,1,p);Se=Math.min(.86,.25+oe*.65),Ne=oe,ti=j.side*.14*oe}else{this.dozeJoltFired||(this.dozeJoltFired=!0,this.sSquash.kick(-.62),this.sPitch.kick(-1.55),this.sEars.kick(2.4));const p=(se-.54)/.46;Se=p>.72?Math.sin((p-.72)/.28*Math.PI)*.75:0,Ne=-.18*(1-De(0,.35,p)),ti=-j.side*.12*Math.sin(Math.min(1,p/.55)*Math.PI)}else if(j&&j.kind==="yawn")rt=De(.06,.34,se)*(1-De(.68,.94,se)),se>.82&&se<.96&&(ti=Math.sin((se-.82)*58)*.09*(1-(se-.82)/.14));else if(j&&j.kind==="stretch")Be=De(.06,.28,se)*(1-De(.74,.96,se));else if(j&&j.kind==="groom"){if(dt=De(0,.14,se)*(1-De(.86,1,se)),se>=.12&&se<.44){const p=(se-.12)/.32*2,oe=Math.sin(p%1*Math.PI);at=oe,Qt=.16*oe,ft=j.side*.14}else if(se>=.44&&se<.84){const oe=(se-.44)/.4*2%1,le=Math.sin(De(.18,.78,oe)*Math.PI);j.side<0?$e=le:Ot=le,ft=j.side*(-.12+Math.sin(oe*Math.PI)*.18)}else if(se>=.84&&!this.groomSparkleFired){this.groomSparkleFired=!0,this.headMount.updateMatrixWorld(!1);for(const p of[0,1]){const oe=this.tmpFxPos.set(j.side*(.44+p*.14),.16-p*.16,.32).applyMatrix4(this.headMount.matrixWorld).clone();this.spawnFx("sparkle",oe,new U(j.side*.12,.26,.04),.22-p*.04,.65)}}}else j&&j.kind==="knead"&&(Rt=De(0,.14,se)*(1-De(.84,1,se)),this.kneadPhase+=t*4.4);this.dozeLidClose+=(Se-this.dozeLidClose)*Oe(12,t),this.dozeNod+=(Ne-this.dozeNod)*Oe(9,t),this.yawnAmt+=(rt-this.yawnAmt)*Oe(12,t),this.stretchAmt+=(Be-this.stretchAmt)*Oe(8,t),this.groomAmt+=(dt-this.groomAmt)*Oe(12,t),this.groomLickAmt+=(at-this.groomLickAmt)*Oe(18,t),this.groomEarPressL+=($e-this.groomEarPressL)*Oe(16,t),this.groomEarPressR+=(Ot-this.groomEarPressR)*Oe(16,t),this.kneadAmt+=(Rt-this.kneadAmt)*Oe(9,t);const Gt=(Q||this.chinAmt>.25||this.kneadAmt>.3)&&!this.privacyMode&&!this.isCross&&!l&&!y;this.squintAmt+=((Gt?1:0)-this.squintAmt)*Oe(y?32:12,t);const wt=this.isMousing(),jt=this.sDeskHop.step(0,t);(this.privacyClose>.01||this.privacyMode)&&this.desk.syncPrivacyLabel(((ta=this.currentSkin)==null?void 0:ta.id)==="dafeiyu");const Jt=((ia=this.currentSkin)==null?void 0:ia.id)==="naiwa"&&((na=(Zn=this.activeCustomAdapter)==null?void 0:Zn.isReady)==null?void 0:na.call(Zn))!==!1;this.desk.update(t,this.leftMouseDown,this.rightMouseDown,jt,this.privacyClose,wt);const k=Jt&&!!((sa=($n=this.activeCustomAdapter)==null?void 0:$n.syncDeskTransform)!=null&&sa.call($n,jt,c));Jt&&!k?(this.desk.deskGroup.scale.setScalar(.55),this.desk.deskGroup.position.set(0,.56+jt-c*1.65,-.04),this.desk.deskGroup.updateMatrixWorld(!0)):Jt||(this.desk.deskGroup.scale.x!==1&&this.desk.deskGroup.scale.setScalar(1),(this.desk.boardGroup.position.x!==.24||this.desk.boardGroup.position.y!==.015||this.desk.boardGroup.position.z!==1.08)&&this.desk.boardGroup.position.set(.24,.015,1.08),this.desk.deskGroup.position.set(0,jt-c*1.65,0)),this.desk.deskGroup.visible=c<.85,this.catShadow.visible=!Jt&&this.chromaKeyBg===null&&c<.35;const qt=e-this.lastKey<.65||this.paws.L.down||this.paws.R.down,st=this.paws.L.down&&(!this.paws.R.down||this.paws.L.t0>=this.paws.R.t0)?this.paws.L:this.paws.R.down?this.paws.R:null,We=1-c,bt=(this.lastKeySynthetic&&e-this.lastRealKey>.65?.42:1)*this.getSmallStageAtten(),Pe=this.desk.isGamepadActive()&&!this.asleep&&!this.privacyMode&&M<.12&&c<.25,Ve=wt&&!S&&M<.08&&!Pe&&!this.asleep&&!this.privacyMode?1:0,E=$(this.sMouseLean.step(Ve,t),0,1.15)*We*(1-M),g=this.agentThinking&&!this.privacyMode&&!this.treatActive&&!this.isCross&&!l&&!w&&!y&&!A&&!Q&&c<.05&&!S&&!qt&&!Pe&&!this.externalRenderHook;this.thinkAmt+=((g?1:0)-this.thinkAmt)*Oe(g?5.5:8.5,t),this.thinkAmt<.002&&!g&&(this.thinkAmt=0),this.thinkAmt>.005&&(this.thinkPhase=(this.thinkPhase+t*1.45)%(Math.PI*2));let F=0;if(M>.08)F=-this.scruffSwing*.19*M;else if(S)F=0;else if(Pe)F=$(this.gpStickX*.15,-.18,.18);else if(wt)F=-.3;else if(st&&st.keyId){const p=this.desk.keyTopWorld(st.keyId,this.tmpV1);F=$((p.x-.14)*.15,-.22,.22)*bt}else this.tailTap.reach>.1?F=.08*this.tailTap.reach*bt:this.kneadAmt>.05&&(F=Math.sin(this.kneadPhase)*.06*this.kneadAmt);const re=M>.1?-.04*M:S?0:Pe?.08+.07*this.excite:qt?.09+.08*this.excite:(wt?.04:0)+Ee*.07+this.stretchAmt*.16+this.kneadAmt*.06+(Q?-.05:0),ne=(this.sleepAmt*.2+(Q?.06:0)+this.dozeNod*.07-Ee*.04-this.yawnAmt*.06-this.stretchAmt*.12-M*.07)*We+(Q?.025*c:0)+Math.sin(e*2)*.014;this.bend.x=this.sShift.step(F*We,t)*We,this.bend.z=this.sHunch.step(re*We,t)*We,this.bend.squash=this.sSquash.step(ne,t),this.bend.bellySwell=(this.sleepAmt*.095-M*.16-this.stretchAmt*.05)*We;const fe=$(M*this.scruffSwing*.21,-.38,.38),me=.022*E,J=-.11*E,ee=$(fe+me,-.38,.38),ge=this.homePos.x+Math.sin(fe)*1.32+J,C=this.homePos.y+M*.08+(1-Math.cos(fe))*.55,te=this.homePos.z,Y=this.peekVisualEdge==="left"?-1:1,ve=-Y,he=this.camAnchor.y+.08,pe=this.homePos.z+.35;if(c>.004){this.camera.updateMatrixWorld(!1);const p=ji*this.catRoot.scale.y,oe=this.peekHover*.12,le=this.frustumEdgeX(Y,he,pe),Fe=Y*1.28,je=le+ve*(.34+oe)+Math.sin(Fe)*p,Qe=he-Math.cos(Fe)*p;this.catRoot.position.set(K(ge,je,c),K(C,Qe,c),K(te,pe,c)),this.catRoot.rotation.z=K(ee,Fe,c),this.catRoot.updateMatrixWorld(!0)}else this.catRoot.position.set(ge,C,te),this.catRoot.rotation.z=ee;const Le=$(this.scruffSwing,-1.6,1.6),Ye=Math.sin(me)*(1-M);this.catShadow.rotation.set(-Math.PI/2,0,-me*(1-M));for(const p of this.hindPaws)p.mesh.visible=c<.3,p.mesh.position.set(p.baseX*(1-M*.28)+M*Le*.04,p.baseY-M*.1-p.baseX*Ye+Math.abs(Le)*M*.015,p.baseZ+M*.05),p.mesh.rotation.x=M*.45,p.mesh.rotation.z=M*Le*.14-me*(1-M);const ce=(this.lastCursorRelX-.49)*2,ke=(.37-this.lastCursorRelY)*2,Xe=Math.hypot(ce,ke),be=Xe>1e-4?Math.tanh(Xe*1.15)/Xe:0,nt=ce*be,Ut=ke*be;let ai=nt,qi=Ut;if(this.eyeGazeMode==="screen"&&this.hasGlobalScreenCursor&&!this.embedded)if(this.screenGazeAnchor){const p=rc(this.lastMouseNX,this.lastMouseNY,this.screenGazeAnchor);ai=p.gx,qi=p.gyUp}else{const p=$((this.lastMouseNX-.5)*2,-1,1),oe=$((.5-this.lastMouseNY)*2,-1,1),le=Math.tanh(p*1.15),Fe=Math.tanh(oe*(oe>0?.82:1.05)),ze=Math.hypot(this.lastCursorRelX-.49,this.lastCursorRelY-.37),je=this.cursorOverCat?1:1-De(.38,.82,ze);ai=K(le,nt,je),qi=K(Fe,Ut,je)}const yn=e-this.cursorActiveAt<2.5;let zt=0,pt=-.03,vt=0,mt=0,Nt=0;if(this.privacyMode)pt=K(.09,.05,c),vt=.05*We;else if(this.treatActive&&this.treatPhase!=="idle"){const p=this.treatPos.x-this.treatMouthWorld.x,oe=this.treatPos.y-this.treatMouthWorld.y,le=Math.tanh(p*1.35),Fe=Math.tanh(oe*1.45);if(this.treatPhase==="licking"){const ze=Math.sin(this.treatLickPhase)*.068;zt=$(le*.16,-.22,.22),pt=.06+ze,vt=Math.sin(this.treatLickPhase*.5)*.09,mt=$(le*.6,-.6,.6),Nt=-.35}else this.treatPhase==="afterglow"?(zt=Math.sin(this.treatLickPhase*.5)*.11,pt=-.05,vt=Math.sin(this.treatLickPhase*.45)*.12,mt=0,Nt=0):(zt=$(le*.34,-.38,.38),pt=$(-.04-Fe*.22,-.28,.2),vt=$(le*.16,-.2,.2),mt=$(le*1.02,-1,1),Nt=$(Fe*.95,-1,1))}else if(this.asleep)pt=.16,vt=.08;else if(M>.15)pt=-.08,vt=-this.scruffSwing*.1*M,mt=$(this.scruffSwing*.45,-.75,.75),Nt=.15;else if(this.chinAmt>.2)this.rub+=t*3.6,pt=-.22*this.chinAmt,vt=Math.sin(this.rub)*.11*this.chinAmt;else if(Q)this.rub+=t*4.5,zt=this.petX*.16,pt=-.1,vt=Math.sin(this.rub)*.14;else if(Pe&&(this.gpInputLive||e-this.lastGamepadInput<2.2))zt=$(this.gpStickX*.16,-.2,.2),pt=.05-this.gpStickY*.06,vt=$(this.gpStickX*.11,-.14,.14),mt=$(this.gpStickX*.62,-.72,.72),Nt=$(-.34+this.gpStickY*.22,-.68,.25);else if(yn&&(ue||e-this.lastKey>.65))zt=ai*(.2+Ee*.14),pt=-.04-qi*.14,vt=ai*(.05+Ee*.13),mt=ai,Nt=qi;else if(st&&st.keyId){const p=this.desk.keyTopWorld(st.keyId,this.tmpV1),oe=$((p.x-.12)*.42,-1,1);zt=oe*.18*bt,pt=.04,vt=oe*.07*bt,mt=oe*.68,Nt=-.52}if(j){if(j.kind==="tilt"&&(vt+=j.side*.19*xe),j.kind==="look"&&(zt+=j.side*.22*xe,mt=K(mt,j.side*.85,xe)),j.kind==="doze"&&(pt+=this.dozeNod*.3,vt+=ti,se>=.54)){const p=(se-.54)/.46;mt=Math.sin(Math.min(1,p/.65)*Math.PI*2)*.78,Nt=.12}j.kind==="yawn"&&(pt-=this.yawnAmt*.22,vt+=ti),j.kind==="stretch"&&(pt-=this.stretchAmt*.16),j.kind==="groom"&&(pt+=Qt,vt+=ft),j.kind==="knead"&&(pt+=.06*this.kneadAmt,vt+=Math.sin(this.kneadPhase)*.08*this.kneadAmt)}if(this.tailGlanceAmt>.05&&(zt=K(zt,.3,this.tailGlanceAmt*.82),mt=K(mt,.9,this.tailGlanceAmt*.85),Nt=K(Nt,-.32,this.tailGlanceAmt*.6)),V>.05&&(zt=K(zt,this.crossHuffDir*.2,V*.65),mt=K(mt,this.crossHuffDir*.72,V*.65)),this.tailYowlAmt>.02&&(pt-=this.tailYowlAmt*.1),this.knitAmt>.02){const p=this.knitAmt*(1-this.knitGlanceAmt);if(pt=K(pt,.155+Math.sin(this.knitPhase)*.024,p),vt=K(vt,Math.sin(this.knitPhase*.5)*.055,p),zt=K(zt,Math.sin(this.knitPhase*.25)*.045,p),mt=K(mt,Math.sin(this.knitPhase*.5)*.14,p*.85),Nt=K(Nt,-.62,p*.88),this.knitGlanceAmt>.02){const oe=this.knitAmt*this.knitGlanceAmt;pt=K(pt,-.05,oe*.72),vt=K(vt,.06,oe*.5),Nt=K(Nt,.14,oe*.75)}}if(this.thinkAmt>.005){const p=this.thinkAmt;vt+=(.11+Math.sin(this.thinkPhase)*.032)*p,pt+=-.08*p,zt+=(-.1+Math.sin(this.thinkPhase*.5)*.06)*p,mt=K(mt,-.4+Math.sin(this.thinkPhase*.5)*.2,p*.82),Nt=K(Nt,.38,p*.82)}const Ki=e-this.wakeAt,Wn=Ki>=0&&Ki<.55?Math.sin(Ki*36)*.2*(1-Ki/.55):0,Di=P*(1-M*.55);Di>.01&&(vt+=Math.sin(this.dizzyWobblePhase)*.2*Di,zt+=Math.cos(this.dizzyWobblePhase*.5)*.14*Di,pt+=(-.04+Math.sin(this.dizzyWobblePhase*2)*.05)*Di);const Zi=this.dizzyUntil-e,Xn=!l&&P>.12&&Zi>0&&Zi<.42?Math.sin((1-Zi/.42)*Math.PI*6)*.24*(Zi/.42):0;if(this.headRot.pitch=this.sPitch.step(pt,t),this.headRot.yaw=this.sYaw.step(zt,t),this.headRot.roll=this.sRoll.step(vt,t)+Wn+this.boopShake+Xn,this.deformCatBody(),this.placeHeadAndCollar(t),this.santaHat3d){const p=!!(this.activeCustomAdapter&&((oa=(aa=this.activeCustomAdapter).isReady)==null?void 0:oa.call(aa))!==!1&&((ca=(la=(ra=this.activeCustomAdapter).getAccessoryFit)==null?void 0:la.call(ra))!=null&&ca.allowedSlots.includes("headTop"))),oe=(!Qi((ha=this.currentSkin)==null?void 0:ha.id)||p)&&this.knittingPersisted.santaHatUnlocked&&this.knittingPersisted.wearSantaHat&&!this.crownVisible;this.santaHat3d.update({dt:t,visible:oe,headsetOn:this.headsetOn,contour:this.currentContour,headRoll:this.headRot.roll,headPitch:this.headRot.pitch,headYaw:this.headRot.yaw,squash:this.bend.squash,scruffSwing:Le,renderStyle:this.renderStyle,customMount:p})}(!this.externalRenderHook||this.privacyMode||this.treatActive)&&this.updateNameTag3D(t);const Bi=this.tailYowlAmt,Pn=Math.max(this.yawnAmt,Bi);if(Pn>.04){const p=Math.min(1,Pn);if(Bi>this.yawnAmt){this.yawnGroup.visible=!1,this.yowlGroup.visible=!0;const Fe=(.48+.54*p)*this.tailYowlWidth,ze=.16+.86*p;this.yowlGroup.scale.set(Fe,ze,1)}else this.yowlGroup.visible=!1,this.yawnGroup.visible=!0,this.yawnGroup.scale.set(.45+.55*p,.14+.86*p,1);const le=this.mouthEnabled&&Pn<.09;this.mouthTube.mesh.visible=le,this.blepMesh.visible=le&&this.currentContour.mouthShape==="blep"}else this.yawnGroup.visible=!1,this.yowlGroup.visible=!1,this.mouthTube.mesh.visible=this.mouthEnabled,this.blepMesh.visible=this.mouthEnabled&&this.currentContour.mouthShape==="blep";const cn=this.treatPhase==="licking"?.52+.48*Math.sin(this.treatLickPhase):0,Yn=this.treatPhase==="afterglow"?Math.max(0,Math.sin(this.treatLickPhase))*.72:0,Rn=Math.max(cn*this.treatLickAmt,Yn);if(this.groomLickAmt>.08||Rn>.08){this.lickTongueMesh.visible=!0;const p=this.surfaceZ(0,-.112)+.032;if(Rn>=this.groomLickAmt){const oe=.58+.62*Math.min(1,Rn),le=this.treatPhase==="afterglow"?Math.sin(this.treatLickPhase*.5)*.036:0,Fe=this.treatPhase==="licking"?-.106-cn*.034:-.106,ze=this.treatPhase==="licking"?p+.014+cn*.022:p+.012;this.lickTongueMesh.position.set(le,Fe,ze),this.lickTongueMesh.scale.set(.95*oe,1.24*oe,1)}else{const oe=.4+.65*Math.min(1,this.groomLickAmt);this.lickTongueMesh.position.set(0,-.112,p),this.lickTongueMesh.scale.set(.88*oe,1.08*oe,1)}}else this.lickTongueMesh.visible=!1;if(this.noseMesh){const p=this.treatPhase==="approach"?Math.sin(this.treatSniffPhase)*.011:this.treatPhase==="licking"?Math.sin(this.treatLickPhase)*.008:0;this.noseMesh.position.y=this.noseBaseY+this.boopCrossEye*.018+Math.max(this.yawnAmt,this.tailYowlAmt*.85)*.014+p}const Cn=$(this.sHeadset.step(this.headsetOn?1:0,t),0,1.18);if(Cn>.015){this.headsetGroup.visible=!0;const p=Math.min(1,Cn),oe=(1-p)*.42,le=K(.84,1,p)+Math.max(0,Cn-1)*.14;this.headsetGroup.position.set(0,oe,0),this.headsetGroup.scale.setScalar(le);const Fe=.5+.5*Math.sin(e*2.3+this.excite*2),ze=.88+.12*Math.sin(e*5.2)+this.excite*.16,je=$(K(.83,.24,Fe*.58)*ze,0,1),Qe=$(K(.96,.95,Fe*.58)*ze,0,1),Lt=$(K(.24,.92,Fe*.58)*ze,0,1);this.headsetLedMat.color.setRGB(je,Qe,Lt);const Zt=.78+.22*Math.sin(e*3.8);this.headsetMicLedMat.color.setRGB(.22*Zt,.97*Zt,.82*Zt)}else this.headsetGroup.visible=!1;const Ms=this.sGazeX.step(mt,t),qn=this.sGazeY.step(Nt,t),v=.12*this.excite*(1-V)+.16*Ee+.08*this.thinkAmt+.14*c*(.4+.6*this.peekHover)*(1-this.privacyClose)+(this.treatActive&&(this.treatPhase==="tracking"||this.treatPhase==="approach")?.16:0)-.2*this.treatBlissAmt-.34*this.treatImpatientAmt-(Q?.15:0)-.56*V-.22*M-.28*P-.24*this.yawnAmt-.2*this.stretchAmt-.1*this.sleepAmt,D=this.sEars.step(v,t),W=j&&j.kind==="ear"?Math.sin(se*Math.PI*2)*.22:0,O=this.currentContour.earShape==="floppy",G=this.currentContour.earShape==="folded";for(const p of this.ears){const oe=j&&j.kind==="ear"&&j.side===p.s?W:0,le=p.s<0?this.groomEarPressL:this.groomEarPressR,Fe=V*.56+M*.16+le*.52,ze=this.thinkAmt>.005?this.thinkAmt*(p.s>0?.055+Math.sin(this.thinkPhase*1.5)*.024:-.032+Math.cos(this.thinkPhase)*.016):0;O?(p.group.rotation.z=-p.s*(p.tilt-Fe*.25-D*.24+oe*.75-ze*.55),p.group.rotation.x=-.02+V*.08+Ee*.06+.03*this.thinkAmt,p.group.position.set(p.s*(this.earMountX+V*.03),this.earMountY-V*.02-le*.02,this.earMountZ)):G?(p.group.rotation.z=-p.s*(p.tilt+Fe*.26-D*.14+oe*.55-ze*.6),p.group.rotation.x=V*.06-this.yawnAmt*.04+Ee*.05+.03*this.thinkAmt,p.group.position.set(p.s*(this.earMountX+V*.02),this.earMountY-V*.015-le*.015,this.earMountZ)):(p.group.rotation.z=-p.s*(p.tilt+Fe-D*.28+oe-ze),p.group.rotation.x=-.06-V*.14-this.yawnAmt*.16+Ee*.1+.04*this.thinkAmt,p.group.position.set(p.s*(this.earMountX+V*.06+M*.02),this.earMountY-V*.045-le*.035,this.earMountZ))}(ue||l||y||w)&&e>this.nextBlink-.25&&(this.nextBlink=e+.65);let de=0;if(e>=this.nextBlink){const p=e-this.nextBlink;p<.14?de=Math.sin(p/.14*Math.PI):this.nextBlink=e+2.8+Math.random()*3.8}j&&j.kind==="slowBlink"&&(de=Math.max(de,Math.sin(se*Math.PI)));const Re=this.dozeLidClose,_e=Math.min(1,this.yawnAmt*1.45),we=Math.min(1,this.stretchAmt*1.25),Ie=Math.min(.85,this.groomAmt*.95),He=y||P>.05,qe=this.sleepAmt>.45||this.privacyClose>.45,ye=!qe&&!He&&(_e>.48||we>.52||this.treatBlissAmt>.36||this.chinAmt>.36&&de<.3),Ke=!qe&&!He&&!ye&&(this.squintAmt>.38||Ie>.48)&&de<.3,Tt=!qe&&!He&&!ye&&!Ke&&de>.58,lt=!qe&&!ye&&!Ke&&!Tt,ct=this.currentContour.blushAlways?.38:0,Vt=Math.max(ct,this.treatBlissAmt*.66,this.privacyClose>.25?.46*this.privacyClose:this.chinAmt>.22?.58:Q?.46:P>.15?.42*P:this.kneadAmt>.25?.36:this.knitAmt>.25?.24*this.knitAmt:0);this.blushMat.opacity+=(Vt-this.blushMat.opacity)*Oe(8,t),this.blushMat.opacity<.004&&Vt===0&&(this.blushMat.opacity=0);const Ce=this.blushMat.opacity>.004;((da=this.currentSkin)==null?void 0:da.id)!=="naiwa"&&!this.privacyMode&&!l&&!w?this.treatPhase==="licking"?Bt.setPurrIntensity(.76,"normal"):this.chinAmt>.25?Bt.setPurrIntensity(this.chinAmt,"chin"):Q?Bt.setPurrIntensity(.85,"normal"):this.kneadAmt>.25?Bt.setPurrIntensity(this.kneadAmt*.72,"knead"):Bt.setPurrIntensity(0):Bt.setPurrIntensity(0);const Ct=this.currentPalette,tt=Math.max(Ee,M*.75,this.boopCrossEye*.65),pi=(Ct==null?void 0:Ct.eyeCatchlightStyle)??(Ct!=null&&Ct.eyeCatchlight?"double":"none"),Kt=pi!=="none"?1+tt*.2:Math.min(1.16,tt*1.25),hn=pi==="star"?3:pi==="single"?1:pi==="none"?0:2;for(const p of this.eyes)if(p.blush.visible=Ce,p.mesh.visible=lt,p.closedArc.visible=qe||Tt,p.happyArc.visible=ye,p.squintSlit.visible=Ke,lt){const oe=this.knitAmt*(1-this.knitGlanceAmt)*.24,le=P>.05?0:Math.max(de*.8,Re*.86,oe,Math.min(.88,this.privacyClose*1.85)),Fe=this.currentContour.eyeScale,ze=this.currentContour.eyeAspect,je=.156*Fe*(1+Ee*.06+M*.09+P*.05),Qe=Math.max(.018,.136*Fe*ze*(1+Ee*.09+M*.13+P*.08)*(1-le)),Lt=1-this.boopCrossEye*.26,Zt=this.currentContour.pupilScale*Fe,ei=this.currentContour.pupilShape;let ci,hi;if(ei==="round"){const Ui=(.11+Ee*.012+M*.01+this.excite*.004)*Zt*(1-V*.16)*Lt,mn=Math.max(.028,Math.min(je-.01,Qe-.007)),Ge=$(Ui,.028,mn);ci=Ge,hi=Ge}else if(ei==="slit")ci=$((.03+Ee*.048+M*.04+this.excite*.004)*Zt*(1-V*.35)*Lt,.016,je-.018),hi=$((.104+Ee*.016+M*.018)*Zt*ze*Lt,.036,Qe-.006);else if(ei==="dot"){const Ui=(.04+Ee*.018+M*.016)*Zt*Lt;ci=$(Ui,.018,je-.018),hi=$(Ui,.018,Qe-.008)}else ci=$((.064+Ee*.048+M*.036+this.excite*.008)*Zt*(1-V*.32)*Lt,.026,je-.018),hi=$((.094+Ee*.02+M*.022)*Zt*ze*(1-V*.08)*Lt,.034,Qe-.008);const Ii=Math.max(ei==="round"?.014:.02,je-ci-(ei==="round"?.01:.012)),Hi=Math.max(ei==="round"?.008:.014,Qe-hi-(ei==="round"?.006:.008)),fn=K(Ms,-p.s*1,this.boopCrossEye),zi=K(qn,-.5,this.boopCrossEye),Dn=$(fn*Ii,-Ii,Ii),pn=$(zi*Hi,-Hi,Hi);p.mat.uniforms.uScale.value.set(je/this.eyePatchRx,Qe/this.eyePatchRy),p.mat.uniforms.uTilt.value=p.s*-((.06+.06*(qt?1:0))*(1-M*.8)+this.currentContour.eyeTilt),p.mat.uniforms.uPupilCenter.value.set(Dn/je,pn/Qe),p.mat.uniforms.uPupilRad.value.set(ci/je,hi/Qe),p.mat.uniforms.uCross.value=P>.2?0:Math.max(V,this.tailGlanceAmt*.42,this.treatImpatientAmt*.62),p.mat.uniforms.uCurious.value=Math.max(Ee,M*.55),p.mat.uniforms.uDizzy.value=P,p.mat.uniforms.uDizzyPhase.value=this.dizzyPhase,p.mat.uniforms.uShineAmt.value=Kt,p.mat.uniforms.uCatchlightStyle.value=hn}let Si=0,Ai=0;if(V>.08&&this.tailTap.reach<.25){const p=this.thumpPhase;this.thumpPhase+=t*2.55;const oe=Math.floor(this.thumpPhase),le=this.thumpPhase-oe,Fe=oe%4===3;Fe||(Si=le<.58?De(0,.58,le):le<.72?1-((le-.58)/.14)**2:0),Ai=Math.sin(this.thumpPhase*Math.PI*.5);const ze=oe+.72;!Fe&&this.isCross&&p<ze&&this.thumpPhase>=ze&&this.spawnSlamFx()}this.thumpLift+=(Si-this.thumpLift)*Oe(38,t),this.thumpLash+=(Ai-this.thumpLash)*Oe(18,t);const Je=this.treatActive?this.treatPhase==="licking"?2.1:1.75:0,Wt=(K(1,2.5,this.excite)+Je)*(1-.75*this.sleepAmt);this.tailPhase=(this.tailPhase+t*Wt)%(Math.PI*200);const oi=(1-.7*this.sleepAmt)*(1+.42*Ee+(this.treatActive?.55:0))+(j&&j.kind==="tail"?1.35*xe:0),St=this.tmpTailAttached,kt=this.tmpTailLoose,Ft=this.tmpTailScratch;this.catRoot.updateMatrixWorld(!1);const dn=this.tailStyle==="plume"?this.tailPlumeRestPts:this.tailRestPts;for(let p=0;p<dn.length;p++){const oe=p/(dn.length-1),le=this.tailCurve.points[p].lerpVectors(dn[p],this.tailSleepPts[p],this.sleepAmt);this.stretchAmt>.01&&(Ft.copy(this.tailStretchPts[p]),Ft.x+=Math.sin(e*18)*.05*oe*this.stretchAmt,le.lerp(Ft,this.stretchAmt)),M>.01&&(Ft.copy(this.tailScruffPts[p]),Ft.x+=this.scruffSwing*.48*oe*M,le.lerp(Ft,M)),this.tailRecoil>.01&&le.lerp(this.tailRecoilPts[p],Math.min(1,this.tailRecoil)),V>.01&&(Ft.copy(this.tailThumpPts[p]),Ft.y+=this.thumpLift*1.02*oe**1.4,Ft.x-=this.thumpLift*.18*oe**2,Ft.z+=this.thumpLash*.34*oe**1.5,le.lerp(Ft,V)),le.x+=Math.sin(this.tailPhase*1.5+p*.68)*.045*oe*oi,le.y+=Math.sin(this.tailPhase*1.25+p*.85)*.05*oe*oe*oi,this.attachLocal(le,St),kt.copy(le).add(this.catRoot.position),le.lerpVectors(St,kt,De(.1,.7,oe))}let Ln=!1;if(Pe?(Ln=this.desk.gamepadLimbTargets(this.tmpGpL,this.tmpGpR,this.tmpGpTail).tailActive,Ln&&(this.gpTailHasPos?this.gpTailTipSmooth.lerp(this.tmpGpTail,Oe(26,t)):(this.gpTailTipSmooth.copy(this.tmpGpTail),this.gpTailHasPos=!0))):this.gpTailHasPos=!1,this.gpTailReach+=((Ln?1:0)-this.gpTailReach)*Oe(Ln?22:9,t),this.gpTailReach<.004&&!Ln&&(this.gpTailReach=0,this.gpTailHasPos=!1),this.gpTailReach>.01&&this.gpTailHasPos){const p=this.gpTailTipSmooth,oe=this.tailCurve.points[0],le=p.z>this.homePos.z+1.24,Fe=Math.max(oe.x+.44,p.x+.44,.84),ze=le?Math.max(p.z-.14,1.05):Math.max(p.z-.06,.78),je=le?Math.max(.3,p.y+.16):Math.max(.48,p.y+.28);this.tmpTailPath[0].set(oe.x+.42,.26,K(oe.z,ze,.42)),this.tmpTailPath[1].set(Fe,le?.28:.38,K(oe.z,ze,.85)),this.tmpTailPath[2].set(K(Fe,p.x,.42),je,le?p.z+.14:p.z+.06),this.tmpTailPath[3].set(K(Fe,p.x,.78),le?p.y+.1:p.y+.18,p.z+.04);for(let Qe=1;Qe<this.tailCurve.points.length;Qe++){const Lt=Qe-1<4?this.tmpTailPath[Qe-1]:p;this.tailCurve.points[Qe].lerp(Lt,this.gpTailReach)}}else if(this.tailTap.reach>.01&&this.tailTap.keyId){const p=this.desk.tailKeyTopWorld(this.tailTap.keyId,this.tailTap.tip);p.y+=this.tailTap.hover+.072;const oe=this.tailCurve.points[0];this.tmpTailPath[0].set(oe.x+.28,.28,oe.z+.18),this.tmpTailPath[1].set(p.x+.22,.3,K(oe.z,p.z,.5)),this.tmpTailPath[2].set(p.x+.16,.32,p.z-.08),this.tmpTailPath[3].set(p.x+.08,K(.32,p.y+.02,.5),p.z-.02);for(let le=1;le<this.tailCurve.points.length;le++){const Fe=le-1<4?this.tmpTailPath[le-1]:p;this.tailCurve.points[le].lerp(Fe,this.tailTap.reach)}}const xs=this.tailTap.down||e-this.tailTap.landAt<.28;this.tailTap.reach+=((xs?1:0)-this.tailTap.reach)*Oe(xs?24:9,t);const Ar=this.tailTap.down?0:.095;this.tailTap.hover+=(Ar-this.tailTap.hover)*Oe(34,t);const bs=!this.tailHidden&&c<.5&&!(this.activeCustomAdapter&&((fa=(ua=this.activeCustomAdapter).isReady)==null?void 0:fa.call(ua))!==!1);this.tailLimb.fill.mesh.visible=bs;for(const p of this.tailLimb.caps)p.visible=bs;bs&&this.tailLimb.update((p,oe)=>this.tailCurve.getPoint(p,oe),p=>this.tailRadiusAt(p)),this.headMount.updateMatrixWorld(!1);const Et=De(.05,.92,this.privacyClose)*We,Qs=(p,oe)=>{var pn,Ui,mn;const le=this.privacyClose>.05&&c<.25,Fe=!le&&M<.12&&c<.25&&this.treatActive&&(this.treatPhase==="licking"||this.treatPhase==="impatient"||this.treatPhase==="approach"||this.treatPhase==="tracking"),ze=!le&&!Fe&&!Pe&&oe&&wt&&M<.12&&c<.25,je=!le&&!Fe&&!Pe&&!!(p.keyId&&(p.down||e-p.t0<.52))&&!this.asleep&&!this.privacyMode&&M<.12&&c<.25,Qe=!le&&M>.14&&!this.privacyMode,Lt=!le&&!Qe&&c>.22,Zt=!le&&!Fe&&!Qe&&!Lt&&!je&&j!==null&&j.kind==="groom"&&(j.side<0&&oe||j.side>0&&!oe)&&this.groomAmt>.08,ei=!le&&!Fe&&!Qe&&!Lt&&!Zt&&Pe,ci=!le&&!Fe&&!Qe&&!Lt&&!je&&!ze&&!ei&&this.stretchAmt>.1,hi=!le&&!Fe&&!Qe&&!Lt&&!je&&!ze&&!ei&&this.kneadAmt>.1,Ii=!le&&!Fe&&!Qe&&!Lt&&!je&&!ze&&!ei&&!Zt&&!ci&&!hi&&this.knitAmt>.06,Hi=!oe&&g&&!le&&!Fe&&!Qe&&!Lt&&!je&&!ze&&!ei&&!Zt&&!ci&&!hi&&!Ii&&this.thinkAmt>.08,fn=!le&&!Fe&&!ze&&!je&&!Qe&&!Lt&&!Zt&&!ei&&!ci&&!hi&&!Ii&&!Hi?1:0;p.tuckWeight+=(fn-p.tuckWeight)*Oe(fn?6.5:20,t);const zi=this.currentContour.bodyChubbiness;this.tmpPawLocal.set(p.side*.24*zi,.16-this.sleepAmt*.06,.56*zi);const Dn=this.attachLocal(this.tmpPawLocal,this.tmpV3);if(le){const Ge=this.currentContour.eyeSpacing,gt=this.currentContour.eyeOffsetY,Dt=p.side*.236*Ge,yt=.098-gt*.085,wi=this.surfaceZ(Dt,yt)+.096,It=$(1-(e-this.privacyTypingAt)/.28,0,1),$i=Math.sin(It*Math.PI)*.02;this.tmpV1.set(Dt-p.side*$i*.35,yt+$i,wi+$i*.25),this.tmpV1.applyMatrix4(this.headMount.matrixWorld),p.pos.lerp(this.tmpV1,Oe(20,t)),p.spring.x.copy(p.pos),p.spring.v.set(0,0,0),p.last.copy(p.pos);return}if(Fe){if(this.treatPhase==="licking"){const yt=oe?this.treatGripL:this.treatGripR;p.pos.lerp(yt,Oe(18,t)),p.spring.x.copy(p.pos),p.spring.v.set(0,0,0),p.last.copy(p.pos);return}if(this.treatPhase==="impatient"&&(this.treatSwatSide<0&&oe||this.treatSwatSide>0&&!oe)){const yt=$(1-(this.treatSwatUntil-e)/.95,0,1),wi=Math.sin(yt*Math.PI*2)*(1-yt*.35);this.tmpV1.set(K(this.homePos.x+p.side*.34,this.treatPos.x-p.side*.04,Math.max(0,wi)),K(.42,this.treatPos.y-.04,Math.abs(wi)),K(this.homePos.z+.62,this.treatPos.z+.05,Math.abs(wi))),p.pos.lerp(this.tmpV1,Oe(28,t)),p.spring.x.copy(p.pos),p.spring.v.set(0,0,0),p.last.copy(p.pos);return}const Ge=this.treatPawBouncePhase+(oe?0:Math.PI),gt=Math.max(0,Math.sin(Ge)),Dt=this.treatPhase==="approach"?.14:.07;this.tmpV1.set(this.homePos.x+p.side*.3,.24+gt*Dt,this.homePos.z+.68+(this.treatPhase==="approach"?.08:0)),p.pos.copy(p.spring.step(this.tmpV1,t)),p.last.copy(p.pos);return}if(ei){const Ge=oe?this.tmpGpL:this.tmpGpR;p.pos.lerp(Ge,Oe(32,t)),p.spring.x.copy(p.pos),p.spring.v.set(0,0,0),p.last.copy(p.pos);return}if(Qe){const Ge=Le*.045+Math.sin(e*5.2+p.side*.7)*.02,gt=Math.abs(Le)*.016+Math.cos(e*4.6+p.side)*.012;this.tmpPawLocal.set(p.side*.29*zi+Ge,.44-M*.06+gt,.62*zi);const Dt=this.attachLocal(this.tmpPawLocal,this.tmpV1);p.pos.copy(p.spring.step(Dt,t)),p.last.copy(p.pos);return}if(Lt){const Ge=this.peekVisualEdge==="left"?p.side<0:p.side>0,gt=Math.sin(e*2.4+(Ge?0:Math.PI))*.008,Dt=he+(Ge?.64:-.55)+gt,yt=pe+.34,wi=this.frustumEdgeX(Y,Dt,yt);this.tmpV1.set(wi+ve*.055,Dt,yt),p.pos.copy(p.spring.step(this.tmpV1,t)),p.last.copy(p.pos);return}if(Zt&&j){const Ge=p.side;if(se<.44){const gt=se>.12?Math.sin((se-.12)/.32*2%1*Math.PI):0;this.tmpV1.set(Ge*.16,-.11+gt*.06,.56)}else{const Dt=Math.min(1.999,(se-.44)/.4*2)%1;if(Dt<.35){const yt=Dt/.35;this.tmpV1.set(Ge*K(.16,.44,yt),K(-.1,.36,yt),K(.56,.38,yt))}else{const yt=(Dt-.35)/.65;this.tmpV1.set(Ge*K(.44,.24,yt),K(.36,-.06,yt),K(.38,.56,yt))}}this.tmpV1.applyMatrix4(this.headMount.matrixWorld),p.pos.copy(p.spring.step(this.tmpV1,t)),p.last.copy(p.pos);return}if(ci){const Ge=this.stretchAmt;this.tmpV1.set(this.homePos.x+p.side*(.28+Ge*.26),.18+(1-Ge)*.06,this.homePos.z+.54+Ge*.62),p.pos.copy(p.spring.step(this.tmpV1,t)),p.last.copy(p.pos);return}if(hi){const Ge=this.kneadPhase+(oe?0:Math.PI),gt=Math.max(0,Math.sin(Ge)),Dt=Math.max(0,-Math.sin(Ge));this.tmpV1.set(this.homePos.x+p.side*.3,.19+gt*.14-Dt*.03,this.homePos.z+.86),p.pos.copy(p.spring.step(this.tmpV1,t)),p.last.copy(p.pos);return}if(Ii){const Ge=this.knitPhase,gt=Math.sin(Ge*2)*.012;((pn=this.currentSkin)==null?void 0:pn.id)==="naiwa"&&!!(this.activeCustomAdapter&&((mn=(Ui=this.activeCustomAdapter).isReady)==null?void 0:mn.call(Ui))!==!1)?oe?this.tmpV1.set(this.homePos.x-.27+Math.cos(Ge)*.014,.88+Math.sin(Ge)*.015+gt*.45,this.homePos.z+.84):this.tmpV1.set(this.homePos.x+.27-Math.sin(Ge)*.042,.9+Math.cos(Ge)*.034+gt,this.homePos.z+.86+Math.sin(Ge)*.026):oe?this.tmpV1.set(this.homePos.x-.26+Math.cos(Ge)*.014,.57+Math.sin(Ge)*.014+gt*.4,this.homePos.z+.77):this.tmpV1.set(this.homePos.x+.26-Math.sin(Ge)*.04,.59+Math.cos(Ge)*.032+gt,this.homePos.z+.79+Math.sin(Ge)*.024),p.pos.lerp(this.tmpV1,Oe(18,t)),p.spring.x.copy(p.pos),p.spring.v.set(0,0,0),p.last.copy(p.pos);return}if(Hi){const Ge=Math.sin(this.thinkPhase*2)*.01,gt=.24,Dt=-.15,yt=this.surfaceZ(gt,Dt)+.115;this.tmpV1.set(gt,Dt+Ge,yt).applyMatrix4(this.headMount.matrixWorld),p.pos.copy(p.spring.step(this.tmpV1,t)),p.last.copy(p.pos);return}if(ze){const Ge=this.desk.mouseTopWorld(this.tmpV1);p.pos.copy(p.spring.step(Ge,t)),p.last.copy(p.pos);return}if(je&&p.keyId){const Ge=this.desk.pawKeyTopWorld(p.keyId,p.side,this.tmpV1);if(p.down){const gt=$((e-p.t0)/p.dur,0,1);p.pos.lerpVectors(p.from,Ge,De(0,1,gt)),p.pos.y+=Math.sin(gt*Math.PI)*.22,p.spring.x.copy(p.pos),p.spring.v.set(0,0,0)}else{const gt=this.tmpV2.set(Ge.x,Ge.y+.14,Ge.z-.05);p.pos.copy(p.spring.step(gt,t))}p.last.copy(p.pos);return}p.pos.copy(p.spring.step(Dn,t)),p.last.copy(p.pos)};Qs(this.paws.L,!0),Qs(this.paws.R,!1);const ii=M*We,un=this.currentContour.bodyChubbiness;for(const p of this.arms){const oe=p.s<0?this.paws.L:this.paws.R,le=oe.tuckWeight,Fe=p.s<0&&wt;p.mouseBlend+=((Fe?1:0)-p.mouseBlend)*Oe(14,t);const ze=p.mouseBlend;p.shoulderLocal.set(p.s*K(K(.4,.42,ze),.35,le)*un,K(K(.82,.8,ze),.86,le),K(K(.32,.28,ze),.38,le)*un),this.attachLocal(p.shoulderLocal,p.shoulder),p.hand.copy(oe.pos);const je=p.shoulder.distanceTo(p.hand),Qe=.78,Lt=$(Math.pow(Qe/Math.max(je,Qe),.28),.82,1),Zt=(1-le*.85)*(1-ii*.86),ei=K(.2,.05,$((je-.85)/.85,0,1))*(1-le*.65)*(1-ii*.85)*We,ci=K(K(.065*Zt,.16,Et),.04,ze*(1-Et)),hi=(-.05-.05*ii)*(1-Et)-.04*Et+ei*.3*(1-Et),Ii=K(K(.16,.11,ze)*(1-ii*.5)+.08*ii,.16,Et);this.tmpArmOff.set(p.s*K(ci,.055*un,le)*We,K(hi,-.02,le)*We,K(Ii,.105*un,le)*We),p.c1.copy(p.shoulder).lerp(p.hand,.36).add(this.tmpArmOff);const Hi=K(K(.035*(1-ii*.85),.09,Et),.02,ze*(1-Et)),fn=(ei*.8-.02*ii)*(1-Et)-.07*Et,zi=K(K(.1,.08,ze)*(1-ii*.45)+.06*ii,.06,Et);if(this.tmpArmOff.set(p.s*K(Hi,.022*un,le)*We,K(fn,-.02,le)*We,K(zi,.082*un,le)*We),p.c2.copy(p.shoulder).lerp(p.hand,.72).add(this.tmpArmOff),c>.004){const It=this.frustumEdgeX(Y,p.hand.y,p.hand.z);this.tmpPeekC1.set(It+Y*.34,p.hand.y,p.hand.z-.02),this.tmpPeekC2.set(It+Y*.12,p.hand.y,p.hand.z),p.c1.lerp(this.tmpPeekC1,c),p.c2.lerp(this.tmpPeekC2,c)}const Dn=p.hand.x+p.s*.015*Et,pn=p.hand.y-.055*Et,Ui=p.hand.z-.025*Et;p.limb.update((It,$i)=>{const Ti=1-It,Vi=Ti*Ti,gn=It*It;$i.set(Vi*Ti*p.shoulder.x+3*Vi*It*p.c1.x+3*Ti*gn*p.c2.x+gn*It*Dn,Vi*Ti*p.shoulder.y+3*Vi*It*p.c1.y+3*Ti*gn*p.c2.y+gn*It*pn,Vi*Ti*p.shoulder.z+3*Vi*It*p.c1.z+3*Ti*gn*p.c2.z+gn*It*Ui)},It=>{const $i=K(.144,K(.1,.102,c),De(0,.88,It))*K(Lt,1,c)*K(K(.84,1,De(0,.14,It)),1,c),Ti=1+.2*Math.sin($(It,0,.84)/.84*Math.PI),Vi=K(.142,.102,De(.12,.96,It))*Ti*K(.8,1,De(0,.18,It));return K($i,Vi,le)*K(1,.92,ii*(1-It*.35))*K(1,.96,c)});const mn=K(K(1,.96,$((1-Lt)/.18,0,1)),1,Math.max(le,c)),Ge=K(1,.96,le)*mn;p.paw.position.set(p.hand.x,p.hand.y-.006*We*(1-Et)+.028*Et,p.hand.z+.016*We*(1-Et)+.024*Et),p.paw.scale.set(K(K(K(.144,.13,ii),.108,c),.172,Et)*Ge,K(K(K(.095,.106,ii),.15,c),.088,Et)*Ge,K(K(.134,.126,ii),.162,Et)*Ge);const gt=p.s>0&&this.thinkAmt>.05&&!this.privacyMode&&!this.treatActive&&!Pe&&M<.12&&c<.25?this.thinkAmt*(1-le):0,Dt=ii*.64-gt*.26,yt=Math.atan2(p.hand.x-p.c2.x,Math.max(.1,p.hand.z-p.c2.z))*.42*We*(1-ii*.65),wi=c>.01?Y*Math.PI*.5*c:ee*.72*ii;Et>.005?(this.tmpPawQuatBase.setFromEuler(this.tmpPawEuler.set(Dt,yt,wi)),this.tmpPawQuatPriv.setFromEuler(this.tmpPawEuler.set(Math.PI*.48,-p.s*.14,Math.PI+p.s*.22)),p.paw.quaternion.copy(this.tmpPawQuatBase).slerp(this.tmpPawQuatPriv,Et)):p.paw.rotation.set(Dt,yt,wi)}this.syncTreatPropTransform();const wr=((pa=this.currentSkin)==null?void 0:pa.id)==="naiwa"&&!!(this.activeCustomAdapter&&((ga=(ma=this.activeCustomAdapter).isReady)==null?void 0:ga.call(ma))!==!1);if(this.knittingProps3d){const p=$(this.knittingPersisted.totalSeconds/In,0,1);let oe;wr?(this.knitStitchCenter.set(this.homePos.x,.96+Math.sin(this.knitPhase)*.01,this.homePos.z+.9),this.knitYarnHome.set(this.homePos.x+.08,-.355,this.homePos.z+.78),this.knitYarnCtrl.set(this.homePos.x+.16,.24,this.homePos.z+1.06),oe=this.knitYarnCtrl):(this.knitStitchCenter.set(this.homePos.x,.68+Math.sin(this.knitPhase)*.008,this.homePos.z+.84),this.knitYarnHome.set(this.homePos.x-1,.185,this.homePos.z+.32)),this.knittingProps3d.update({dt:t,knitAmt:this.knitAmt,knitPhase:this.knitPhase,progress:p,pawL:this.paws.L.pos,pawR:this.paws.R.pos,stitchCenter:this.knitStitchCenter,yarnHome:this.knitYarnHome,yarnCtrl:oe,renderStyle:this.renderStyle})}if(this.activeCustomAdapter&&((Sa=(va=this.activeCustomAdapter).isReady)==null?void 0:Sa.call(va))!==!1&&!this.film&&!(this.externalRenderHook&&this.activeCustomAdapter.updateFishingPose)){this.setSeatedCatVisible(!1);const p=this.customFrameState;p.elapsed=e,p.dt=t,p.rootPos.copy(this.catRoot.position),p.rootRot.copy(this.catRoot.rotation),p.rootScale=this.catRoot.scale.x,p.leftPawWorld.copy(this.paws.L.pos),p.rightPawWorld.copy(this.paws.R.pos);const oe=!!(this.paws.L.keyId&&(this.paws.L.down||e-this.paws.L.t0<.52)),le=!!(this.paws.R.keyId&&(this.paws.R.down||e-this.paws.R.t0<.52));p.leftPawActive=oe||wt||Pe,p.rightPawActive=le||Pe,p.leftPawDown=this.paws.L.down,p.rightPawDown=this.paws.R.down;const Fe=this.knitAmt>.06&&this.privacyClose<=.1&&!Pe&&!wt&&!oe&&!le&&c<.15;p.leftPawMode=this.privacyClose>.1?"privacy":Pe?"gamepad":wt?"mouse":oe?"key":Fe?"knit":"rest",p.rightPawMode=this.privacyClose>.1?"privacy":Pe?"gamepad":le?"key":Fe?"knit":"rest",p.tailTargetWorld.copy(this.tailTap.tip),p.tailActive=xs,p.tailReach=this.tailTap.reach,p.lookX=$(this.sGazeX.x,-1,1),p.lookY=$(this.sGazeY.x,-1,1),p.blinkAmt=$(Math.max(de,Re),0,1),p.happyAmt=$(Math.max(this.squintAmt,this.chinAmt,Q?.85:0),0,1),p.crossAmt=V,p.curiousAmt=Ee,p.sleepAmt=this.sleepAmt,p.privacyAmt=this.privacyClose,p.petEnergy=Q?.9:this.squintAmt,p.boopAmt=this.boopAmt,p.chinAmt=this.chinAmt,p.dizzyAmt=P,p.scruffAmt=M,p.scruffSwing=this.scruffSwing,p.peekEdge=this.peekEdge,p.peekAmt=c,p.typingEnergy=$(x/7.5+(qt?.25:0),0,1),p.squash=this.sSquash.x,p.bodyBob=qt?.45*bt:0,p.mouseActive=wt,p.mouseLeftDown=this.leftMouseDown,p.mouseRightDown=this.rightMouseDown,p.knitAmt=this.knitAmt,p.knitPhase=this.knitPhase,p.knitGlanceAmt=this.knitGlanceAmt,p.thinkAmt=this.thinkAmt,p.thinkPhase=this.thinkPhase,p.renderStyle=this.renderStyle,this.currentSkin&&(p.skin=this.currentSkin),this.activeCustomAdapter.update(p)}this.updateScreenEffects(t,e,V,P)}updateScreenEffects(t,e,n,s){var h;const a=((h=this.currentSkin)==null?void 0:h.id)==="naiwa";if(!a&&n>.25){this.angerSprite.visible=!0;const d=1+.1*Math.sin(e*14)+(e-this.lastSlam<.22?.16:0);this.headMount.updateMatrixWorld(!1),this.tmpFxPos.set(-.52,.44,.18).applyMatrix4(this.headMount.matrixWorld),this.angerSprite.position.copy(this.tmpFxPos),this.angerSprite.scale.setScalar(.3*d*De(.25,.65,n))}else this.angerSprite.visible=!1;if(!a&&s>.08&&!this.privacyMode){this.headMount.updateMatrixWorld(!1);const d=De(.08,.35,s);for(let x=0;x<this.dizzyStars.length;x++){const _=this.dizzyStars[x],f=this.dizzyStarPhase+x*Math.PI*2/this.dizzyStars.length,l=.5+.5*Math.sin(f);this.tmpFxPos.set(Math.cos(f)*.42,.5+Math.sin(f)*.055,Math.sin(f)*.22).applyMatrix4(this.headMount.matrixWorld),_.visible=!0,_.position.copy(this.tmpFxPos);const S=(.175+l*.065)*(.65+.35*d);_.scale.setScalar(S),_.material.opacity=d*(.56+.44*l),_.material.rotation=this.dizzyStarPhase*1.4+x}}else for(const d of this.dizzyStars)d.visible=!1;const o=this.deepSleepSinceMs>0?Math.max(0,performance.now()-this.deepSleepSinceMs):0,r=!this.embedded&&o>=597e3;if(this.sleepAmt>.65&&!r&&e>=this.nextZ){this.nextZ=e+1.35,this.headMount.updateMatrixWorld(!1);const d=this.tmpFxPos.set(.46,.42,.16).applyMatrix4(this.headMount.matrixWorld);this.spawnFx("z",d,new U(.08,.36,0),.22,2.3)}if(this.thinkAmt>.65&&this.peekAmt<.1&&e>=this.nextThinkFx){this.nextThinkFx=e+1.25,this.headMount.updateMatrixWorld(!1);const d=this.tmpFxPos.set(.6,.48,.18).applyMatrix4(this.headMount.matrixWorld);this.spawnFx("think",d,new U(.06,.26,0),.34,1.95)}this.updateTransientFx(t,e)}updateTransientFx(t,e){for(let n=this.popups.length-1;n>=0;n--){const s=this.popups[n],a=e-s.t0,o=s.upAt!==null?e-s.upAt:0;if(a>1.2||o>.55){this.scene.remove(s.sprite),s.sprite.material.dispose(),this.popups.splice(n,1);continue}const r=De(0,.12,a),h=s.upAt!==null?1-De(.18,.55,o):1;s.sprite.position.y+=t*.2;const d=.72+.28*r;s.sprite.scale.set(s.baseW*d,s.baseH*d,1),s.sprite.material.opacity=h}for(let n=this.fxList.length-1;n>=0;n--){const s=this.fxList[n],a=(e-s.t0)/s.dur;if(a>=1){this.scene.remove(s.sprite),s.sprite.material.dispose(),this.fxList.splice(n,1);continue}if(s.sprite.position.addScaledVector(s.vel,t),s.kind==="z"){s.sprite.position.x=s.baseX+Math.sin(a*Math.PI*2.2)*.08+a*.14;const o=s.size*(.65+.65*a);s.sprite.scale.set(o,o,1),s.sprite.material.opacity=De(0,.18,a)*(1-De(.62,1,a))}else if(s.kind==="think"){s.sprite.position.x=s.baseX+Math.sin(a*Math.PI*1.8)*.05+a*.06;const o=De(0,.24,a),r=s.size*(.62+.48*o+.14*a);s.sprite.scale.set(r,r,1),s.sprite.material.opacity=De(0,.18,a)*(1-De(.65,1,a))}else if(s.kind==="heart"){s.sprite.position.x=s.baseX+Math.sin(a*Math.PI*2.8)*.09;const o=De(0,.18,a),r=s.size*(.65+.45*o)*(1-a*.15);s.sprite.scale.set(r,r,1),s.sprite.material.opacity=o*(1-De(.66,1,a))}else if(s.kind==="sparkle"){const o=Math.sin(a*Math.PI),r=s.size*(.45+.75*o);s.sprite.scale.set(r,r,1),s.sprite.material.opacity=o}else if(s.kind==="sneeze"){s.vel.multiplyScalar(1-Oe(3.5,t));const o=s.size*(.6+.8*a);s.sprite.scale.set(o,o,1),s.sprite.material.opacity=(1-a)*.9}else if(s.kind==="bang"){const o=s.size*(.55+.65*De(0,.4,a));s.sprite.scale.set(o,o,1),s.sprite.material.opacity=1-De(.35,1,a)}else if(s.kind==="clash"){const o=Math.sin(a*Math.PI),r=s.size*(.65+.55*o);s.sprite.scale.set(r,r,1),s.sprite.material.opacity=$(o*1.4,0,1)}else if(s.kind==="sweat"){s.vel.y-=1.6*t;const o=s.size*(.7+.35*(1-a));s.sprite.scale.set(o,o,1),s.sprite.material.opacity=1-De(.55,1,a)}else{s.vel.multiplyScalar(1-Oe(3.2,t));const o=s.size*(.8+.9*a);s.sprite.scale.set(o,o,1),s.sprite.material.opacity=(1-a)*.85}}}}const kp=Object.freeze(Object.defineProperty({__proto__:null,KuroCatEngine3D:Lp},Symbol.toStringTag,{value:"Module"}));export{Ze as S,np as a,kp as b,ip as c};
