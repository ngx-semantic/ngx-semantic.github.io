import{$n as wC,$t as Y,A as yi$1,At as Ng,B as Z,Bn as rl$1,C as mi$1,Ct as Ks$1,D as vr$1,Dt as Ly,E as vi,En as mn,Et as Lw,Fn as qe,Ft as Pu,G as J,Gn as tC,H as ri,Hn as rs$1,Ht as Rw,I as z,In as qh,J as Un$1,Jn as to$1,K as Js$1,Kn as tV,Kt as Ve,L as $,M as ze,Mn as pg$1,Mt as Ow,Nn as po$1,O as we,On as ny,Ot as NE,P as B$2,Pn as qI,Pt as Pe,Q as ve$1,Qt as Wi,R as B$1,Rn as rC,Rt as Qh,Sn as kp,St as KT,T as pi,Tt as Lh$1,U as si,Un as sC,Ut as T,V as ni,Vt as RC,W as ti,Wn as se,Wt as U,X as Yt,Xn as uo$1,Xt as WI,Y as Ys$1,Yn as tt,Yt as WC,Z as Zs$1,Zn as ur$1,Zt as Wh,_n as hl$1,_t as Hh,a as Ft,an as aC,at as Ce,b as gi,bn as kd$1,bt as ID,c as Le,cn as co$1,cr as zI,d as Ri,dn as eC,dr as B,dt as Fu,en as Yh,er as wI,et as $I,fn as g,fr as w,ft as GC,g as bi$1,gn as hg$1,gt as HD,h as _i$1,hn as he,i as Dr$1,k as wr$1,kn as oC,m as Vt,mt as Gh,n as Ci$1,nn as ZI,nr as x,o as K,on as bt,or as yn,ot as Cn,p as Tt,pr as x$1,pt as GI,q as Ms$1,qn as tg$1,qt as Vh$1,rn as Zc,rr as xE,rt as Bh$1,s as Kr$1,sn as cC,sr as ys$1,st as D,t as At$1,tn as ZC,u as Oi,ut as FC,v as et,vn as ii,vt as Hu,wn as lg$1,wt as Ld$1,xn as kh$1,xt as Ie,y as fi,yn as ju,yt as IC,z as R}from"./main-NVGTV2FN.js";import{d as vt,f as wt,l as nt,n as Qe,o as be,p as yt,r as We,t as He}from"./chunk-SDmpiFem.js";import{n as ee,t as Z$1}from"./chunk-Dpi9Wlfs.js";import{a as We$1,c as pi$1,i as Ue,l as qe$1,r as Oe,s as me,t as $e$1,u as ze$1}from"./chunk-C-Je8upA.js";import{_ as wi$1,a as Pe$1,b as xi,c as Tt$1,f as fi$1,g as ui,h as pi$2,i as Oi$1,l as X,n as Mn,r as Ni}from"./chunk-CfAt3Y7k.js";import{a as P,i as L,l as w$1,n as E,o as R$1,r as F,s as b,t as A}from"./chunk-0yADK-W2.js";import{a as K$1,c as bi$2,l as ci,o as U$1,p as ri$1,r as Ii,s as ai,t as Di$1,u as li}from"./chunk-hNFaUrk0.js";var Bn=`<sui-embed
    suiSource="youtube"
    suiId="O6Xo21L0ybE"
    suiPlaceHolder="https://semantic-ui.com/images/image-16by9.png"></sui-embed>
`;var On=`<sui-embed
    suiSource="vimeo"
    suiId="125292332"
    suiPlaceHolder="https://semantic-ui.com/images/vimeo-example.jpg"></sui-embed>
`;var Ln=`<sui-embed
    suiIcon="right circle arrow"
    suiSourceUrl="http://www.myfav.es/jack"
    suiPlaceHolder="https://semantic-ui.com/images/image-16by9.png"></sui-embed>
`;var Hn=`<sui-embed
    suiAspectRatio="4:3"
    suiSource="youtube"
    suiId="HTZudKi36bo"
    suiPlaceHolder="https://semantic-ui.com/images/4by3.jpg"></sui-embed>
`;var Vm=(()=>{class n{constructor(){this.sanitizer=g(hl$1)}transform(o,...a){return this.sanitizer.bypassSecurityTrustResourceUrl(o)}static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵpipe=co$1({name:`safeUrl`,type:n,pure:!0})}}return n})();var Wt=(()=>{class n{constructor(){this.cdr=g(Ng),this.suiSource=null,this.suiAspectRatio=null,this.suiIcon=`video play`,this.suiId=null,this.suiPlaceHolder=null,this.suiSourceUrl=null,this.suiAutoplay=!1,this.isPLaying=!1,this.videoUrl=``}ngAfterViewInit(){this.suiAutoplay&&this.playVideo()}get classes(){return[`ui`,this.suiAspectRatio,`embed`,J.getPropClass(this.isPLaying,`active`)].join(` `)}playVideo(){this.suiSourceUrl&&(this.videoUrl=this.suiSourceUrl),this.suiSource===`vimeo`&&(this.videoUrl=`//player.vimeo.com/video/${this.suiId}?api=false&autoplay=true&byline=false&color=%23444444&portrait=false&title=false`),this.suiSource===`youtube`&&(this.videoUrl=`//www.youtube.com/embed/${this.suiId}?autohide=true&autoplay=true&color=%23444444&hq=true&jsapi=false&modestbranding=true`),this.isPLaying=!0,this.cdr.detectChanges()}static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=(function(){function o(s,u){if(s&1&&Hh(0,`img`,2),s&2){let p=tC();Bh$1(`src`,p.suiPlaceHolder)}}function a(s,u){if(s&1&&(rs$1(0,`div`,3),Hh(1,`iframe`,4),GC(2,`safeUrl`),Fu()),s&2){let p=tC();HD(),Bh$1(`src`,WC(2,1,p.videoUrl),kp)}}return wI({type:n,selectors:[[`sui-embed`]],inputs:{suiSource:`suiSource`,suiAspectRatio:`suiAspectRatio`,suiIcon:`suiIcon`,suiId:`suiId`,suiPlaceHolder:`suiPlaceHolder`,suiSourceUrl:`suiSourceUrl`,suiAutoplay:`suiAutoplay`},decls:4,vars:4,consts:[[3,`ngClass`],[`sui-icon`,``,3,`click`,`suiIconType`],[1,`placeholder`,3,`src`],[1,`embed`],[`scrolling`,`no`,`webkitallowfullscreen`,``,`mozallowfullscreen`,``,`allowfullscreen`,``,`width`,`100%`,`height`,`100%`,`frameborder`,`0`,3,`src`]],template:function(u,p){u&1&&(rs$1(0,`div`,0)(1,`i`,1),Wh(`click`,function(){return p.playVideo()}),Fu(),$I(2,o,1,1,`img`,2),$I(3,a,3,3,`div`,3),Fu()),u&2&&(Bh$1(`ngClass`,p.classes),HD(),Bh$1(`suiIconType`,p.suiIcon),HD(),GI(p.suiPlaceHolder?2:-1),HD(),GI(p.isPLaying?3:-1))},dependencies:[rl$1,Ow,we,Vm],encapsulation:2})})()}}return KT([ve$1()],n.prototype,`suiAutoplay`,void 0),n})();var Rn=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵmod=Cn({type:n})}static{this.ɵinj=bt({imports:[rl$1,Wt]})}}return n})();var zt=class{constructor(){this.isDefinitionsActive=!0}};var Wn=(()=>{class n extends zt{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-embed-youtube-example`]],standalone:!1,features:[uo$1],decls:1,vars:0,consts:[[`suiSource`,`youtube`,`suiId`,`O6Xo21L0ybE`,`suiPlaceHolder`,`https://semantic-ui.com/images/image-16by9.png`]],template:function(a,s){a&1&&Hh(0,`sui-embed`,0)},dependencies:[Wt],encapsulation:2,changeDetection:1})}}return n})();var zn=(()=>{class n extends zt{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-embed-vimeo-example`]],standalone:!1,features:[uo$1],decls:1,vars:0,consts:[[`suiSource`,`vimeo`,`suiId`,`125292332`,`suiPlaceHolder`,`https://semantic-ui.com/images/vimeo-example.jpg`]],template:function(a,s){a&1&&Hh(0,`sui-embed`,0)},dependencies:[Wt],encapsulation:2,changeDetection:1})}}return n})();var Nn=(()=>{class n extends zt{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-embed-custom-content-example`]],standalone:!1,features:[uo$1],decls:1,vars:0,consts:[[`suiIcon`,`right circle arrow`,`suiSourceUrl`,`http://www.myfav.es/jack`,`suiPlaceHolder`,`https://semantic-ui.com/images/image-16by9.png`]],template:function(a,s){a&1&&Hh(0,`sui-embed`,0)},dependencies:[Wt],encapsulation:2,changeDetection:1})}}return n})();var jn=(()=>{class n extends zt{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-embed-aspect-ratio-example`]],standalone:!1,features:[uo$1],decls:1,vars:0,consts:[[`suiAspectRatio`,`4:3`,`suiSource`,`youtube`,`suiId`,`HTZudKi36bo`,`suiPlaceHolder`,`https://semantic-ui.com/images/4by3.jpg`]],template:function(a,s){a&1&&Hh(0,`sui-embed`,0)},dependencies:[Wt],encapsulation:2,changeDetection:1})}}return n})();function Lm(n,l){n&1&&Hh(0,`doc-embed-youtube-example`)}function Hm(n,l){n&1&&Hh(0,`doc-embed-vimeo-example`)}function Rm(n,l){n&1&&Hh(0,`doc-embed-custom-content-example`)}function Wm(n,l){n&1&&Hh(0,`doc-embed-aspect-ratio-example`)}function zm(n,l){if(n&1&&(rs$1(0,`div`)(1,`h2`,2),RC(2,`States`),Fu(),rs$1(3,`doc-code-sample`,3)(4,`h3`,4),RC(5,`YouTube`),Fu(),rs$1(6,`p`),RC(7,`An embed can be used to display YouTube Content`),Fu(),Lh$1(8,Lm,1,0,`ng-template`,5),Fu(),rs$1(9,`doc-code-sample`,3)(10,`h3`,4),RC(11,`Vimeo`),Fu(),rs$1(12,`p`),RC(13,`An embed can be used to display Vimeo content.`),Fu(),Lh$1(14,Hm,1,0,`ng-template`,5),Fu(),rs$1(15,`doc-code-sample`,3)(16,`h3`,4),RC(17,`Custom Content`),Fu(),rs$1(18,`p`),RC(19,`An embed can display any web content`),Fu(),Lh$1(20,Rm,1,0,`ng-template`,5),Fu(),rs$1(21,`h2`,2),RC(22,`Variations`),Fu(),rs$1(23,`doc-code-sample`,3)(24,`h3`,4),RC(25,`Aspect Ratio`),Fu(),rs$1(26,`p`),RC(27,`An embed can specify an alternative aspect ratio`),Fu(),Lh$1(28,Wm,1,0,`ng-template`,5),Fu()()),n&2){let o=tC();HD(3),Bh$1(`templateCode`,o.snippetYoutube),HD(6),Bh$1(`templateCode`,o.snippetVimeo),HD(6),Bh$1(`templateCode`,o.snippetCustomContent),HD(8),Bh$1(`templateCode`,o.snippetAspectRatio)}}function Nm(n,l){n&1&&(rs$1(0,`div`)(1,`h2`,2),RC(2,`sui-embed`),Fu(),rs$1(3,`h4`,4),RC(4,`Properties`),Fu(),rs$1(5,`table`,6)(6,`thead`)(7,`tr`)(8,`th`),RC(9,`Property`),Fu(),rs$1(10,`th`),RC(11,`Description`),Fu(),rs$1(12,`th`),RC(13,`Type`),Fu(),rs$1(14,`th`),RC(15,`Default`),Fu()()(),rs$1(16,`tbody`)(17,`tr`)(18,`td`),RC(19,`suiSource`),Fu(),rs$1(20,`td`),RC(21,`Specifies a source to use. Cannot be used together with url. Allowed values could be `),rs$1(22,`span`,7),RC(23,`'youtube'`),Fu(),RC(24,` | `),rs$1(25,`span`,7),RC(26,`'vimeo'`),Fu(),RC(27,` | `),rs$1(28,`span`,7),RC(29,`null`),Fu()(),rs$1(30,`td`)(31,`div`,8),RC(32,` string`),Fu()(),rs$1(33,`td`)(34,`div`,9),RC(35,` null`),Fu()()(),rs$1(36,`tr`)(37,`td`),RC(38,`suiAspectRatio`),Fu(),rs$1(39,`td`),RC(40,` An embed can specify an alternative aspect ratio. Allowed values could be `),rs$1(41,`span`,7),RC(42,`'4:3'`),Fu(),RC(43,` | `),rs$1(44,`span`,7),RC(45,`'16:9'`),Fu(),RC(46,` | `),rs$1(47,`span`,7),RC(48,`'21:9'`),Fu(),RC(49,` | `),rs$1(50,`span`,7),RC(51,`null`),Fu()(),rs$1(52,`td`)(53,`div`,8),RC(54,`string`),Fu()(),rs$1(55,`td`)(56,`div`,9),RC(57,`null`),Fu()()(),rs$1(58,`tr`)(59,`td`),RC(60,`suiIcon `),Fu(),rs$1(61,`td`),RC(62,` Specifies an icon to use with placeholder content. `),Fu(),rs$1(63,`td`)(64,`div`,8),RC(65,`string`),Fu()(),rs$1(66,`td`)(67,`div`,9),RC(68,`video play`),Fu()()(),rs$1(69,`tr`)(70,`td`),RC(71,`suiId`),Fu(),rs$1(72,`td`),RC(73,` Specifies an id for source. `),Fu(),rs$1(74,`td`)(75,`div`,8),RC(76,`string`),Fu(),RC(77,` | `),rs$1(78,`div`,8),RC(79,`number`),Fu()(),rs$1(80,`td`)(81,`div`,9),RC(82,`null`),Fu()()(),rs$1(83,`tr`)(84,`td`),RC(85,`suiPlaceHolder`),Fu(),rs$1(86,`td`),RC(87,` A placeholder image for embed `),Fu(),rs$1(88,`td`)(89,`div`,8),RC(90,`string`),Fu()(),rs$1(91,`td`)(92,`div`,9),RC(93,`null`),Fu()()(),rs$1(94,`tr`)(95,`td`),RC(96,`suiSourceUrl`),Fu(),rs$1(97,`td`),RC(98,` Specifies a url to use for embed. Cannot be used together with source `),Fu(),rs$1(99,`td`)(100,`div`,8),RC(101,`string`),Fu()(),rs$1(102,`td`)(103,`div`,9),RC(104,`null`),Fu()()(),rs$1(105,`tr`)(106,`td`),RC(107,`suiAutoplay`),Fu(),rs$1(108,`td`),RC(109,` Setting to true or false will force autoplay `),Fu(),rs$1(110,`td`)(111,`div`,8),RC(112,` boolean `),Fu()(),rs$1(113,`td`)(114,`div`,9),RC(115,` false `),Fu()()()()()())}var Un=(()=>{class n{constructor(o){this.snippetYoutube=Bn,this.snippetVimeo=On,this.snippetCustomContent=Ln,this.snippetAspectRatio=Hn,this.isDefinitionsActive=!0,o.setTitle(`Embed | Ngx Semantic`)}static{this.ɵfac=function(a){return new(a||n)(Ce(tV))}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-embed`]],standalone:!1,decls:3,vars:2,consts:[[`header`,`Embed`,`subHeader`,`An embed displays content from other websites like YouTube videos or Google Maps`],[4,`docPageContent`],[`sui-header`,``,`suiDividing`,``],[3,`templateCode`],[`sui-header`,``],[`docDemo`,``],[`sui-table`,``,`suiCelled`,``,`suiDefinition`,``],[`sui-label`,``],[`sui-label`,``,`suiColour`,`teal`],[`sui-label`,``,`suiColour`,`grey`]],template:function(a,s){a&1&&(rs$1(0,`doc-page`,0),Lh$1(1,zm,29,4,`div`,1)(2,Nm,116,0,`div`,1),Fu()),a&2&&(HD(),Bh$1(`docPageContent`,`definition`),HD(),Bh$1(`docPageContent`,`api`))},dependencies:[wr$1,vr$1,Ri,Oi,fi,U$1,Ys$1,Wn,zn,Nn,jn],encapsulation:2,changeDetection:1})}}return n})();var $n=`<button sui-button
        (click)="simpleDimmerVisible = !simpleDimmerVisible">
  Toggle Dimmer
</button>

<div sui-segment
     sui-dimmer
     [(dimmed)]="simpleDimmerVisible">
  <doc-wireframe type="short-paragraph"></doc-wireframe>
</div>
`;var Yn=`dimmerVisible: boolean = false;
`;var Gn=`<button sui-button
        (click)="contentDimmerVisible = !contentDimmerVisible">
  Toggle Dimmer
</button>

<div sui-segment
     sui-dimmer
     [(dimmed)]="contentDimmerVisible">
  <doc-wireframe type="short-paragraph"></doc-wireframe>

  <ng-template suiDimmerContent>
    <h2 sui-header
        suiIcon
        suiInverted>
      <i sui-icon
         suiIconType="heart"></i>
      Dimmed Message!
    </h2>
  </ng-template>
</div>
`;var Xn=`<button sui-button
        (click)="pageDimmerVisible = !pageDimmerVisible">
  Toggle Dimmer
</button>

<div sui-dimmer
     suiDimmerFullPage
     [(dimmed)]="pageDimmerVisible">
  <ng-template suiDimmerContent>
    <h2 sui-header
        suiIcon
        suiInverted>
      <i sui-icon
         suiIconType="mail"></i>
      Dimmed Message
    </h2>
    <div suiSubHeader>Dimmer sub-header</div>
  </ng-template>
</div>
`;var Jn=`<div sui-segment
     sui-dimmer
     dimmed="true">
  <doc-wireframe type="short-paragraph"></doc-wireframe>
</div>
`;var Kn=`<div sui-segment
     sui-dimmer
     disabled>
  <doc-wireframe type="short-paragraph"></doc-wireframe>
</div>
`;var Zn=`<button sui-button
        (click)="blurringDimmerVisible = !blurringDimmerVisible">
  Toggle Dimmer
</button>

<div sui-segment
     sui-dimmer
     suiDimmerBlurring
     [(dimmed)]="blurringDimmerVisible">
  <doc-wireframe type="short-paragraph"></doc-wireframe>
</div>
`;var qn=`<button sui-button
        (click)="blurringDInvertedDimmerVisible = !blurringDInvertedDimmerVisible">
  Toggle Dimmer
</button>

<div sui-segment
     sui-dimmer
     suiDimmerBlurring
     suiDimmerInverted
     [(dimmed)]="blurringDInvertedDimmerVisible">
  <doc-wireframe type="short-paragraph"></doc-wireframe>
</div>
`;var Qn=`<button sui-button
        (click)="topAlignmentDimmerVisible = !topAlignmentDimmerVisible">
  Toggle Dimmer
</button>

<div sui-segment
     sui-dimmer
     suiDimmerAlignment="top"
     [(dimmed)]="topAlignmentDimmerVisible">
  <doc-wireframe type="short-paragraph"></doc-wireframe>

  <ng-template suiDimmerContent>
    <h2 sui-header
        suiInverted>
      Title
    </h2>
    <div sui-button
         suiEmphasis="primary">Add
    </div>
    <div sui-button>View</div>
  </ng-template>
</div>
`;var eo=`<button sui-button
        (click)="bottomAlignmentDimmerVisible = !bottomAlignmentDimmerVisible">
  Toggle Dimmer
</button>

<div sui-segment
     sui-dimmer
     suiDimmerAlignment="bottom"
     [(dimmed)]="bottomAlignmentDimmerVisible">
  <doc-wireframe type="short-paragraph"></doc-wireframe>

  <ng-template suiDimmerContent>
    <h2 sui-header
        suiInverted>
      Title
    </h2>
    <div sui-button
         suiEmphasis="primary">Add
    </div>
    <div sui-button>View</div>
  </ng-template>
</div>
`;var to=`<button sui-button
        (click)="invertedDimmerVisible = !invertedDimmerVisible">
  Toggle Dimmer
</button>

<div sui-segment
     sui-dimmer
     suiDimmerInverted
     [(dimmed)]="invertedDimmerVisible">
  <doc-wireframe type="short-paragraph"></doc-wireframe>
</div>
`;function ep(n,l){n&1&&(rs$1(0,`h2`,4),Hh(1,`i`,5),RC(2,` Dimmed Message! `),Fu())}function tp(n,l){n&1&&(rs$1(0,`h2`,3),Hh(1,`i`,4),RC(2,` Dimmed Message `),Fu(),rs$1(3,`div`,5),RC(4,`Dimmer sub-header`),Fu())}function ip(n,l){n&1&&(rs$1(0,`h2`,4),RC(1,` Title `),Fu(),rs$1(2,`div`,5),RC(3,`Add `),Fu(),rs$1(4,`div`,6),RC(5,`View`),Fu())}function np(n,l){n&1&&(rs$1(0,`h2`,4),RC(1,` Title `),Fu(),rs$1(2,`div`,5),RC(3,`Add `),Fu(),rs$1(4,`div`,6),RC(5,`View`),Fu())}var Re=class{constructor(){this.simpleDimmerVisible=!1,this.contentDimmerVisible=!1,this.pageDimmerVisible=!1,this.blurringDimmerVisible=!1,this.blurringDInvertedDimmerVisible=!1,this.topAlignmentDimmerVisible=!1,this.bottomAlignmentDimmerVisible=!1,this.invertedDimmerVisible=!1}};var no=(()=>{class n extends Re{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dimmer-simple-example`]],standalone:!1,features:[uo$1],decls:4,vars:1,consts:[[`sui-button`,``,3,`click`],[`sui-segment`,``,`sui-dimmer`,``,3,`dimmedChange`,`dimmed`],[`type`,`short-paragraph`]],template:function(a,s){a&1&&(rs$1(0,`button`,0),Wh(`click`,function(){return s.simpleDimmerVisible=!s.simpleDimmerVisible}),RC(1,` Toggle Dimmer
`),Fu(),rs$1(2,`div`,1),hg$1(`dimmedChange`,function(p){return FC(s.simpleDimmerVisible,p)||(s.simpleDimmerVisible=p),p}),Hh(3,`doc-wireframe`,2),Fu()),a&2&&(HD(2),pg$1(`dimmed`,s.simpleDimmerVisible))},dependencies:[Dr$1,Ii,vt,ze],encapsulation:2,changeDetection:1})}}return n})();var oo=(()=>{class n extends Re{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dimmer-content-example`]],standalone:!1,features:[uo$1],decls:5,vars:1,consts:[[`sui-button`,``,3,`click`],[`sui-segment`,``,`sui-dimmer`,``,3,`dimmedChange`,`dimmed`],[`type`,`short-paragraph`],[`suiDimmerContent`,``],[`sui-header`,``,`suiIcon`,``,`suiInverted`,``],[`sui-icon`,``,`suiIconType`,`heart`]],template:function(a,s){a&1&&(rs$1(0,`button`,0),Wh(`click`,function(){return s.contentDimmerVisible=!s.contentDimmerVisible}),RC(1,` Toggle Dimmer
`),Fu(),rs$1(2,`div`,1),hg$1(`dimmedChange`,function(p){return FC(s.contentDimmerVisible,p)||(s.contentDimmerVisible=p),p}),Hh(3,`doc-wireframe`,2),Lh$1(4,ep,3,0,`ng-template`,3),Fu()),a&2&&(HD(2),pg$1(`dimmed`,s.contentDimmerVisible))},dependencies:[Dr$1,Ys$1,Ii,vt,be,we,ze],encapsulation:2,changeDetection:1})}}return n})();var ao=(()=>{class n extends Re{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dimmer-page-example`]],standalone:!1,features:[uo$1],decls:4,vars:1,consts:[[`sui-button`,``,3,`click`],[`sui-dimmer`,``,`suiDimmerFullPage`,``,3,`dimmedChange`,`dimmed`],[`suiDimmerContent`,``],[`sui-header`,``,`suiIcon`,``,`suiInverted`,``],[`sui-icon`,``,`suiIconType`,`mail`],[`suiSubHeader`,``]],template:function(a,s){a&1&&(rs$1(0,`button`,0),Wh(`click`,function(){return s.pageDimmerVisible=!s.pageDimmerVisible}),RC(1,` Toggle Dimmer
`),Fu(),rs$1(2,`div`,1),hg$1(`dimmedChange`,function(p){return FC(s.pageDimmerVisible,p)||(s.pageDimmerVisible=p),p}),Lh$1(3,tp,5,0,`ng-template`,2),Fu()),a&2&&(HD(2),pg$1(`dimmed`,s.pageDimmerVisible))},dependencies:[Ys$1,Zs$1,Ii,vt,be,we],encapsulation:2,changeDetection:1})}}return n})();var so=(()=>{class n extends Re{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dimmer-active-example`]],standalone:!1,features:[uo$1],decls:2,vars:0,consts:[[`sui-segment`,``,`sui-dimmer`,``,`dimmed`,`true`],[`type`,`short-paragraph`]],template:function(a,s){a&1&&(rs$1(0,`div`,0),Hh(1,`doc-wireframe`,1),Fu())},dependencies:[Dr$1,vt,ze],encapsulation:2,changeDetection:1})}}return n})();var ro=(()=>{class n extends Re{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dimmer-disabled-example`]],standalone:!1,features:[uo$1],decls:2,vars:0,consts:[[`sui-segment`,``,`sui-dimmer`,``,`disabled`,``],[`type`,`short-paragraph`]],template:function(a,s){a&1&&(rs$1(0,`div`,0),Hh(1,`doc-wireframe`,1),Fu())},dependencies:[Dr$1,vt,ze],encapsulation:2,changeDetection:1})}}return n})();var lo=(()=>{class n extends Re{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dimmer-blurring-example`]],standalone:!1,features:[uo$1],decls:4,vars:1,consts:[[`sui-button`,``,3,`click`],[`sui-segment`,``,`sui-dimmer`,``,`suiDimmerBlurring`,``,3,`dimmedChange`,`dimmed`],[`type`,`short-paragraph`]],template:function(a,s){a&1&&(rs$1(0,`button`,0),Wh(`click`,function(){return s.blurringDimmerVisible=!s.blurringDimmerVisible}),RC(1,` Toggle Dimmer
`),Fu(),rs$1(2,`div`,1),hg$1(`dimmedChange`,function(p){return FC(s.blurringDimmerVisible,p)||(s.blurringDimmerVisible=p),p}),Hh(3,`doc-wireframe`,2),Fu()),a&2&&(HD(2),pg$1(`dimmed`,s.blurringDimmerVisible))},dependencies:[Dr$1,Ii,vt,ze],encapsulation:2,changeDetection:1})}}return n})();var mo=(()=>{class n extends Re{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dimmer-blurring-inverted-example`]],standalone:!1,features:[uo$1],decls:4,vars:1,consts:[[`sui-button`,``,3,`click`],[`sui-segment`,``,`sui-dimmer`,``,`suiDimmerBlurring`,``,`suiDimmerInverted`,``,3,`dimmedChange`,`dimmed`],[`type`,`short-paragraph`]],template:function(a,s){a&1&&(rs$1(0,`button`,0),Wh(`click`,function(){return s.blurringDInvertedDimmerVisible=!s.blurringDInvertedDimmerVisible}),RC(1,` Toggle Dimmer
`),Fu(),rs$1(2,`div`,1),hg$1(`dimmedChange`,function(p){return FC(s.blurringDInvertedDimmerVisible,p)||(s.blurringDInvertedDimmerVisible=p),p}),Hh(3,`doc-wireframe`,2),Fu()),a&2&&(HD(2),pg$1(`dimmed`,s.blurringDInvertedDimmerVisible))},dependencies:[Dr$1,Ii,vt,ze],encapsulation:2,changeDetection:1})}}return n})();var po=(()=>{class n extends Re{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dimmer-top-alignment-example`]],standalone:!1,features:[uo$1],decls:5,vars:1,consts:[[`sui-button`,``,3,`click`],[`sui-segment`,``,`sui-dimmer`,``,`suiDimmerAlignment`,`top`,3,`dimmedChange`,`dimmed`],[`type`,`short-paragraph`],[`suiDimmerContent`,``],[`sui-header`,``,`suiInverted`,``],[`sui-button`,``,`suiEmphasis`,`primary`],[`sui-button`,``]],template:function(a,s){a&1&&(rs$1(0,`button`,0),Wh(`click`,function(){return s.topAlignmentDimmerVisible=!s.topAlignmentDimmerVisible}),RC(1,` Toggle Dimmer
`),Fu(),rs$1(2,`div`,1),hg$1(`dimmedChange`,function(p){return FC(s.topAlignmentDimmerVisible,p)||(s.topAlignmentDimmerVisible=p),p}),Hh(3,`doc-wireframe`,2),Lh$1(4,ip,6,0,`ng-template`,3),Fu()),a&2&&(HD(2),pg$1(`dimmed`,s.topAlignmentDimmerVisible))},dependencies:[Dr$1,Ys$1,Ii,vt,be,ze],encapsulation:2,changeDetection:1})}}return n})();var uo=(()=>{class n extends Re{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dimmer-bottom-alignment-example`]],standalone:!1,features:[uo$1],decls:5,vars:1,consts:[[`sui-button`,``,3,`click`],[`sui-segment`,``,`sui-dimmer`,``,`suiDimmerAlignment`,`bottom`,3,`dimmedChange`,`dimmed`],[`type`,`short-paragraph`],[`suiDimmerContent`,``],[`sui-header`,``,`suiInverted`,``],[`sui-button`,``,`suiEmphasis`,`primary`],[`sui-button`,``]],template:function(a,s){a&1&&(rs$1(0,`button`,0),Wh(`click`,function(){return s.bottomAlignmentDimmerVisible=!s.bottomAlignmentDimmerVisible}),RC(1,` Toggle Dimmer
`),Fu(),rs$1(2,`div`,1),hg$1(`dimmedChange`,function(p){return FC(s.bottomAlignmentDimmerVisible,p)||(s.bottomAlignmentDimmerVisible=p),p}),Hh(3,`doc-wireframe`,2),Lh$1(4,np,6,0,`ng-template`,3),Fu()),a&2&&(HD(2),pg$1(`dimmed`,s.bottomAlignmentDimmerVisible))},dependencies:[Dr$1,Ys$1,Ii,vt,be,ze],encapsulation:2,changeDetection:1})}}return n})();var co=(()=>{class n extends Re{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dimmer-inverted-example`]],standalone:!1,features:[uo$1],decls:4,vars:1,consts:[[`sui-button`,``,3,`click`],[`sui-segment`,``,`sui-dimmer`,``,`suiDimmerInverted`,``,3,`dimmedChange`,`dimmed`],[`type`,`short-paragraph`]],template:function(a,s){a&1&&(rs$1(0,`button`,0),Wh(`click`,function(){return s.invertedDimmerVisible=!s.invertedDimmerVisible}),RC(1,` Toggle Dimmer
`),Fu(),rs$1(2,`div`,1),hg$1(`dimmedChange`,function(p){return FC(s.invertedDimmerVisible,p)||(s.invertedDimmerVisible=p),p}),Hh(3,`doc-wireframe`,2),Fu()),a&2&&(HD(2),pg$1(`dimmed`,s.invertedDimmerVisible))},dependencies:[Dr$1,Ii,vt,ze],encapsulation:2,changeDetection:1})}}return n})();function ap(n,l){n&1&&Hh(0,`doc-dimmer-simple-example`)}function sp(n,l){n&1&&Hh(0,`doc-dimmer-content-example`)}function rp(n,l){n&1&&Hh(0,`doc-dimmer-page-example`)}function lp(n,l){n&1&&Hh(0,`doc-dimmer-active-example`)}function dp(n,l){n&1&&Hh(0,`doc-dimmer-disabled-example`)}function mp(n,l){n&1&&Hh(0,`doc-dimmer-blurring-example`)}function pp(n,l){n&1&&Hh(0,`doc-dimmer-blurring-inverted-example`)}function up(n,l){n&1&&Hh(0,`doc-dimmer-top-alignment-example`)}function cp(n,l){n&1&&Hh(0,`doc-dimmer-bottom-alignment-example`)}function hp(n,l){n&1&&Hh(0,`doc-dimmer-inverted-example`)}function fp(n,l){if(n&1&&(rs$1(0,`div`)(1,`h2`,2),RC(2,`Types`),Fu(),rs$1(3,`doc-code-sample`,3)(4,`h3`,4),RC(5,`Dimmer`),Fu(),rs$1(6,`p`),RC(7,`A simple dimmer displays no content`),Fu(),Lh$1(8,ap,1,0,`ng-template`,5),Fu(),rs$1(9,`doc-code-sample`,3)(10,`h3`,4),RC(11,`Content Dimmer`),Fu(),rs$1(12,`p`),RC(13,`A dimmer can display content`),Fu(),Lh$1(14,sp,1,0,`ng-template`,5),Fu(),rs$1(15,`doc-code-sample`,3)(16,`h3`,4),RC(17,`Page Dimmer`),Fu(),rs$1(18,`p`),RC(19,`A dimmer can be formatted to be fixed to the page`),Fu(),Lh$1(20,rp,1,0,`ng-template`,5),Fu(),rs$1(21,`h2`,2),RC(22,`States`),Fu(),rs$1(23,`doc-code-sample`,6)(24,`h3`,4),RC(25,`Active`),Fu(),rs$1(26,`p`),RC(27,`An active dimmer will dim its parent container`),Fu(),Lh$1(28,lp,1,0,`ng-template`,5),Fu(),rs$1(29,`doc-code-sample`,6)(30,`h3`,4),RC(31,`Disabled`),Fu(),rs$1(32,`p`),RC(33,`A disabled dimmer cannot be activated`),Fu(),Lh$1(34,dp,1,0,`ng-template`,5),Fu(),rs$1(35,`h2`,2),RC(36,`Variations`),Fu(),rs$1(37,`doc-code-sample`,3)(38,`h3`,4),RC(39,`Blurring`),Fu(),rs$1(40,`p`),RC(41,`A dimmable element can blur its contents`),Fu(),Lh$1(42,mp,1,0,`ng-template`,5),Fu(),rs$1(43,`doc-code-sample`,3),Lh$1(44,pp,1,0,`ng-template`,5),Fu(),rs$1(45,`doc-code-sample`,3)(46,`h3`,4),RC(47,`Vertical Alignment`),Fu(),rs$1(48,`p`),RC(49,`A dimmer can have its content top or bottom aligned.`),Fu(),Lh$1(50,up,1,0,`ng-template`,5),Fu(),rs$1(51,`doc-code-sample`,3),Lh$1(52,cp,1,0,`ng-template`,5),Fu(),rs$1(53,`doc-code-sample`,3)(54,`h3`,4),RC(55,`Inverted`),Fu(),rs$1(56,`p`),RC(57,`A dimmer can be formatted to have its colours inverted`),Fu(),Lh$1(58,hp,1,0,`ng-template`,5),Fu()()),n&2){let o=tC();HD(3),Bh$1(`templateCode`,o.snippetSimple)(`componentCode`,o.snippetSharedTs),HD(6),Bh$1(`templateCode`,o.snippetContent)(`componentCode`,o.snippetSharedTs),HD(6),Bh$1(`templateCode`,o.snippetPage)(`componentCode`,o.snippetSharedTs),HD(8),Bh$1(`templateCode`,o.snippetActive),HD(6),Bh$1(`templateCode`,o.snippetDisabled),HD(8),Bh$1(`templateCode`,o.snippetBlurring)(`componentCode`,o.snippetSharedTs),HD(6),Bh$1(`templateCode`,o.snippetBlurringInverted)(`componentCode`,o.snippetSharedTs),HD(2),Bh$1(`templateCode`,o.snippetTopAligned)(`componentCode`,o.snippetSharedTs),HD(6),Bh$1(`templateCode`,o.snippetBottomAligned)(`componentCode`,o.snippetSharedTs),HD(2),Bh$1(`templateCode`,o.snippetInverted)(`componentCode`,o.snippetSharedTs)}}function gp(n,l){n&1&&(rs$1(0,`div`)(1,`h2`,2),RC(2,`sui-dimmer`),Fu(),rs$1(3,`h4`,4),RC(4,`Properties`),Fu(),rs$1(5,`table`,7)(6,`thead`)(7,`tr`)(8,`th`),RC(9,`Property`),Fu(),rs$1(10,`th`),RC(11,`Description`),Fu(),rs$1(12,`th`),RC(13,`Type`),Fu(),rs$1(14,`th`),RC(15,`Default`),Fu()()(),rs$1(16,`tbody`)(17,`tr`)(18,`td`),RC(19,`suiDimmerAlignment`),Fu(),rs$1(20,`td`),RC(21,`Specifies the dimmer content position. Allowed values could be `),rs$1(22,`span`,8),RC(23,`'top'`),Fu(),RC(24,` | `),rs$1(25,`span`,8),RC(26,`'bottom'`),Fu(),RC(27,` | `),rs$1(28,`span`,8),RC(29,`null`),Fu()(),rs$1(30,`td`)(31,`div`,9),RC(32,`string`),Fu()(),rs$1(33,`td`)(34,`div`,10),RC(35,`top`),Fu()()(),rs$1(36,`tr`)(37,`td`),RC(38,`suiDimmerBlurring`),Fu(),rs$1(39,`td`),RC(40,`Determine if the dimmer should blur the background`),Fu(),rs$1(41,`td`)(42,`div`,9),RC(43,`boolean `),Fu()(),rs$1(44,`td`)(45,`div`,10),RC(46,`false `),Fu()()(),rs$1(47,`tr`)(48,`td`),RC(49,`suiDimmerInverted`),Fu(),rs$1(50,`td`),RC(51,`Determine if the dimmer should invert its colours`),Fu(),rs$1(52,`td`)(53,`div`,9),RC(54,`boolean `),Fu()(),rs$1(55,`td`)(56,`div`,10),RC(57,`false `),Fu()()(),rs$1(58,`tr`)(59,`td`),RC(60,`suiDimmerSimple`),Fu(),rs$1(61,`td`),RC(62,`Show a simple dimmer`),Fu(),rs$1(63,`td`)(64,`div`,9),RC(65,`boolean `),Fu()(),rs$1(66,`td`)(67,`div`,10),RC(68,`false `),Fu()()(),rs$1(69,`tr`)(70,`td`),RC(71,`suiDimmerFullPage`),Fu(),rs$1(72,`td`),RC(73,`Determine if the dimmer should cover the entire page`),Fu(),rs$1(74,`td`)(75,`div`,9),RC(76,`boolean `),Fu()(),rs$1(77,`td`)(78,`div`,10),RC(79,`false `),Fu()()(),rs$1(80,`tr`)(81,`td`),RC(82,`suiCloseOnClick`),Fu(),rs$1(83,`td`),RC(84,`Determine if the dimmer should be closed when the mask or any other location is clicked`),Fu(),rs$1(85,`td`)(86,`div`,9),RC(87,`boolean `),Fu()(),rs$1(88,`td`)(89,`div`,10),RC(90,`true `),Fu()()(),rs$1(91,`tr`)(92,`td`),RC(93,`disabled`),Fu(),rs$1(94,`td`),RC(95,`Stop the dimmer from responding to actions`),Fu(),rs$1(96,`td`)(97,`div`,9),RC(98,`boolean `),Fu()(),rs$1(99,`td`)(100,`div`,10),RC(101,`false `),Fu()()(),rs$1(102,`tr`)(103,`td`),RC(104,`dimmed`),Fu(),rs$1(105,`td`),RC(106,`Determines if the dimmer is shown or not. This field supports two way binding following the `),rs$1(107,`code`),RC(108,`[(dimmed)]`),Fu(),RC(109,` syntax. `),Fu(),rs$1(110,`td`)(111,`div`,9),RC(112,`boolean `),Fu()(),rs$1(113,`td`)(114,`div`,10),RC(115,`false `),Fu()()()()(),rs$1(116,`h2`,2),RC(117,`suiDimmerContent`),Fu(),rs$1(118,`h4`,4),RC(119,`Properties`),Fu(),rs$1(120,`table`,7)(121,`thead`)(122,`tr`)(123,`th`),RC(124,`Property`),Fu(),rs$1(125,`th`),RC(126,`Description`),Fu(),rs$1(127,`th`),RC(128,`Type`),Fu(),rs$1(129,`th`),RC(130,`Default`),Fu()()(),Hh(131,`tbody`),rs$1(132,`tfoot`,11)(133,`tr`)(134,`th`,12)(135,`div`,13),RC(136,`No properties for this directive`),Fu()()()()()())}var ho=(()=>{class n{constructor(o){this.snippetSimple=$n,this.snippetSharedTs=Yn,this.snippetContent=Gn,this.snippetPage=Xn,this.snippetActive=Jn,this.snippetDisabled=Kn,this.snippetBlurring=Zn,this.snippetBlurringInverted=qn,this.snippetTopAligned=Qn,this.snippetBottomAligned=eo,this.snippetInverted=to,this.simpleDimmerVisible=!1,this.contentDimmerVisible=!1,this.pageDimmerVisible=!1,this.blurringDimmerVisible=!1,this.blurringDInvertedDimmerVisible=!1,this.topAlignmentDimmerVisible=!1,this.bottomAlignmentDimmerVisible=!1,this.invertedDimmerVisible=!1,o.setTitle(`Dimmer | Ngx Semantic`)}static{this.ɵfac=function(a){return new(a||n)(Ce(tV))}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dimmer`]],standalone:!1,decls:3,vars:2,consts:[[`header`,`Dimmer`,`subHeader`,`A dimmer hides distractions to focus attention on particular content`],[4,`docPageContent`],[`sui-header`,``,`suiDividing`,``],[3,`templateCode`,`componentCode`],[`sui-header`,``],[`docDemo`,``],[3,`templateCode`],[`sui-table`,``,`suiCelled`,``,`suiDefinition`,``],[`sui-label`,``],[`sui-label`,``,`suiColour`,`teal`],[`sui-label`,``,`suiColour`,`grey`],[1,`full-width`],[`colspan`,`4`],[2,`text-align`,`center`]],template:function(a,s){a&1&&(rs$1(0,`doc-page`,0),Lh$1(1,fp,59,18,`div`,1)(2,gp,137,0,`div`,1),Fu()),a&2&&(HD(),Bh$1(`docPageContent`,`definition`),HD(),Bh$1(`docPageContent`,`api`))},dependencies:[wr$1,vr$1,Ri,Oi,fi,U$1,Ys$1,no,oo,ao,so,ro,lo,mo,po,uo,co],styles:[`button[_ngcontent-%COMP%]{margin-bottom:1.2rem!important}`],changeDetection:1})}}return n})();var fo=`<sui-rating suiMaxValue="1"></sui-rating>
`;var go=`<sui-rating
    suiType="star"
    suiValue="3"
    suiMaxValue="4"></sui-rating>
`;var So=`<sui-rating
    suiType="heart"
    suiValue="1"
    suiMaxValue="3"></sui-rating>
`;var vo=`<sui-rating
    suiSize="mini"
    suiType="star"
    suiValue="3"
    suiMaxValue="4"></sui-rating>
<br><br>
<sui-rating
    suiSize="tiny"
    suiType="star"
    suiValue="3"
    suiMaxValue="4"></sui-rating>
<br><br>
<sui-rating
    suiSize="small"
    suiType="star"
    suiValue="3"
    suiMaxValue="4"></sui-rating>
<br><br>
<sui-rating
    suiType="star"
    suiValue="3"
    suiMaxValue="4"></sui-rating>
<br><br>
<sui-rating
    suiSize="large"
    suiType="star"
    suiValue="3"
    suiMaxValue="4"></sui-rating>
<br><br>
<sui-rating
    suiSize="huge"
    suiType="star"
    suiValue="3"
    suiMaxValue="4"></sui-rating>
<br><br>
<sui-rating
    suiSize="huge"
    suiType="star"
    suiValue="3"
    suiMaxValue="4"></sui-rating>
<br><br>
<sui-rating
    suiSize="massive"
    suiType="star"
    suiValue="3"
    suiMaxValue="4"></sui-rating>
`;var It=(()=>{class n extends Un$1{set suiValue(o){this.value!==o&&(this.value=+o)}get suiValue(){return this.value}set suiMaxValue(o){this.maxValue=+o,this.generateRatingsArray()}get suiMaxValue(){return this.maxValue}get classes(){return[`ui`,this.suiSize,this.suiType,J.getPropClass(this.suiReadOnly,`read-only`),`rating`,J.getPropClass(this.hoverValue>0,`selected`)].join(` `)}constructor(){super(),this.changeDetectorRef=g(Ng),this.valueChanged=new tt,this.suiSize=null,this.suiType=null,this.suiReadOnly=!1,this.suiClearable=!1,this.ratingsArray=[],this.hoverValue=0,this.value=0,this.maxValue=5,this.controlValueChangeFn=()=>{},this.generateRatingsArray()}onClick(o){this.suiReadOnly||(this.suiClearable&&this.suiValue===o&&(o=0),this.suiValue!==o&&(this.controlValueChangeFn(o),this.valueChanged.emit(o)),this.suiValue=o)}onHover(o){this.suiReadOnly?this.hoverValue=0:this.hoverValue=o}onUnhover(){this.suiReadOnly||(this.hoverValue=0)}writeValue(o){this.suiValue=o,this.changeDetectorRef.markForCheck()}registerOnChange(o){this.controlValueChangeFn=o}registerOnTouched(o){}setDisabledState(o){}generateRatingsArray(){this.ratingsArray=Array(this.maxValue).fill(0).map((o,a)=>a+1)}static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=(function(){function o(a,s){if(a&1){let u=eC();Pu(0,`i`,1),qh(`click`,function(){let g=Ld$1(u).$implicit,L=tC();return kd$1(L.onClick(g))})(`mouseover`,function(){let g=Ld$1(u).$implicit,L=tC();return kd$1(L.onHover(g))})(`mouseout`,function(){Ld$1(u);let g=tC();return kd$1(g.onUnhover())}),ju()}if(a&2){let u=s.$implicit,p=tC();po$1(`active`,u<=p.suiValue)(`selected`,u<=p.hoverValue)}}return wI({type:n,selectors:[[`sui-rating`]],inputs:{suiSize:`suiSize`,suiType:`suiType`,suiReadOnly:`suiReadOnly`,suiClearable:`suiClearable`,suiValue:`suiValue`,suiMaxValue:`suiMaxValue`},outputs:{valueChanged:`valueChanged`},features:[ys$1([{provide:X,useExisting:ii(()=>n),multi:!0}]),uo$1],decls:2,vars:0,consts:[[1,`icon`,3,`active`,`selected`],[1,`icon`,3,`click`,`mouseover`,`mouseout`]],template:function(s,u){s&1&&qI(0,o,1,4,`i`,0,WI),s&2&&ZI(u.ratingsArray)},styles:[`:host.read-only .icon{cursor:auto}
`],encapsulation:2,changeDetection:1})})()}}return KT([ve$1()],n.prototype,`suiReadOnly`,void 0),KT([ve$1()],n.prototype,`suiClearable`,void 0),n})();var xo=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵmod=Cn({type:n})}static{this.ɵinj=bt({})}}return n})();var Nt=class{constructor(){this.isDefinitionsActive=!0}};var yo=(()=>{class n extends Nt{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-rating-basic-example`]],standalone:!1,features:[uo$1],decls:1,vars:0,consts:[[`suiMaxValue`,`1`]],template:function(a,s){a&1&&Hh(0,`sui-rating`,0)},dependencies:[It],encapsulation:2,changeDetection:1})}}return n})();var Eo=(()=>{class n extends Nt{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-rating-star-example`]],standalone:!1,features:[uo$1],decls:1,vars:0,consts:[[`suiType`,`star`,`suiValue`,`3`,`suiMaxValue`,`4`]],template:function(a,s){a&1&&Hh(0,`sui-rating`,0)},dependencies:[It],encapsulation:2,changeDetection:1})}}return n})();var Co=(()=>{class n extends Nt{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-rating-heart-example`]],standalone:!1,features:[uo$1],decls:1,vars:0,consts:[[`suiType`,`heart`,`suiValue`,`1`,`suiMaxValue`,`3`]],template:function(a,s){a&1&&Hh(0,`sui-rating`,0)},dependencies:[It],encapsulation:2,changeDetection:1})}}return n})();var _o=(()=>{class n extends Nt{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-rating-sizes-example`]],standalone:!1,features:[uo$1],decls:22,vars:0,consts:[[`suiSize`,`mini`,`suiType`,`star`,`suiValue`,`3`,`suiMaxValue`,`4`],[`suiSize`,`tiny`,`suiType`,`star`,`suiValue`,`3`,`suiMaxValue`,`4`],[`suiSize`,`small`,`suiType`,`star`,`suiValue`,`3`,`suiMaxValue`,`4`],[`suiType`,`star`,`suiValue`,`3`,`suiMaxValue`,`4`],[`suiSize`,`large`,`suiType`,`star`,`suiValue`,`3`,`suiMaxValue`,`4`],[`suiSize`,`huge`,`suiType`,`star`,`suiValue`,`3`,`suiMaxValue`,`4`],[`suiSize`,`massive`,`suiType`,`star`,`suiValue`,`3`,`suiMaxValue`,`4`]],template:function(a,s){a&1&&Hh(0,`sui-rating`,0)(1,`br`)(2,`br`)(3,`sui-rating`,1)(4,`br`)(5,`br`)(6,`sui-rating`,2)(7,`br`)(8,`br`)(9,`sui-rating`,3)(10,`br`)(11,`br`)(12,`sui-rating`,4)(13,`br`)(14,`br`)(15,`sui-rating`,5)(16,`br`)(17,`br`)(18,`sui-rating`,5)(19,`br`)(20,`br`)(21,`sui-rating`,6)},dependencies:[It],encapsulation:2,changeDetection:1})}}return n})();function Ep(n,l){n&1&&Hh(0,`doc-rating-basic-example`)}function Cp(n,l){n&1&&Hh(0,`doc-rating-star-example`)}function _p(n,l){n&1&&Hh(0,`doc-rating-heart-example`)}function Dp(n,l){n&1&&Hh(0,`doc-rating-sizes-example`)}function wp(n,l){if(n&1&&(rs$1(0,`div`)(1,`h2`,2),RC(2,`States`),Fu(),rs$1(3,`doc-code-sample`,3)(4,`h3`,4),RC(5,`Rating `),rs$1(6,`span`,5),RC(7,`Flexbox`),Fu()(),rs$1(8,`p`),RC(9,`A basic rating`),Fu(),Lh$1(10,Ep,1,0,`ng-template`,6),Fu(),rs$1(11,`doc-code-sample`,3)(12,`h3`,4),RC(13,`Star`),Fu(),rs$1(14,`p`),RC(15,`A rating can use a set of star icons`),Fu(),Lh$1(16,Cp,1,0,`ng-template`,6),Fu(),rs$1(17,`doc-code-sample`,3)(18,`h3`,4),RC(19,`Heart`),Fu(),rs$1(20,`p`),RC(21,`A rating can use a set of heart icons`),Fu(),Lh$1(22,_p,1,0,`ng-template`,6),Fu(),rs$1(23,`h2`,2),RC(24,`Variations`),Fu(),rs$1(25,`doc-code-sample`,3)(26,`h3`,4),RC(27,`Size`),Fu(),rs$1(28,`p`),RC(29,`A rating can vary in size`),Fu(),Lh$1(30,Dp,1,0,`ng-template`,6),Fu()()),n&2){let o=tC();HD(3),Bh$1(`templateCode`,o.snippetBasic),HD(8),Bh$1(`templateCode`,o.snippetStar),HD(6),Bh$1(`templateCode`,o.snippetHeart),HD(8),Bh$1(`templateCode`,o.snippetSizes)}}function Tp(n,l){n&1&&(rs$1(0,`div`)(1,`h2`,2),RC(2,`sui-rating`),Fu(),rs$1(3,`h4`,4),RC(4,`Properties`),Fu(),rs$1(5,`table`,7)(6,`thead`)(7,`tr`)(8,`th`),RC(9,`Property`),Fu(),rs$1(10,`th`),RC(11,`Description`),Fu(),rs$1(12,`th`),RC(13,`Type`),Fu(),rs$1(14,`th`),RC(15,`Default`),Fu()()(),rs$1(16,`tbody`)(17,`tr`)(18,`td`),RC(19,`suiSize`),Fu(),rs$1(20,`td`),RC(21,`Set the rating size. Allowed values could be `),rs$1(22,`span`,8),RC(23,`mini`),Fu(),RC(24,` | `),rs$1(25,`span`,8),RC(26,`tiny`),Fu(),RC(27,` | `),rs$1(28,`span`,8),RC(29,`small`),Fu(),RC(30,` | `),rs$1(31,`span`,8),RC(32,`medium`),Fu(),RC(33,` | `),rs$1(34,`span`,8),RC(35,`big`),Fu(),RC(36,` | `),rs$1(37,`span`,8),RC(38,`huge`),Fu(),RC(39,` | `),rs$1(40,`span`,8),RC(41,`massive`),Fu(),RC(42,` | `),rs$1(43,`span`,8),RC(44,`null`),Fu()(),rs$1(45,`td`)(46,`div`,5),RC(47,` string `),Fu()(),rs$1(48,`td`)(49,`div`,9),RC(50,` null `),Fu()()(),rs$1(51,`tr`)(52,`td`),RC(53,`suiType`),Fu(),rs$1(54,`td`),RC(55,`Specifies a icon to use. Cannot be used together with url. Allowed values could be `),rs$1(56,`span`,8),RC(57,`star`),Fu(),RC(58,` | `),rs$1(59,`span`,8),RC(60,`heart`),Fu(),RC(61,` | `),rs$1(62,`span`,8),RC(63,`null`),Fu()(),rs$1(64,`td`)(65,`div`,5),RC(66,` string`),Fu()(),rs$1(67,`td`)(68,`div`,9),RC(69,` null`),Fu()()(),rs$1(70,`tr`)(71,`td`),RC(72,`suiReadOnly `),Fu(),rs$1(73,`td`),RC(74,` Setting to true or false will determine if users can change the rating value `),Fu(),rs$1(75,`td`)(76,`div`,5),RC(77,` boolean `),Fu()(),rs$1(78,`td`)(79,`div`,9),RC(80,` false `),Fu()()(),rs$1(81,`tr`)(82,`td`),RC(83,`suiClearable`),Fu(),rs$1(84,`td`),RC(85,` Setting to true or false will determine if clicking on the value would reset it `),Fu(),rs$1(86,`td`)(87,`div`,5),RC(88,` boolean `),Fu()(),rs$1(89,`td`)(90,`div`,9),RC(91,` false `),Fu()()()()(),rs$1(92,`h4`,4),RC(93,`Events`),Fu(),rs$1(94,`table`,7)(95,`thead`)(96,`tr`)(97,`th`),RC(98,`Event`),Fu(),rs$1(99,`th`),RC(100,`Description`),Fu(),rs$1(101,`th`),RC(102,`Type`),Fu()()(),rs$1(103,`tbody`)(104,`tr`)(105,`td`),RC(106,`valueChanged `),Fu(),rs$1(107,`td`),RC(108,`Fired when the rating value is changed. Also supports `),rs$1(109,`code`),RC(110,`[(ngModel)]`),Fu(),RC(111,` syntax`),Fu(),rs$1(112,`td`)(113,`div`,5),RC(114,` number `),Fu()()()()()())}var Do=(()=>{class n{constructor(o){this.snippetBasic=fo,this.snippetStar=go,this.snippetHeart=So,this.snippetSizes=vo,this.isDefinitionsActive=!0,o.setTitle(`Rating | Ngx Semantic`)}static{this.ɵfac=function(a){return new(a||n)(Ce(tV))}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-rating`]],standalone:!1,decls:3,vars:2,consts:[[`header`,`Rating`,`subHeader`,`A rating indicates user interest in content`],[4,`docPageContent`],[`sui-header`,``,`suiDividing`,``],[3,`templateCode`],[`sui-header`,``],[`sui-label`,``,`suiColour`,`teal`],[`docDemo`,``],[`sui-table`,``,`suiCelled`,``,`suiDefinition`,``],[`sui-label`,``],[`sui-label`,``,`suiColour`,`grey`]],template:function(a,s){a&1&&(rs$1(0,`doc-page`,0),Lh$1(1,wp,31,4,`div`,1)(2,Tp,115,0,`div`,1),Fu()),a&2&&(HD(),Bh$1(`docPageContent`,`definition`),HD(),Bh$1(`docPageContent`,`api`))},dependencies:[wr$1,vr$1,Ri,Oi,fi,U$1,Ys$1,yo,Eo,Co,_o],encapsulation:2,changeDetection:1})}}return n})();var wo=`<sui-search
    suiPlaceholder="Common passwords..."
    [suiOptionsLookup]="searchText">
</sui-search>
`;var To=`<sui-search
    suiShowIcon
    suiPlaceholder="Common passwords..."
    [suiOptionsLookup]="searchText">
</sui-search>
`;var Mo=`<sui-search
    suiShowIcon
    suiPlaceholder="Common animals..."
    [suiOptionsLookup]="searchCategories">
</sui-search>
`;var Io=`<sui-search
    suiShowIcon
    suiPlaceholder="Search countries..."
    [suiOptions]="countries">
</sui-search>
`;var ko=`countries = [
  { title: 'Andorra' },
  { title: 'United Arab Emirates' },
  { title: 'Afghanistan' },
  { title: 'Antigua' },
  { title: 'Anguilla' },
  { title: 'Albania' },
  { title: 'Armenia' },
  { title: 'Netherlands Antilles' },
  { title: 'Angola' },
  { title: 'Argentina' },
  { title: 'American Samoa' },
  { title: 'Austria' },
  { title: 'Australia' },
  { title: 'Aruba' },
  { title: 'Aland Islands' },
  { title: 'Azerbaijan' },
  { title: 'Bosnia' },
  { title: 'Barbados' },
  { title: 'Bangladesh' },
  { title: 'Belgium' },
  { title: 'Burkina Faso' },
  { title: 'Bulgaria' },
  { title: 'Bahrain' },
  { title: 'Burundi' }
];
`;var Po=`<sui-search
    suiShowIcon
    suiPlaceholder="Search countries..."
    [suiOptions]="categoryContent">
</sui-search>
`;var Ao=`categoryContent = [
  { category: 'South America', title: 'Brazil' },
  { category: 'South America', title: 'Peru' },
  { category: 'North America', title: 'Canada' },
  { category: 'Asia', title: 'South Korea' },
  { category: 'Asia', title: 'Japan' },
  { category: 'Asia', title: 'China' },
  { category: 'Europe', title: 'Denmark' },
  { category: 'Europe', title: 'England' },
  { category: 'Europe', title: 'France' },
  { category: 'Europe', title: 'Germany' },
  { category: 'Africa', title: 'Ethiopia' },
  { category: 'Africa', title: 'Nigeria' },
  { category: 'Africa', title: 'Zimbabwe' }
];
`;var Fo=`<sui-search
    suiLoading
    suiPlaceholder="Search..."
    [suiOptions]="blankOptions">
</sui-search>
`;var Vo=`<sui-search
    disabled
    suiShowIcon
    suiPlaceholder="Search animals..."
    [suiOptions]="blankOptions">
</sui-search>
`;var Bo=`<sui-search
    suiFluid
    suiShowIcon
    suiPlaceholder="Search animals..."
    [suiOptionsLookup]="searchCategories">
</sui-search>
`;var Oo=`<sui-search
    suiShowIcon
    suiAlignment="right"
    suiPlaceholder="Search animals..."
    [suiOptionsLookup]="searchCategories">
</sui-search>
`;var $e=class n{constructor(){this.blankOptions=[],this.countries=[{title:`Andorra`},{title:`United Arab Emirates`},{title:`Afghanistan`},{title:`Antigua`},{title:`Anguilla`},{title:`Albania`},{title:`Armenia`},{title:`Netherlands Antilles`},{title:`Angola`},{title:`Argentina`},{title:`American Samoa`},{title:`Austria`},{title:`Australia`},{title:`Aruba`},{title:`Aland Islands`},{title:`Azerbaijan`},{title:`Bosnia`},{title:`Barbados`},{title:`Bangladesh`},{title:`Belgium`},{title:`Burkina Faso`},{title:`Bulgaria`},{title:`Bahrain`},{title:`Burundi`}],this.categoryContent=[{category:`South America`,title:`Brazil`},{category:`South America`,title:`Peru`},{category:`North America`,title:`Canada`},{category:`Asia`,title:`South Korea`},{category:`Asia`,title:`Japan`},{category:`Asia`,title:`China`},{category:`Europe`,title:`Denmark`},{category:`Europe`,title:`England`},{category:`Europe`,title:`France`},{category:`Europe`,title:`Germany`},{category:`Africa`,title:`Ethiopia`},{category:`Africa`,title:`Nigeria`},{category:`Africa`,title:`Zimbabwe`}]}searchText(l){return B(this,null,function*(){let o=`https://api.semantic-ui.com/search/${l}`;return n.callUrl(o)})}searchCategories(l){return B(this,null,function*(){let o=`https://api.semantic-ui.com/search/category/${l}`;return n.callUrl(o)})}static callUrl(l){return B(this,null,function*(){try{return(yield(yield fetch(l)).json()).results}catch(o){return[]}})}};var Lo=(()=>{class n extends $e{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-search-basic-example`]],standalone:!1,features:[uo$1],decls:1,vars:1,consts:[[`suiPlaceholder`,`Common passwords...`,3,`suiOptionsLookup`]],template:function(a,s){a&1&&Hh(0,`sui-search`,0),a&2&&Bh$1(`suiOptionsLookup`,s.searchText)},dependencies:[He],encapsulation:2,changeDetection:1})}}return n})();var Ho=(()=>{class n extends $e{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-search-basic-alt-example`]],standalone:!1,features:[uo$1],decls:1,vars:1,consts:[[`suiShowIcon`,``,`suiPlaceholder`,`Common passwords...`,3,`suiOptionsLookup`]],template:function(a,s){a&1&&Hh(0,`sui-search`,0),a&2&&Bh$1(`suiOptionsLookup`,s.searchText)},dependencies:[He],encapsulation:2,changeDetection:1})}}return n})();var Ro=(()=>{class n extends $e{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-search-category-example`]],standalone:!1,features:[uo$1],decls:1,vars:1,consts:[[`suiShowIcon`,``,`suiPlaceholder`,`Common animals...`,3,`suiOptionsLookup`]],template:function(a,s){a&1&&Hh(0,`sui-search`,0),a&2&&Bh$1(`suiOptionsLookup`,s.searchCategories)},dependencies:[He],encapsulation:2,changeDetection:1})}}return n})();var Wo=(()=>{class n extends $e{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-search-local-search-example`]],standalone:!1,features:[uo$1],decls:1,vars:1,consts:[[`suiShowIcon`,``,`suiPlaceholder`,`Search countries...`,3,`suiOptions`]],template:function(a,s){a&1&&Hh(0,`sui-search`,0),a&2&&Bh$1(`suiOptions`,s.countries)},dependencies:[He],encapsulation:2,changeDetection:1})}}return n})();var zo=(()=>{class n extends $e{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-search-local-category-search-example`]],standalone:!1,features:[uo$1],decls:1,vars:1,consts:[[`suiShowIcon`,``,`suiPlaceholder`,`Search countries...`,3,`suiOptions`]],template:function(a,s){a&1&&Hh(0,`sui-search`,0),a&2&&Bh$1(`suiOptions`,s.categoryContent)},dependencies:[He],encapsulation:2,changeDetection:1})}}return n})();var No=(()=>{class n extends $e{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-search-loading-example`]],standalone:!1,features:[uo$1],decls:1,vars:1,consts:[[`suiLoading`,``,`suiPlaceholder`,`Search...`,3,`suiOptions`]],template:function(a,s){a&1&&Hh(0,`sui-search`,0),a&2&&Bh$1(`suiOptions`,s.blankOptions)},dependencies:[He],encapsulation:2,changeDetection:1})}}return n})();var jo=(()=>{class n extends $e{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-search-disabled-example`]],standalone:!1,features:[uo$1],decls:1,vars:1,consts:[[`disabled`,``,`suiShowIcon`,``,`suiPlaceholder`,`Search animals...`,3,`suiOptions`]],template:function(a,s){a&1&&Hh(0,`sui-search`,0),a&2&&Bh$1(`suiOptions`,s.blankOptions)},dependencies:[He],encapsulation:2,changeDetection:1})}}return n})();var Uo=(()=>{class n extends $e{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-search-fluid-example`]],standalone:!1,features:[uo$1],decls:1,vars:1,consts:[[`suiFluid`,``,`suiShowIcon`,``,`suiPlaceholder`,`Search animals...`,3,`suiOptionsLookup`]],template:function(a,s){a&1&&Hh(0,`sui-search`,0),a&2&&Bh$1(`suiOptionsLookup`,s.searchCategories)},dependencies:[He],encapsulation:2,changeDetection:1})}}return n})();var $o=(()=>{class n extends $e{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-search-aligned-example`]],standalone:!1,features:[uo$1],decls:1,vars:1,consts:[[`suiShowIcon`,``,`suiAlignment`,`right`,`suiPlaceholder`,`Search animals...`,3,`suiOptionsLookup`]],template:function(a,s){a&1&&Hh(0,`sui-search`,0),a&2&&Bh$1(`suiOptionsLookup`,s.searchCategories)},dependencies:[He],encapsulation:2,changeDetection:1})}}return n})();function Wp(n,l){n&1&&Hh(0,`doc-search-basic-example`)}function zp(n,l){n&1&&Hh(0,`doc-search-basic-alt-example`)}function Np(n,l){n&1&&Hh(0,`doc-search-category-example`)}function jp(n,l){n&1&&Hh(0,`doc-search-local-search-example`)}function Up(n,l){n&1&&Hh(0,`doc-search-local-category-search-example`)}function $p(n,l){n&1&&Hh(0,`doc-search-loading-example`)}function Yp(n,l){n&1&&Hh(0,`doc-search-disabled-example`)}function Gp(n,l){n&1&&Hh(0,`doc-search-fluid-example`)}function Xp(n,l){n&1&&Hh(0,`doc-search-aligned-example`)}function Jp(n,l){if(n&1&&(rs$1(0,`div`)(1,`h2`,2),RC(2,`Type`),Fu(),rs$1(3,`doc-code-sample`,3)(4,`h3`,4),RC(5,`Search`),Fu(),rs$1(6,`p`),RC(7,`A basic search element`),Fu(),Lh$1(8,Wp,1,0,`ng-template`,5),Fu(),rs$1(9,`doc-code-sample`,3),Lh$1(10,zp,1,0,`ng-template`,5),Fu(),rs$1(11,`doc-code-sample`,3)(12,`h3`,4),RC(13,`Category`),Fu(),rs$1(14,`p`),RC(15,`A search can display results from remote content ordered by categories`),Fu(),Lh$1(16,Np,1,0,`ng-template`,5),Fu(),rs$1(17,`doc-code-sample`,6)(18,`h3`,4),RC(19,`Local Search`),Fu(),rs$1(20,`p`),RC(21,`A search can look for results inside a static local source.`),Fu(),Lh$1(22,jp,1,0,`ng-template`,5),Fu(),rs$1(23,`doc-code-sample`,6)(24,`h3`,4),RC(25,`Local Category Search`),Fu(),rs$1(26,`p`),RC(27,`A search can look for category results inside a static local source.`),Fu(),Lh$1(28,Up,1,0,`ng-template`,5),Fu(),Hh(29,`br`),rs$1(30,`h2`,2),RC(31,`States`),Fu(),rs$1(32,`doc-code-sample`,3)(33,`h3`,4),RC(34,`Loading`),Fu(),rs$1(35,`p`),RC(36,`A search can show a loading indicator.`),Fu(),Lh$1(37,$p,1,0,`ng-template`,5),Fu(),Hh(38,`br`),rs$1(39,`h2`,2),RC(40,`Variations`),Fu(),rs$1(41,`doc-code-sample`,3)(42,`h3`,4),RC(43,`Disabled`),Fu(),rs$1(44,`p`),RC(45,`A search can show it is currently unable to be interacted with.`),Fu(),Lh$1(46,Yp,1,0,`ng-template`,5),Fu(),rs$1(47,`doc-code-sample`,3)(48,`h3`,4),RC(49,`Fluid`),Fu(),rs$1(50,`p`),RC(51,`A search can have its results take up the width of its container.`),Fu(),Lh$1(52,Gp,1,0,`ng-template`,5),Fu(),rs$1(53,`doc-code-sample`,3)(54,`h3`,4),RC(55,`Aligned`),Fu(),rs$1(56,`p`),RC(57,`A search can have its results aligned to its left or right container edge.`),Fu(),Lh$1(58,Xp,1,0,`ng-template`,5),Fu()()),n&2){let o=tC();HD(3),Bh$1(`templateCode`,o.snippetBasic),HD(6),Bh$1(`templateCode`,o.snippetBasicAlt),HD(2),Bh$1(`templateCode`,o.snippetCategory),HD(6),Bh$1(`templateCode`,o.snippetLocalSearch)(`componentCode`,o.snippetLocalSearchTs),HD(6),Bh$1(`templateCode`,o.snippetLocalCategorySearch)(`componentCode`,o.snippetLocalCategorySearchTs),HD(9),Bh$1(`templateCode`,o.snippetLoading),HD(9),Bh$1(`templateCode`,o.snippetDisabled),HD(6),Bh$1(`templateCode`,o.snippetFluid),HD(6),Bh$1(`templateCode`,o.snippetAligned)}}function Kp(n,l){n&1&&(rs$1(0,`div`)(1,`h2`,2),RC(2,`sui-search`),Fu(),rs$1(3,`h4`,4),RC(4,`Properties`),Fu(),rs$1(5,`table`,7)(6,`thead`)(7,`tr`)(8,`th`),RC(9,`Property`),Fu(),rs$1(10,`th`),RC(11,`Description`),Fu(),rs$1(12,`th`),RC(13,`Type`),Fu(),rs$1(14,`th`),RC(15,`Default`),Fu()()(),rs$1(16,`tbody`)(17,`tr`)(18,`td`),RC(19,`suiAlignment`),Fu(),rs$1(20,`td`),RC(21,`Set the search result alignment. Allowed values could be `),rs$1(22,`span`,8),RC(23,`right`),Fu(),RC(24,` | `),rs$1(25,`span`,8),RC(26,`null`),Fu()(),rs$1(27,`td`)(28,`div`,9),RC(29,` string `),Fu()(),rs$1(30,`td`)(31,`div`,10),RC(32,` null `),Fu()()(),rs$1(33,`tr`)(34,`td`),RC(35,`suiPlaceholder`),Fu(),rs$1(36,`td`),RC(37,`Set the search input placeholder text. `),Fu(),rs$1(38,`td`)(39,`div`,9),RC(40,` string `),Fu()(),rs$1(41,`td`)(42,`div`,10),RC(43,` null `),Fu()()(),rs$1(44,`tr`)(45,`td`),RC(46,`suiSearchDelay`),Fu(),rs$1(47,`td`),RC(48,`Set the delay (in milliseconds) before a search is started. Typing again restarts the delay, and only the latest search shows its results. `),Fu(),rs$1(49,`td`)(50,`div`,9),RC(51,` number `),Fu()(),rs$1(52,`td`)(53,`div`,10),RC(54,` 200 `),Fu()()(),rs$1(55,`tr`)(56,`td`),RC(57,`suiShowIcon`),Fu(),rs$1(58,`td`),RC(59,`Determine whether or not to show the search icon `),Fu(),rs$1(60,`td`)(61,`div`,9),RC(62,` boolean `),Fu()(),rs$1(63,`td`)(64,`div`,10),RC(65,` false `),Fu()()(),rs$1(66,`tr`)(67,`td`),RC(68,`disabled`),Fu(),rs$1(69,`td`),RC(70,`Determine whether or not to disable the search functionality `),Fu(),rs$1(71,`td`)(72,`div`,9),RC(73,` boolean `),Fu()(),rs$1(74,`td`)(75,`div`,10),RC(76,` false `),Fu()()(),rs$1(77,`tr`)(78,`td`),RC(79,`suiFluid`),Fu(),rs$1(80,`td`),RC(81,`Determine whether or not the search results fill the width of their container `),Fu(),rs$1(82,`td`)(83,`div`,9),RC(84,` boolean `),Fu()(),rs$1(85,`td`)(86,`div`,10),RC(87,` false `),Fu()()(),rs$1(88,`tr`)(89,`td`),RC(90,`suiLoading`),Fu(),rs$1(91,`td`),RC(92,`Determine whether or not to manually override the loading icon display `),Fu(),rs$1(93,`td`)(94,`div`,9),RC(95,` boolean `),Fu()(),rs$1(96,`td`)(97,`div`,10),RC(98,` false `),Fu()()(),rs$1(99,`tr`)(100,`td`),RC(101,`suiOptions`),Fu(),rs$1(102,`td`),RC(103,`The options available to search. Cannot be used in conjunction with `),rs$1(104,`code`),RC(105,`suiOptionsLookup`),Fu()(),rs$1(106,`td`)(107,`div`,9),RC(108,` Array<{title: string, category: string (optional), description: string (optional)}> `),Fu()(),rs$1(109,`td`)(110,`div`,10),RC(111,` null `),Fu()()(),rs$1(112,`tr`)(113,`td`),RC(114,`suiOptionsLookup`),Fu(),rs$1(115,`td`),RC(116,`A function to asynchronously search a remote resource with the provided query. Cannot be used in conjunction with `),rs$1(117,`code`),RC(118,`suiOptions`),Fu()(),rs$1(119,`td`)(120,`div`,9),RC(121,` (query: string) => Promise<Array<{title: string, category: string (optional), description: string (optional)}>> `),Fu()(),rs$1(122,`td`)(123,`div`,10),RC(124,` null `),Fu()()()()(),rs$1(125,`h4`,4),RC(126,`Events`),Fu(),rs$1(127,`table`,7)(128,`thead`)(129,`tr`)(130,`th`),RC(131,`Property`),Fu(),rs$1(132,`th`),RC(133,`Description`),Fu(),rs$1(134,`th`),RC(135,`Type`),Fu()()(),rs$1(136,`tbody`)(137,`tr`)(138,`td`),RC(139,`suiResultSelected`),Fu(),rs$1(140,`td`),RC(141,`Fired when a result is selected. `),Fu(),rs$1(142,`td`)(143,`div`,9),RC(144,` {title: string, category: string, description: string} `),Fu()()()()()())}var Yo=(()=>{class n{constructor(o){this.snippetBasic=wo,this.snippetBasicAlt=To,this.snippetCategory=Mo,this.snippetLocalSearch=Io,this.snippetLocalSearchTs=ko,this.snippetLocalCategorySearch=Po,this.snippetLocalCategorySearchTs=Ao,this.snippetLoading=Fo,this.snippetDisabled=Vo,this.snippetFluid=Bo,this.snippetAligned=Oo,this.blankOptions=[],this.countries=[{title:`Andorra`},{title:`United Arab Emirates`},{title:`Afghanistan`},{title:`Antigua`},{title:`Anguilla`},{title:`Albania`},{title:`Armenia`},{title:`Netherlands Antilles`},{title:`Angola`},{title:`Argentina`},{title:`American Samoa`},{title:`Austria`},{title:`Australia`},{title:`Aruba`},{title:`Aland Islands`},{title:`Azerbaijan`},{title:`Bosnia`},{title:`Barbados`},{title:`Bangladesh`},{title:`Belgium`},{title:`Burkina Faso`},{title:`Bulgaria`},{title:`Bahrain`},{title:`Burundi`}],this.categoryContent=[{category:`South America`,title:`Brazil`},{category:`South America`,title:`Peru`},{category:`North America`,title:`Canada`},{category:`Asia`,title:`South Korea`},{category:`Asia`,title:`Japan`},{category:`Asia`,title:`China`},{category:`Europe`,title:`Denmark`},{category:`Europe`,title:`England`},{category:`Europe`,title:`France`},{category:`Europe`,title:`Germany`},{category:`Africa`,title:`Ethiopia`},{category:`Africa`,title:`Nigeria`},{category:`Africa`,title:`Zimbabwe`}],o.setTitle(`Search | Ngx Semantic`)}searchText(o){return B(this,null,function*(){let a=`https://api.semantic-ui.com/search/${o}`;return n.callUrl(a)})}searchCategories(o){return B(this,null,function*(){let a=`https://api.semantic-ui.com/search/category/${o}`;return n.callUrl(a)})}static callUrl(o){return B(this,null,function*(){try{return(yield(yield fetch(o)).json()).results}catch(a){return[]}})}static{this.ɵfac=function(a){return new(a||n)(Ce(tV))}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-search`]],standalone:!1,decls:3,vars:2,consts:[[`header`,`Search`,`subHeader`,`A search module allows a user to query for results from a selection of data`],[4,`docPageContent`],[`sui-header`,``,`suiDividing`,``],[3,`templateCode`],[`sui-header`,``],[`docDemo`,``],[3,`templateCode`,`componentCode`],[`sui-table`,``,`suiCelled`,``,`suiDefinition`,``],[`sui-label`,``],[`sui-label`,``,`suiColour`,`teal`],[`sui-label`,``,`suiColour`,`grey`]],template:function(a,s){a&1&&(rs$1(0,`doc-page`,0),Lh$1(1,Jp,59,11,`div`,1)(2,Kp,145,0,`div`,1),Fu()),a&2&&(HD(),Bh$1(`docPageContent`,`definition`),HD(),Bh$1(`docPageContent`,`api`))},dependencies:[wr$1,vr$1,Ri,Oi,fi,U$1,Ys$1,Lo,Ho,Ro,Wo,zo,No,jo,Uo,$o],encapsulation:2,changeDetection:1})}}return n})();var Go=`<sui-tabs>
  <sui-tab
    suiTitle="HTML">
    <h3>HTML</h3>
    <p>
      HTML (HyperText Markup Language) is the most basic building block of
      the Web. It describes and defines the content of a webpage along with
      the basic layout of the webpage. Other technologies besides HTML are
      generally used to describe a web page's appearance/presentation (CSS)
      or functionality/ behavior (JavaScript).
    </p>
    <a href="https://developer.mozilla.org/en-US/docs/Web/HTML">developer.mozilla.org</a>
  </sui-tab>
  <sui-tab
    suiTitle="CSS">
    <h3>CSS</h3>
    <p>
      Cascading Style Sheets (CSS) is a stylesheet language used to describe
      the presentation of a document written in HTML or XML (including XML
      dialects such as SVG or XHTML). CSS describes how elements should be
      rendered on screen, on paper, in speech, or on other media.
    </p>
    <a href="https://developer.mozilla.org/en-US/docs/Web/CSS">developer.mozilla.org</a>
  </sui-tab>
  <sui-tab
    suiTitle="JavaScript">
    <h3>JavaScript</h3>
    <p>
      JavaScript (JS) is a lightweight interpreted or JIT-compiled
      programming language with first-class functions. While it is most
      well-known as the scripting language for Web pages, many non-browser
      environments also use it, such as Node.js, Apache CouchDB and Adobe
      Acrobat. JavaScript is a prototype-based, multi-paradigm, dynamic
      language, supporting object-oriented, imperative, and declarative
      (e.g. functional programming) styles.
    </p>
    <a href="https://developer.mozilla.org/en-US/docs/Web/javascript">developer.mozilla.org</a>
  </sui-tab>
</sui-tabs>
`;var Xo=`<sui-tabs
  suiTabType="pointing">
  <sui-tab
    suiTitle="Circle">
    Circle
  </sui-tab>
  <sui-tab
    suiTitle="Box">
    Box
  </sui-tab>
  <sui-tab
    suiTitle="Triangle">
    Triangle
  </sui-tab>
</sui-tabs>
`;var Jo=`<sui-tabs
  suiTabType="text">
  <sui-tab
    suiTitle="Circle">
    Circle
  </sui-tab>
  <sui-tab
    suiTitle="Box">
    Box
  </sui-tab>
  <sui-tab
    suiTitle="Triangle">
    Triangle
  </sui-tab>
</sui-tabs>
`;var Ko=`<sui-tabs>
  <sui-tab
    suiLoading
    suiTitle="Circle">
    Circle
  </sui-tab>
  <sui-tab
    suiTitle="Box">
    Box
  </sui-tab>
  <sui-tab
    suiTitle="Triangle">
    Triangle
  </sui-tab>
</sui-tabs>
`;var Zo=`<sui-tabs>
  <sui-tab
    suiTitle="Circle">
    Circle
  </sui-tab>
  <sui-tab
    suiTitle="Box">
    Box
  </sui-tab>
  <sui-tab
    disabled
    suiTitle="Secret Triangle">
    Triangle
  </sui-tab>
</sui-tabs>
`;var qo=`<sui-tabs
  suiTabType="secondary"
  suiTabMenuPosition="bottom">
  <sui-tab
    suiTitle="Circle">
    Circle
  </sui-tab>
  <sui-tab
    suiTitle="Box">
    Box
  </sui-tab>
  <sui-tab
    suiTitle="Triangle">
    Triangle
  </sui-tab>
</sui-tabs>
`;var Qo=`<select name="tab-colour"
  [(ngModel)]="tabColour">
  @for (colour of colours; track colour) {
    <option
    [value]="colour">{{colour}}</option>
  }
</select>

<sui-tabs
  suiTabType="pointing"
  [suiColour]="tabColour">
  <sui-tab
    suiTitle="Circle">
    Circle
  </sui-tab>
  <sui-tab
    suiTitle="Box">
    Box
  </sui-tab>
  <sui-tab
    suiTitle="Triangle">
    Triangle
  </sui-tab>
</sui-tabs>
`;var ot=(()=>{class n extends Un$1{constructor(){super(...arguments),this.suiTitle=null,this.suiIcon=null,this.suiLabel=null,this.suiLoading=!1,this.disabled=!1,this.suiLabelColour=null,this.suiLabelCircular=!1}get classes(){return[J.getPropClass(this.suiLoading,`loading`),J.getPropClass(this.disabled,`disabled`)].join(` `)}static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=(function(){let o=[`contentTemplate`],a=[`*`];function s(u,p){u&1&&oC(0)}return wI({type:n,selectors:[[`sui-tab`]],viewQuery:function(p,g){if(p&1&&Qh(o,7),p&2){let L;sC(L=aC())&&(g.contentTemplate=L.first)}},inputs:{suiContent:`suiContent`,suiTitle:`suiTitle`,suiIcon:`suiIcon`,suiLabel:`suiLabel`,suiLoading:`suiLoading`,disabled:`disabled`,suiLabelColour:`suiLabelColour`,suiLabelCircular:`suiLabelCircular`},exportAs:[`suiTab`],features:[uo$1],ngContentSelectors:a,decls:2,vars:0,consts:[[`contentTemplate`,``]],template:function(p,g){p&1&&(rC(),kh$1(0,s,1,0,`ng-template`,null,0,ZC))},encapsulation:2,changeDetection:1})})()}}return KT([ve$1()],n.prototype,`suiLoading`,void 0),KT([ve$1()],n.prototype,`disabled`,void 0),KT([ve$1()],n.prototype,`suiLabelCircular`,void 0),n})();var at=(()=>{class n{constructor(){this.tabs=new Wi,this.suiTabMenuPosition=`top`,this.suiTabType=`basic`,this.suiColour=null,this.suiInverted=!1,this.suiSelectedIndexChanged=new tt,this.selectedTabIndex=0,this.hasTabs=!1,this.currentTab=null}get isSecondary(){return this.suiTabType===`secondary`}get isBasic(){return this.suiTabType===`basic`}get isPointing(){return this.suiTabType===`pointing`}get isText(){return this.suiTabType===`text`}get isBorderless(){return this.suiTabType===`borderless`}get isTop(){return this.suiTabMenuPosition===`top`}get menuAttachment(){return this.suiTabType===`basic`?this.isTop?`top`:`bottom`:null}get segmentAttachment(){return this.suiTabType===`basic`?this.isTop?`bottom attached`:`top attached`:null}changeTab(o,a){if(o.disabled)return;let s=this.selectedTabIndex!==a;this.selectedTabIndex=a,this.setCurrentTab(),s&&this.suiSelectedIndexChanged.emit(this.selectedTabIndex)}isTabSelected(o){return this.selectedTabIndex===o}ngAfterContentChecked(){this.setCurrentTab()}setCurrentTab(){let o=this.tabs.toArray();this.hasTabs=o.length>0,this.currentTab=o[this.selectedTabIndex]}static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=(function(){function o(W,re){W&1&&Gh(0)}function a(W,re){if(W&1&&Lh$1(0,o,1,0,`ng-container`,2),W&2){tC(2);let k=cC(2);Bh$1(`ngTemplateOutlet`,k)}}function s(W,re){W&1&&Gh(0)}function u(W,re){if(W&1&&Lh$1(0,s,1,0,`ng-container`,2),W&2){let k=tC(2);Bh$1(`ngTemplateOutlet`,k.currentTab.contentTemplate)}}function p(W,re){W&1&&Gh(0)}function g(W,re){if(W&1&&Lh$1(0,p,1,0,`ng-container`,2),W&2){tC(2);let k=cC(2);Bh$1(`ngTemplateOutlet`,k)}}function L(W,re){if(W&1&&($I(0,a,1,1,`ng-container`),rs$1(1,`div`,1),$I(2,u,1,1,`ng-container`),Fu(),$I(3,g,1,1,`ng-container`)),W&2){let k=tC();GI(k.isTop?0:-1),HD(),po$1(`loading`,k.currentTab==null?null:k.currentTab.suiLoading),Bh$1(`suiAttached`,k.segmentAttachment),HD(),GI(k.currentTab?2:-1),HD(),GI(k.isTop?-1:3)}}function ae(W,re){if(W&1&&Hh(0,`i`,6),W&2){let k=tC().$implicit;Bh$1(`suiIconType`,k.suiIcon)}}function Pe(W,re){if(W&1&&(rs$1(0,`div`,7),RC(1),Fu()),W&2){let k=tC().$implicit;Bh$1(`suiColour`,k.suiLabelColour)(`suiCircular`,k.suiLabelCircular),HD(),Hu(` `,k.suiLabel,` `)}}function Z(W,re){if(W&1){let k=eC();rs$1(0,`div`,5),Wh(`click`,function(){let Le=Ld$1(k),Yt=Le.$implicit,pi=Le.$index,ui=tC(2);return kd$1(ui.changeTab(Yt,pi))}),$I(1,ae,1,1,`i`,6),RC(2),$I(3,Pe,2,3,`div`,7),Fu()}if(W&2){let k=re.$implicit,Ft=re.$index,Le=tC(2);Bh$1(`disabled`,k.disabled)(`suiActive`,Le.isTabSelected(Ft)),HD(),GI(k.suiIcon?1:-1),HD(),Hu(` `,k.suiTitle,` `),HD(),GI(k.suiLabel?3:-1)}}function mt(W,re){if(W&1&&(rs$1(0,`div`,3),qI(1,Z,4,5,`div`,4,WI),Fu()),W&2){let k=tC();Bh$1(`suiInverted`,k.suiInverted)(`suiColour`,k.suiColour)(`suiAttached`,k.menuAttachment)(`suiTabular`,k.isBasic)(`suiSecondary`,k.isSecondary)(`suiPointing`,k.isPointing)(`suiText`,k.isText)(`suiBorderless`,k.isBorderless),HD(),ZI(k.tabs)}}return wI({type:n,selectors:[[`sui-tabs`]],contentQueries:function(re,k,Ft){if(re&1&&Yh(Ft,ot,4),re&2){let Le;sC(Le=aC())&&(k.tabs=Le)}},inputs:{suiTabMenuPosition:`suiTabMenuPosition`,suiTabType:`suiTabType`,suiColour:`suiColour`,suiInverted:`suiInverted`},outputs:{suiSelectedIndexChanged:`suiSelectedIndexChanged`},decls:3,vars:1,consts:[[`tabMenu`,``],[`sui-segment`,``,1,`active`,`tab`,3,`suiAttached`],[4,`ngTemplateOutlet`],[`sui-menu`,``,3,`suiInverted`,`suiColour`,`suiAttached`,`suiTabular`,`suiSecondary`,`suiPointing`,`suiText`,`suiBorderless`],[`suiMenuItem`,``,3,`disabled`,`suiActive`],[`suiMenuItem`,``,3,`click`,`disabled`,`suiActive`],[`sui-icon`,``,3,`suiIconType`],[`sui-label`,``,3,`suiColour`,`suiCircular`]],template:function(re,k){re&1&&($I(0,L,4,6),Lh$1(1,mt,3,8,`ng-template`,null,0,ZC)),re&2&&GI(k.hasTabs?0:-1)},dependencies:[rl$1,Lw,ze,Ft,Tt,we,fi],encapsulation:2})})()}}return KT([ve$1()],n.prototype,`suiInverted`,void 0),n})();var ea=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵmod=Cn({type:n})}static{this.ɵinj=bt({imports:[rl$1,at]})}}return n})();function au(n,l){if(n&1&&(rs$1(0,`option`,1),RC(1),Fu()),n&2){let o=l.$implicit;Bh$1(`value`,o),HD(),lg$1(o)}}var st=class{constructor(){this.isDefinitionsActive=!0,this.colours=[`red`,`orange`,`green`,`blue`,`violet`],this.tabColour=`blue`,this.isTabDisabled=!1}};var ia=(()=>{class n extends st{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-tab-basic-example`]],standalone:!1,features:[uo$1],decls:22,vars:0,consts:[[`suiTitle`,`HTML`],[`href`,`https://developer.mozilla.org/en-US/docs/Web/HTML`],[`suiTitle`,`CSS`],[`href`,`https://developer.mozilla.org/en-US/docs/Web/CSS`],[`suiTitle`,`JavaScript`],[`href`,`https://developer.mozilla.org/en-US/docs/Web/javascript`]],template:function(a,s){a&1&&(rs$1(0,`sui-tabs`)(1,`sui-tab`,0)(2,`h3`),RC(3,`HTML`),Fu(),rs$1(4,`p`),RC(5,` HTML (HyperText Markup Language) is the most basic building block of the Web. It describes and defines the content of a webpage along with the basic layout of the webpage. Other technologies besides HTML are generally used to describe a web page's appearance/presentation (CSS) or functionality/ behavior (JavaScript). `),Fu(),rs$1(6,`a`,1),RC(7,`developer.mozilla.org`),Fu()(),rs$1(8,`sui-tab`,2)(9,`h3`),RC(10,`CSS`),Fu(),rs$1(11,`p`),RC(12,` Cascading Style Sheets (CSS) is a stylesheet language used to describe the presentation of a document written in HTML or XML (including XML dialects such as SVG or XHTML). CSS describes how elements should be rendered on screen, on paper, in speech, or on other media. `),Fu(),rs$1(13,`a`,3),RC(14,`developer.mozilla.org`),Fu()(),rs$1(15,`sui-tab`,4)(16,`h3`),RC(17,`JavaScript`),Fu(),rs$1(18,`p`),RC(19,` JavaScript (JS) is a lightweight interpreted or JIT-compiled programming language with first-class functions. While it is most well-known as the scripting language for Web pages, many non-browser environments also use it, such as Node.js, Apache CouchDB and Adobe Acrobat. JavaScript is a prototype-based, multi-paradigm, dynamic language, supporting object-oriented, imperative, and declarative (e.g. functional programming) styles. `),Fu(),rs$1(20,`a`,5),RC(21,`developer.mozilla.org`),Fu()()())},dependencies:[ot,at],encapsulation:2,changeDetection:1})}}return n})();var na=(()=>{class n extends st{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-tab-pointing-menu-example`]],standalone:!1,features:[uo$1],decls:7,vars:0,consts:[[`suiTabType`,`pointing`],[`suiTitle`,`Circle`],[`suiTitle`,`Box`],[`suiTitle`,`Triangle`]],template:function(a,s){a&1&&(rs$1(0,`sui-tabs`,0)(1,`sui-tab`,1),RC(2,` Circle `),Fu(),rs$1(3,`sui-tab`,2),RC(4,` Box `),Fu(),rs$1(5,`sui-tab`,3),RC(6,` Triangle `),Fu()())},dependencies:[ot,at],encapsulation:2,changeDetection:1})}}return n})();var oa=(()=>{class n extends st{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-tab-text-menu-example`]],standalone:!1,features:[uo$1],decls:7,vars:0,consts:[[`suiTabType`,`text`],[`suiTitle`,`Circle`],[`suiTitle`,`Box`],[`suiTitle`,`Triangle`]],template:function(a,s){a&1&&(rs$1(0,`sui-tabs`,0)(1,`sui-tab`,1),RC(2,` Circle `),Fu(),rs$1(3,`sui-tab`,2),RC(4,` Box `),Fu(),rs$1(5,`sui-tab`,3),RC(6,` Triangle `),Fu()())},dependencies:[ot,at],encapsulation:2,changeDetection:1})}}return n})();var aa=(()=>{class n extends st{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-tab-loading-example`]],standalone:!1,features:[uo$1],decls:7,vars:0,consts:[[`suiLoading`,``,`suiTitle`,`Circle`],[`suiTitle`,`Box`],[`suiTitle`,`Triangle`]],template:function(a,s){a&1&&(rs$1(0,`sui-tabs`)(1,`sui-tab`,0),RC(2,` Circle `),Fu(),rs$1(3,`sui-tab`,1),RC(4,` Box `),Fu(),rs$1(5,`sui-tab`,2),RC(6,` Triangle `),Fu()())},dependencies:[ot,at],encapsulation:2,changeDetection:1})}}return n})();var sa=(()=>{class n extends st{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-tab-disabled-example`]],standalone:!1,features:[uo$1],decls:7,vars:0,consts:[[`suiTitle`,`Circle`],[`suiTitle`,`Box`],[`disabled`,``,`suiTitle`,`Secret Triangle`]],template:function(a,s){a&1&&(rs$1(0,`sui-tabs`)(1,`sui-tab`,0),RC(2,` Circle `),Fu(),rs$1(3,`sui-tab`,1),RC(4,` Box `),Fu(),rs$1(5,`sui-tab`,2),RC(6,` Triangle `),Fu()())},dependencies:[ot,at],encapsulation:2,changeDetection:1})}}return n})();var ra=(()=>{class n extends st{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-tab-positioned-example`]],standalone:!1,features:[uo$1],decls:7,vars:0,consts:[[`suiTabType`,`secondary`,`suiTabMenuPosition`,`bottom`],[`suiTitle`,`Circle`],[`suiTitle`,`Box`],[`suiTitle`,`Triangle`]],template:function(a,s){a&1&&(rs$1(0,`sui-tabs`,0)(1,`sui-tab`,1),RC(2,` Circle `),Fu(),rs$1(3,`sui-tab`,2),RC(4,` Box `),Fu(),rs$1(5,`sui-tab`,3),RC(6,` Triangle `),Fu()())},dependencies:[ot,at],encapsulation:2,changeDetection:1})}}return n})();var la=(()=>{class n extends st{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-tab-coloured-example`]],standalone:!1,features:[uo$1],decls:10,vars:2,consts:[[`name`,`tab-colour`,3,`ngModelChange`,`ngModel`],[3,`value`],[`suiTabType`,`pointing`,3,`suiColour`],[`suiTitle`,`Circle`],[`suiTitle`,`Box`],[`suiTitle`,`Triangle`]],template:function(a,s){a&1&&(rs$1(0,`select`,0),NE(),hg$1(`ngModelChange`,function(p){return FC(s.tabColour,p)||(s.tabColour=p),p}),qI(1,au,2,2,`option`,1,WI),Fu(),rs$1(3,`sui-tabs`,2)(4,`sui-tab`,3),RC(5,` Circle `),Fu(),rs$1(6,`sui-tab`,4),RC(7,` Box `),Fu(),rs$1(8,`sui-tab`,5),RC(9,` Triangle `),Fu()()),a&2&&(pg$1(`ngModel`,s.tabColour),xE(),HD(),ZI(s.colours),HD(2),Bh$1(`suiColour`,s.tabColour))},dependencies:[fi$1,pi$2,Tt$1,ui,Mn,ot,at],encapsulation:2,changeDetection:1})}}return n})();function ru(n,l){n&1&&Hh(0,`doc-tab-basic-example`)}function lu(n,l){n&1&&Hh(0,`doc-tab-pointing-menu-example`)}function du(n,l){n&1&&Hh(0,`doc-tab-text-menu-example`)}function mu(n,l){n&1&&Hh(0,`doc-tab-loading-example`)}function pu(n,l){n&1&&Hh(0,`doc-tab-disabled-example`)}function uu(n,l){n&1&&Hh(0,`doc-tab-positioned-example`)}function cu(n,l){n&1&&Hh(0,`doc-tab-coloured-example`)}function hu(n,l){if(n&1&&(rs$1(0,`div`)(1,`h2`,2),RC(2,`Type`),Fu(),rs$1(3,`doc-code-sample`,3)(4,`h3`,4),RC(5,`Tab`),Fu(),rs$1(6,`p`),RC(7,`A basic tab`),Fu(),Lh$1(8,ru,1,0,`ng-template`,5),Fu(),rs$1(9,`doc-code-sample`,3)(10,`h3`,4),RC(11,`Pointing Menu`),Fu(),rs$1(12,`p`),RC(13,`A tab menu can point to its tab panes`),Fu(),Lh$1(14,lu,1,0,`ng-template`,5),Fu(),rs$1(15,`doc-code-sample`,3)(16,`h3`,4),RC(17,`Text Menu`),Fu(),rs$1(18,`p`),RC(19,`A tab menu can be formatted for text content`),Fu(),Lh$1(20,du,1,0,`ng-template`,5),Fu(),Hh(21,`br`),rs$1(22,`h2`,2),RC(23,`States`),Fu(),rs$1(24,`doc-code-sample`,3)(25,`h3`,4),RC(26,`Loading`),Fu(),rs$1(27,`p`),RC(28,`A tab can display a loading indicator.`),Fu(),Lh$1(29,mu,1,0,`ng-template`,5),Fu(),rs$1(30,`doc-code-sample`,3)(31,`h3`,4),RC(32,`Disabled`),Fu(),rs$1(33,`p`),RC(34,`A tab can be disabled`),Fu(),Lh$1(35,pu,1,0,`ng-template`,5),Fu(),Hh(36,`br`),rs$1(37,`h2`,2),RC(38,`Menu Variations`),Fu(),rs$1(39,`doc-code-sample`,3)(40,`h3`,4),RC(41,`Position`),Fu(),rs$1(42,`p`),RC(43,`A tab can be positioned.`),Fu(),Lh$1(44,uu,1,0,`ng-template`,5),Fu(),rs$1(45,`doc-code-sample`,3)(46,`h3`,4),RC(47,`Coloured`),Fu(),rs$1(48,`p`),RC(49,`A tab can be coloured.`),Fu(),Lh$1(50,cu,1,0,`ng-template`,5),Fu()()),n&2){let o=tC();HD(3),Bh$1(`templateCode`,o.snippetBasic),HD(6),Bh$1(`templateCode`,o.snippetPointing),HD(6),Bh$1(`templateCode`,o.snippetText),HD(9),Bh$1(`templateCode`,o.snippetLoading),HD(6),Bh$1(`templateCode`,o.snippetDisabled),HD(9),Bh$1(`templateCode`,o.snippetPositioned),HD(6),Bh$1(`templateCode`,o.snippetColoured)}}function fu(n,l){n&1&&(rs$1(0,`div`)(1,`h2`,2),RC(2,`sui-tabs`),Fu(),rs$1(3,`h4`,4),RC(4,`Properties`),Fu(),rs$1(5,`table`,6)(6,`thead`)(7,`tr`)(8,`th`),RC(9,`Property`),Fu(),rs$1(10,`th`),RC(11,`Description`),Fu(),rs$1(12,`th`),RC(13,`Type`),Fu(),rs$1(14,`th`),RC(15,`Default`),Fu()()(),rs$1(16,`tbody`)(17,`tr`)(18,`td`),RC(19,`suiTabMenuPosition`),Fu(),rs$1(20,`td`),RC(21,`Specifies the menu position. Allowed values could be `),rs$1(22,`span`,7),RC(23,`'top'`),Fu(),RC(24,` | `),rs$1(25,`span`,7),RC(26,`'bottom'`),Fu()(),rs$1(27,`td`)(28,`div`,8),RC(29,`string`),Fu()(),rs$1(30,`td`)(31,`div`,9),RC(32,`top`),Fu()()(),rs$1(33,`tr`)(34,`td`),RC(35,`suiTabType`),Fu(),rs$1(36,`td`),RC(37,` Determine the styling for the tab menu. Allowed values could be `),rs$1(38,`span`,7),RC(39,`'basic'`),Fu(),RC(40,` | `),rs$1(41,`span`,7),RC(42,`'pointing'`),Fu(),RC(43,` | `),rs$1(44,`span`,7),RC(45,`'secondary'`),Fu(),RC(46,` | `),rs$1(47,`span`,7),RC(48,`'text'`),Fu(),RC(49,` | `),rs$1(50,`span`,7),RC(51,`null`),Fu()(),rs$1(52,`td`)(53,`div`,8),RC(54,`string`),Fu()(),rs$1(55,`td`)(56,`div`,9),RC(57,`basic`),Fu()()(),rs$1(58,`tr`)(59,`td`),RC(60,`suiColour`),Fu(),rs$1(61,`td`),RC(62,`Set the menu colour. Allowed values could be `),rs$1(63,`span`,7),RC(64,`'red'`),Fu(),RC(65,` | `),rs$1(66,`span`,7),RC(67,`'orange'`),Fu(),RC(68,` | `),rs$1(69,`span`,7),RC(70,`'yellow'`),Fu(),RC(71,` | `),rs$1(72,`span`,7),RC(73,`'olive'`),Fu(),RC(74,` | `),rs$1(75,`span`,7),RC(76,`'green'`),Fu(),RC(77,` | `),rs$1(78,`span`,7),RC(79,`'teal'`),Fu(),RC(80,` | `),rs$1(81,`span`,7),RC(82,`'blue'`),Fu(),RC(83,` | `),rs$1(84,`span`,7),RC(85,`'violet'`),Fu(),RC(86,` | `),rs$1(87,`span`,7),RC(88,`'purple'`),Fu(),RC(89,` | `),rs$1(90,`span`,7),RC(91,`'pink'`),Fu(),RC(92,` | `),rs$1(93,`span`,7),RC(94,`'brown'`),Fu(),RC(95,` | `),rs$1(96,`span`,7),RC(97,`'grey'`),Fu(),RC(98,` | `),rs$1(99,`span`,7),RC(100,`'black'`),Fu(),RC(101,` | `),rs$1(102,`span`,7),RC(103,`null`),Fu()(),rs$1(104,`td`)(105,`div`,8),RC(106,` string `),Fu()(),rs$1(107,`td`)(108,`div`,9),RC(109,` null `),Fu()()()()(),rs$1(110,`h4`,4),RC(111,`Events`),Fu(),rs$1(112,`table`,6)(113,`thead`)(114,`tr`)(115,`th`),RC(116,`Event`),Fu(),rs$1(117,`th`),RC(118,`Description`),Fu(),rs$1(119,`th`),RC(120,`Type`),Fu()()(),rs$1(121,`tbody`)(122,`tr`)(123,`td`),RC(124,`suiSelectedIndexChanged`),Fu(),rs$1(125,`td`),RC(126,`Fires when the selected tab is changed. Index starts from 0.`),Fu(),rs$1(127,`td`)(128,`div`,8),RC(129,`number`),Fu()()()()(),rs$1(130,`h2`,2),RC(131,`sui-tab`),Fu(),rs$1(132,`h4`,4),RC(133,`Properties`),Fu(),rs$1(134,`table`,6)(135,`thead`)(136,`tr`)(137,`th`),RC(138,`Property`),Fu(),rs$1(139,`th`),RC(140,`Description`),Fu(),rs$1(141,`th`),RC(142,`Type`),Fu(),rs$1(143,`th`),RC(144,`Default`),Fu()()(),rs$1(145,`tbody`)(146,`tr`)(147,`td`),RC(148,`suiTitle`),Fu(),rs$1(149,`td`),RC(150,`Set the tab title`),Fu(),rs$1(151,`td`)(152,`div`,8),RC(153,`string`),Fu()(),rs$1(154,`td`)(155,`div`,9),RC(156,`null`),Fu()()(),rs$1(157,`tr`)(158,`td`),RC(159,`suiIcon`),Fu(),rs$1(160,`td`),RC(161,`Set the tab icon`),Fu(),rs$1(162,`td`)(163,`div`,8),RC(164,`string`),Fu()(),rs$1(165,`td`)(166,`div`,9),RC(167,`null`),Fu()()(),rs$1(168,`tr`)(169,`td`),RC(170,`suiLoading`),Fu(),rs$1(171,`td`),RC(172,`Show the loading icon`),Fu(),rs$1(173,`td`)(174,`div`,8),RC(175,` boolean `),Fu()(),rs$1(176,`td`)(177,`div`,9),RC(178,` false `),Fu()()(),rs$1(179,`tr`)(180,`td`),RC(181,`disabled`),Fu(),rs$1(182,`td`),RC(183,`Prevent the tab from being activated`),Fu(),rs$1(184,`td`)(185,`div`,8),RC(186,` boolean `),Fu()(),rs$1(187,`td`)(188,`div`,9),RC(189,` false `),Fu()()()()()())}var da=(()=>{class n{constructor(o){this.snippetBasic=Go,this.snippetPointing=Xo,this.snippetText=Jo,this.snippetLoading=Ko,this.snippetDisabled=Zo,this.snippetPositioned=qo,this.snippetColoured=Qo,this.isDefinitionsActive=!0,this.colours=[`red`,`orange`,`green`,`blue`,`violet`],this.tabColour=`blue`,this.isTabDisabled=!1,o.setTitle(`Tab | Ngx Semantic`)}static{this.ɵfac=function(a){return new(a||n)(Ce(tV))}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-tab`]],standalone:!1,decls:3,vars:2,consts:[[`header`,`Tab`,`subHeader`,`A tab is a hidden section of content activated by a menu`],[4,`docPageContent`],[`sui-header`,``,`suiDividing`,``],[3,`templateCode`],[`sui-header`,``],[`docDemo`,``],[`sui-table`,``,`suiCelled`,``,`suiDefinition`,``],[`sui-label`,``],[`sui-label`,``,`suiColour`,`teal`],[`sui-label`,``,`suiColour`,`grey`]],template:function(a,s){a&1&&(rs$1(0,`doc-page`,0),Lh$1(1,hu,51,7,`div`,1)(2,fu,190,0,`div`,1),Fu()),a&2&&(HD(),Bh$1(`docPageContent`,`definition`),HD(),Bh$1(`docPageContent`,`api`))},dependencies:[wr$1,vr$1,Ri,Oi,fi,U$1,Ys$1,ia,na,oa,aa,sa,ra,la],styles:[`select[_ngcontent-%COMP%]{margin-bottom:1rem}`],changeDetection:1})}}return n})();var ma=`<sui-accordion>
  <sui-accordion-panel
      isOpen
      suiTitle="What is a dog?">
    <p>A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a
      welcome guest in many households across the world.</p>
  </sui-accordion-panel>
  <sui-accordion-panel
      suiTitle="What kinds of dogs are there?">
    <p>There are many breeds of dogs. Each breed varies in size and temperament. Owners often select a breed of
      dog that they find to be compatible with their own lifestyle and desires from a companion.</p>
  </sui-accordion-panel>
  <sui-accordion-panel
      suiTitle="How do you acquire a dog?">
    <p>Three common ways for a prospective owner to acquire a dog is from pet shops, private owners, or
      shelters.</p>
    <p>A pet shop may be the most convenient way to buy a dog. Buying a dog from a private owner allows you to
      assess the pedigree and upbringing of your dog before choosing to take it home. Lastly, finding your dog
      from a shelter, helps give a good home to a dog who may not find one so readily.</p>
  </sui-accordion-panel>
</sui-accordion>
`;var pa=`<sui-accordion suiStyled>
  <sui-accordion-panel
      suiTitle="What is a dog?">
    <p>A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a
      welcome guest in many households across the world.</p>
  </sui-accordion-panel>
  <sui-accordion-panel
      suiTitle="What kinds of dogs are there?">
    <p>There are many breeds of dogs. Each breed varies in size and temperament. Owners often select a breed of
      dog that they find to be compatible with their own lifestyle and desires from a companion.</p>
  </sui-accordion-panel>
  <sui-accordion-panel
      suiTitle="How do you acquire a dog?">
    <p>Three common ways for a prospective owner to acquire a dog is from pet shops, private owners, or
      shelters.</p>
    <p>A pet shop may be the most convenient way to buy a dog. Buying a dog from a private owner allows you to
      assess the pedigree and upbringing of your dog before choosing to take it home. Lastly, finding your dog
      from a shelter, helps give a good home to a dog who may not find one so readily.</p>
  </sui-accordion-panel>
</sui-accordion>
`;var ua=`<sui-accordion suiStyled suiFluid>
  <sui-accordion-panel
      suiTitle="What is a dog?">
    <p>A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a
      welcome guest in many households across the world.</p>
  </sui-accordion-panel>
  <sui-accordion-panel
      suiTitle="What kinds of dogs are there?">
    <p>There are many breeds of dogs. Each breed varies in size and temperament. Owners often select a breed of
      dog that they find to be compatible with their own lifestyle and desires from a companion.</p>
  </sui-accordion-panel>
  <sui-accordion-panel
      suiTitle="How do you acquire a dog?">
    <p>Three common ways for a prospective owner to acquire a dog is from pet shops, private owners, or
      shelters.</p>
    <p>A pet shop may be the most convenient way to buy a dog. Buying a dog from a private owner allows you to
      assess the pedigree and upbringing of your dog before choosing to take it home. Lastly, finding your dog
      from a shelter, helps give a good home to a dog who may not find one so readily.</p>
  </sui-accordion-panel>
</sui-accordion>
`;var ca=`<div sui-segment suiInverted>
  <sui-accordion suiInverted=>
    <sui-accordion-panel
        suiTitle="What is a dog?">
      <p>A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a
        welcome guest in many households across the world.</p>
    </sui-accordion-panel>
    <sui-accordion-panel
        suiTitle="What kinds of dogs are there?">
      <p>There are many breeds of dogs. Each breed varies in size and temperament. Owners often select a breed
        of dog that they find to be compatible with their own lifestyle and desires from a companion.</p>
    </sui-accordion-panel>
    <sui-accordion-panel
        suiTitle="How do you acquire a dog?">
      <p>Three common ways for a prospective owner to acquire a dog is from pet shops, private owners, or
        shelters.</p>
      <p>A pet shop may be the most convenient way to buy a dog. Buying a dog from a private owner allows you to
        assess the pedigree and upbringing of your dog before choosing to take it home. Lastly, finding your dog
        from a shelter, helps give a good home to a dog who may not find one so readily.</p>
    </sui-accordion-panel>
  </sui-accordion>
</div>
`;var jt=(()=>{class n{constructor(){this.suiTitle=``,this.disabled=!1,this.isOpenChange=new tt,this._isOpen=!1}get isOpen(){return this._isOpen}set isOpen(o){this.disabled||(this._isOpen=o,this.isOpenChange.emit(o))}toggle(){this.isOpen=!this.isOpen}static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=(function(){return wI({type:n,selectors:[[`sui-accordion-panel`]],inputs:{suiTitle:`suiTitle`,disabled:`disabled`,isOpen:`isOpen`},outputs:{isOpenChange:`isOpenChange`},ngContentSelectors:[`*`],decls:5,vars:5,consts:[[1,`title`,3,`click`],[`sui-icon`,``,`suiIconType`,`dropdown`],[1,`content`]],template:function(s,u){s&1&&(rC(),rs$1(0,`div`,0),Wh(`click`,function(){return u.toggle()}),Hh(1,`i`,1),RC(2),Fu(),rs$1(3,`div`,2),oC(4),Fu()),s&2&&(po$1(`active`,u.isOpen),HD(2),Hu(` `,u.suiTitle,` `),HD(),po$1(`active`,u.isOpen))},dependencies:[we],encapsulation:2,changeDetection:1})})()}}return KT([ve$1()],n.prototype,`disabled`,void 0),KT([ve$1()],n.prototype,`isOpen`,null),n})();var Ut=(()=>{class n{constructor(){this.suiStyled=!1,this.suiFluid=!1,this.suiInverted=!1,this.suiCloseOthers=!0}get classes(){return[`ui`,J.getPropClass(this.suiFluid,`fluid`),J.getPropClass(this.suiStyled,`styled`),J.getPropClass(this.suiInverted,`inverted`),`accordion`].join(` `)}ngAfterContentInit(){this.suiCloseOthers&&this.panels.forEach((o,a)=>o.isOpenChange.subscribe(s=>{s&&this.panels.forEach((u,p)=>{a!==p&&(u.isOpen=!1)})}))}ngOnDestroy(){this.panels.forEach(o=>o.isOpenChange.unsubscribe())}static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=(function(){return wI({type:n,selectors:[[`sui-accordion`]],contentQueries:function(s,u,p){if(s&1&&Yh(p,jt,4),s&2){let g;sC(g=aC())&&(u.panels=g)}},inputs:{suiStyled:`suiStyled`,suiFluid:`suiFluid`,suiInverted:`suiInverted`,suiCloseOthers:`suiCloseOthers`},ngContentSelectors:[`*`],decls:2,vars:1,consts:[[3,`ngClass`]],template:function(s,u){s&1&&(rC(),rs$1(0,`div`,0),oC(1),Fu()),s&2&&Bh$1(`ngClass`,u.classes)},dependencies:[rl$1,Ow],encapsulation:2,changeDetection:1})})()}}return KT([ve$1()],n.prototype,`suiStyled`,void 0),KT([ve$1()],n.prototype,`suiFluid`,void 0),KT([ve$1()],n.prototype,`suiInverted`,void 0),KT([ve$1()],n.prototype,`suiCloseOthers`,void 0),n})();var ha=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵmod=Cn({type:n})}static{this.ɵinj=bt({imports:[rl$1,Ut]})}}return n})();var fa=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-accordion-standard-example`]],standalone:!1,decls:12,vars:0,consts:[[`isOpen`,``,`suiTitle`,`What is a dog?`],[`suiTitle`,`What kinds of dogs are there?`],[`suiTitle`,`How do you acquire a dog?`]],template:function(a,s){a&1&&(rs$1(0,`sui-accordion`)(1,`sui-accordion-panel`,0)(2,`p`),RC(3,`A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a welcome guest in many households across the world.`),Fu()(),rs$1(4,`sui-accordion-panel`,1)(5,`p`),RC(6,`There are many breeds of dogs. Each breed varies in size and temperament. Owners often select a breed of dog that they find to be compatible with their own lifestyle and desires from a companion.`),Fu()(),rs$1(7,`sui-accordion-panel`,2)(8,`p`),RC(9,`Three common ways for a prospective owner to acquire a dog is from pet shops, private owners, or shelters.`),Fu(),rs$1(10,`p`),RC(11,`A pet shop may be the most convenient way to buy a dog. Buying a dog from a private owner allows you to assess the pedigree and upbringing of your dog before choosing to take it home. Lastly, finding your dog from a shelter, helps give a good home to a dog who may not find one so readily.`),Fu()()())},dependencies:[Ut,jt],encapsulation:2,changeDetection:1})}}return n})();var ga=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-accordion-styled-example`]],standalone:!1,decls:12,vars:0,consts:[[`suiStyled`,``],[`suiTitle`,`What is a dog?`],[`suiTitle`,`What kinds of dogs are there?`],[`suiTitle`,`How do you acquire a dog?`]],template:function(a,s){a&1&&(rs$1(0,`sui-accordion`,0)(1,`sui-accordion-panel`,1)(2,`p`),RC(3,`A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a welcome guest in many households across the world.`),Fu()(),rs$1(4,`sui-accordion-panel`,2)(5,`p`),RC(6,`There are many breeds of dogs. Each breed varies in size and temperament. Owners often select a breed of dog that they find to be compatible with their own lifestyle and desires from a companion.`),Fu()(),rs$1(7,`sui-accordion-panel`,3)(8,`p`),RC(9,`Three common ways for a prospective owner to acquire a dog is from pet shops, private owners, or shelters.`),Fu(),rs$1(10,`p`),RC(11,`A pet shop may be the most convenient way to buy a dog. Buying a dog from a private owner allows you to assess the pedigree and upbringing of your dog before choosing to take it home. Lastly, finding your dog from a shelter, helps give a good home to a dog who may not find one so readily.`),Fu()()())},dependencies:[Ut,jt],encapsulation:2,changeDetection:1})}}return n})();var Sa=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-accordion-styled-fluid-example`]],standalone:!1,decls:12,vars:0,consts:[[`suiStyled`,``,`suiFluid`,``],[`suiTitle`,`What is a dog?`],[`suiTitle`,`What kinds of dogs are there?`],[`suiTitle`,`How do you acquire a dog?`]],template:function(a,s){a&1&&(rs$1(0,`sui-accordion`,0)(1,`sui-accordion-panel`,1)(2,`p`),RC(3,`A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a welcome guest in many households across the world.`),Fu()(),rs$1(4,`sui-accordion-panel`,2)(5,`p`),RC(6,`There are many breeds of dogs. Each breed varies in size and temperament. Owners often select a breed of dog that they find to be compatible with their own lifestyle and desires from a companion.`),Fu()(),rs$1(7,`sui-accordion-panel`,3)(8,`p`),RC(9,`Three common ways for a prospective owner to acquire a dog is from pet shops, private owners, or shelters.`),Fu(),rs$1(10,`p`),RC(11,`A pet shop may be the most convenient way to buy a dog. Buying a dog from a private owner allows you to assess the pedigree and upbringing of your dog before choosing to take it home. Lastly, finding your dog from a shelter, helps give a good home to a dog who may not find one so readily.`),Fu()()())},dependencies:[Ut,jt],encapsulation:2,changeDetection:1})}}return n})();var va=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-accordion-inverted-example`]],standalone:!1,decls:13,vars:0,consts:[[`sui-segment`,``,`suiInverted`,``],[`suiInverted`,``],[`suiTitle`,`What is a dog?`],[`suiTitle`,`What kinds of dogs are there?`],[`suiTitle`,`How do you acquire a dog?`]],template:function(a,s){a&1&&(rs$1(0,`div`,0)(1,`sui-accordion`,1)(2,`sui-accordion-panel`,2)(3,`p`),RC(4,`A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a welcome guest in many households across the world.`),Fu()(),rs$1(5,`sui-accordion-panel`,3)(6,`p`),RC(7,`There are many breeds of dogs. Each breed varies in size and temperament. Owners often select a breed of dog that they find to be compatible with their own lifestyle and desires from a companion.`),Fu()(),rs$1(8,`sui-accordion-panel`,4)(9,`p`),RC(10,`Three common ways for a prospective owner to acquire a dog is from pet shops, private owners, or shelters.`),Fu(),rs$1(11,`p`),RC(12,`A pet shop may be the most convenient way to buy a dog. Buying a dog from a private owner allows you to assess the pedigree and upbringing of your dog before choosing to take it home. Lastly, finding your dog from a shelter, helps give a good home to a dog who may not find one so readily.`),Fu()()()())},dependencies:[ze,Ut,jt],encapsulation:2,changeDetection:1})}}return n})();function Eu(n,l){n&1&&Hh(0,`doc-accordion-standard-example`)}function Cu(n,l){n&1&&Hh(0,`doc-accordion-styled-example`)}function _u(n,l){n&1&&Hh(0,`doc-accordion-styled-fluid-example`)}function Du(n,l){n&1&&Hh(0,`doc-accordion-inverted-example`)}function wu(n,l){if(n&1&&(rs$1(0,`div`)(1,`h2`,2),RC(2,`Types`),Fu(),rs$1(3,`doc-code-sample`,3)(4,`h3`,4),RC(5,`Accordion`),Fu(),rs$1(6,`p`),RC(7,`A standard accordion`),Fu(),Lh$1(8,Eu,1,0,`ng-template`,5),Fu(),rs$1(9,`doc-code-sample`,3)(10,`h3`,4),RC(11,`Styled`),Fu(),rs$1(12,`p`),RC(13,`A styled accordion adds basic formatting`),Fu(),Lh$1(14,Cu,1,0,`ng-template`,5),Fu(),rs$1(15,`h2`,2),RC(16,`Variations`),Fu(),rs$1(17,`doc-code-sample`,3)(18,`h3`,4),RC(19,`Fluid`),Fu(),rs$1(20,`p`),RC(21,`An accordion can take up the width of its container`),Fu(),Lh$1(22,_u,1,0,`ng-template`,5),Fu(),rs$1(23,`doc-code-sample`,3)(24,`h3`,4),RC(25,`Inverted`),Fu(),rs$1(26,`p`),RC(27,`An accordion can be formatted to appear on dark backgrounds`),Fu(),Lh$1(28,Du,1,0,`ng-template`,5),Fu()()),n&2){let o=tC();HD(3),Bh$1(`templateCode`,o.snippetStandard),HD(6),Bh$1(`templateCode`,o.snippetStyled),HD(8),Bh$1(`templateCode`,o.snippetStyledFluid),HD(6),Bh$1(`templateCode`,o.snippetInverted)}}function Tu(n,l){n&1&&(rs$1(0,`div`)(1,`h2`,2),RC(2,`sui-accordion`),Fu(),rs$1(3,`h4`,4),RC(4,`Properties`),Fu(),rs$1(5,`table`,6)(6,`thead`)(7,`tr`)(8,`th`),RC(9,`Property`),Fu(),rs$1(10,`th`),RC(11,`Description`),Fu(),rs$1(12,`th`),RC(13,`Type`),Fu(),rs$1(14,`th`),RC(15,`Default`),Fu()()(),rs$1(16,`tbody`)(17,`tr`)(18,`td`),RC(19,`suiStyled`),Fu(),rs$1(20,`td`),RC(21,` Determines if the styled variation of the accordion is rendered `),Fu(),rs$1(22,`td`)(23,`div`,7),RC(24,`boolean`),Fu()(),rs$1(25,`td`)(26,`div`,8),RC(27,`false`),Fu()()(),rs$1(28,`tr`)(29,`td`),RC(30,`suiFluid`),Fu(),rs$1(31,`td`),RC(32,` Determines if the styled variation of the accordion is rendered `),Fu(),rs$1(33,`td`)(34,`div`,7),RC(35,`boolean`),Fu()(),rs$1(36,`td`)(37,`div`,8),RC(38,`false`),Fu()()(),rs$1(39,`tr`)(40,`td`),RC(41,`suiFluid`),Fu(),rs$1(42,`td`),RC(43,` Determines if the styled variation of the accordion is rendered `),Fu(),rs$1(44,`td`)(45,`div`,7),RC(46,`boolean`),Fu()(),rs$1(47,`td`)(48,`div`,8),RC(49,`false`),Fu()()(),rs$1(50,`tr`)(51,`td`),RC(52,`suiInverted`),Fu(),rs$1(53,`td`),RC(54,`Determine if the accordion should invert it's colours`),Fu(),rs$1(55,`td`)(56,`div`,7),RC(57,`boolean `),Fu()(),rs$1(58,`td`)(59,`div`,8),RC(60,`false `),Fu()()(),rs$1(61,`tr`)(62,`td`),RC(63,`suiCloseOthers`),Fu(),rs$1(64,`td`),RC(65,`Determines if the accordion should close other open panels when a panel is open`),Fu(),rs$1(66,`td`)(67,`div`,7),RC(68,`boolean `),Fu()(),rs$1(69,`td`)(70,`div`,8),RC(71,`true `),Fu()()()()(),rs$1(72,`h2`,2),RC(73,`sui-accordion-panel`),Fu(),rs$1(74,`h4`,4),RC(75,`Properties`),Fu(),rs$1(76,`table`,6)(77,`thead`)(78,`tr`)(79,`th`),RC(80,`Property`),Fu(),rs$1(81,`th`),RC(82,`Description`),Fu(),rs$1(83,`th`),RC(84,`Type`),Fu(),rs$1(85,`th`),RC(86,`Default`),Fu()()(),rs$1(87,`tbody`)(88,`tr`)(89,`td`),RC(90,`suiTitle`),Fu(),rs$1(91,`td`),RC(92,` What title the accordion panel should gave `),Fu(),rs$1(93,`td`)(94,`div`,7),RC(95,`string`),Fu()(),Hh(96,`td`),Fu(),rs$1(97,`tr`)(98,`td`),RC(99,`disabled`),Fu(),rs$1(100,`td`),RC(101,` Determines if a panel should be disabled meaning it cannot be interacted with `),Fu(),rs$1(102,`td`)(103,`div`,7),RC(104,`boolean`),Fu()(),rs$1(105,`td`)(106,`div`,8),RC(107,`false`),Fu()()(),rs$1(108,`tr`)(109,`td`),RC(110,`isOpen`),Fu(),rs$1(111,`td`),RC(112,`A bindable field to determine and notify whether a panel is open or not`),Fu(),rs$1(113,`td`)(114,`div`,7),RC(115,`boolean`),Fu()(),Hh(116,`td`),Fu()()()())}var xa=(()=>{class n{constructor(o){this.snippetStandard=ma,this.snippetStyled=pa,this.snippetStyledFluid=ua,this.snippetInverted=ca,o.setTitle(`Accordion | Ngx Semantic`)}static{this.ɵfac=function(a){return new(a||n)(Ce(tV))}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-accordion`]],standalone:!1,decls:3,vars:2,consts:[[`header`,`Accordion`,`subHeader`,`An accordion allows users to toggle the display of sections of content`],[4,`docPageContent`],[`sui-header`,``,`suiDividing`,``],[3,`templateCode`],[`sui-header`,``],[`docDemo`,``],[`sui-table`,``,`suiCelled`,``,`suiDefinition`,``],[`sui-label`,``,`suiColour`,`teal`],[`sui-label`,``,`suiColour`,`grey`]],template:function(a,s){a&1&&(rs$1(0,`doc-page`,0),Lh$1(1,wu,29,4,`div`,1)(2,Tu,117,0,`div`,1),Fu()),a&2&&(HD(),Bh$1(`docPageContent`,`definition`),HD(),Bh$1(`docPageContent`,`api`))},dependencies:[wr$1,vr$1,Ri,Oi,fi,U$1,Ys$1,fa,ga,Sa,va],encapsulation:2,changeDetection:1})}}return n})();var ba=`<sui-checkbox>
  Make my profile visible
</sui-checkbox>
`;var ya=`<sui-checkbox
    suiType="radio">
  Radio choice
</sui-checkbox>
`;var Ea=`<div sui-form>
  <div suiFormFields suiInline>
    <label>How often do you use checkboxes?</label>
    <div suiFormField>
      <sui-checkbox
          suiType="radio"
          suiValue="once-a-week"
          [(ngModel)]="inlineRadioValue">
        Once a week
      </sui-checkbox>
    </div>
    <div suiFormField>
      <sui-checkbox
          suiType="radio"
          suiValue="2-3-a-week"
          [(ngModel)]="inlineRadioValue">
        2-3 times a week
      </sui-checkbox>
    </div>
    <div suiFormField>
      <sui-checkbox
          suiType="radio"
          suiValue="once-a-day"
          [(ngModel)]="inlineRadioValue">
        Once a day
      </sui-checkbox>
    </div>
    <div suiFormField>
      <sui-checkbox
          suiType="radio"
          suiValue="twice-a-day"
          [(ngModel)]="inlineRadioValue">
        Twice a day
      </sui-checkbox>
    </div>
  </div>
</div>
`;var Ca=`inlineRadioValue: string = null;
`;var _a=`<div sui-form>
  <div suiFormFields suiGrouped>
    <label>How often do you use checkboxes?</label>
    <div suiFormField>
      <sui-checkbox
          suiType="radio"
          suiValue="once-a-week"
          [(ngModel)]="groupedRadioValue">
        Once a week
      </sui-checkbox>
    </div>
    <div suiFormField>
      <sui-checkbox
          suiType="radio"
          suiValue="2-3-a-week"
          [(ngModel)]="groupedRadioValue">
        2-3 times a week
      </sui-checkbox>
    </div>
    <div suiFormField>
      <sui-checkbox
          suiType="radio"
          suiValue="once-a-day"
          [(ngModel)]="groupedRadioValue">
        Once a day
      </sui-checkbox>
    </div>
    <div suiFormField>
      <sui-checkbox
          suiType="radio"
          suiValue="twice-a-day"
          [(ngModel)]="groupedRadioValue">
        Twice a day
      </sui-checkbox>
    </div>
  </div>
</div>
`;var Da=`groupedRadioValue: string = null;
`;var wa=`<sui-checkbox
    suiType="slider">
  Accept terms and conditions
</sui-checkbox>
`;var Ta=`<div sui-form>
  <div suiFormFields suiGrouped>
    <label>Outbound Throughput</label>
    <div suiFormField>
      <sui-checkbox
          suiType="slider"
          suiValue="20mb"
          [(ngModel)]="groupedSliderValue">
        20 mbps max
      </sui-checkbox>
    </div>
    <div suiFormField>
      <sui-checkbox
          suiType="slider"
          suiValue="10mb"
          [(ngModel)]="groupedSliderValue">
        10 mbps max
      </sui-checkbox>
    </div>
    <div suiFormField>
      <sui-checkbox
          suiType="slider"
          suiValue="5mb"
          [(ngModel)]="groupedSliderValue">
        5 mbps max
      </sui-checkbox>
    </div>
    <div suiFormField>
      <sui-checkbox
          suiType="slider"
          suiValue="~mb"
          [(ngModel)]="groupedSliderValue">
        Unmetered
      </sui-checkbox>
    </div>
  </div>
</div>
`;var Ma=`groupedSliderValue: string = null;
`;var Ia=`<sui-checkbox
    suiType="toggle">
  Subscribe to weekly newsletter
</sui-checkbox>
`;var ka=`<sui-checkbox
    suiReadOnly>
  Read Only
</sui-checkbox>
`;var Pa=`<sui-checkbox
    [checked]="true">
  Active
</sui-checkbox>
`;var Aa=`<sui-checkbox>
  Indeterminate
</sui-checkbox>
`;var Fa=`<div>
  <sui-checkbox disabled>
    Disabled
  </sui-checkbox>
</div>
<div>
  <sui-checkbox disabled suiType="toggle">
    Disabled
  </sui-checkbox>
</div>
`;var Va=`<div sui-segment suiCompact suiFloated="left floated">
  <sui-checkbox suiFitted></sui-checkbox>
</div>
<div sui-segment suiCompact suiFloated="left floated">
  <sui-checkbox suiFitted suiType="slider"></sui-checkbox>
</div>
<div sui-segment suiCompact suiFloated="left floated">
  <sui-checkbox suiFitted suiType="toggle"></sui-checkbox>
</div>
`;var Ba=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-checkbox-standard-example`]],standalone:!1,decls:2,vars:0,template:function(a,s){a&1&&(rs$1(0,`sui-checkbox`),RC(1,` Make my profile visible
`),Fu())},dependencies:[Z$1],encapsulation:2,changeDetection:1})}}return n})();var Oa=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-checkbox-basic-radio-example`]],standalone:!1,decls:2,vars:0,consts:[[`suiType`,`radio`]],template:function(a,s){a&1&&(rs$1(0,`sui-checkbox`,0),RC(1,` Radio choice
`),Fu())},dependencies:[Z$1],encapsulation:2,changeDetection:1})}}return n})();var La=(()=>{class n{constructor(){this.inlineRadioValue=null}static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-checkbox-inline-radio-example`]],standalone:!1,decls:16,vars:4,consts:[[`sui-form`,``],[`suiFormFields`,``,`suiInline`,``],[`suiFormField`,``],[`suiType`,`radio`,`suiValue`,`once-a-week`,3,`ngModelChange`,`ngModel`],[`suiType`,`radio`,`suiValue`,`2-3-a-week`,3,`ngModelChange`,`ngModel`],[`suiType`,`radio`,`suiValue`,`once-a-day`,3,`ngModelChange`,`ngModel`],[`suiType`,`radio`,`suiValue`,`twice-a-day`,3,`ngModelChange`,`ngModel`]],template:function(a,s){a&1&&(rs$1(0,`div`,0)(1,`div`,1)(2,`label`),RC(3,`How often do you use checkboxes?`),Fu(),rs$1(4,`div`,2)(5,`sui-checkbox`,3),NE(),hg$1(`ngModelChange`,function(p){return FC(s.inlineRadioValue,p)||(s.inlineRadioValue=p),p}),RC(6,` Once a week `),Fu()(),rs$1(7,`div`,2)(8,`sui-checkbox`,4),NE(),hg$1(`ngModelChange`,function(p){return FC(s.inlineRadioValue,p)||(s.inlineRadioValue=p),p}),RC(9,` 2-3 times a week `),Fu()(),rs$1(10,`div`,2)(11,`sui-checkbox`,5),NE(),hg$1(`ngModelChange`,function(p){return FC(s.inlineRadioValue,p)||(s.inlineRadioValue=p),p}),RC(12,` Once a day `),Fu()(),rs$1(13,`div`,2)(14,`sui-checkbox`,6),NE(),hg$1(`ngModelChange`,function(p){return FC(s.inlineRadioValue,p)||(s.inlineRadioValue=p),p}),RC(15,` Twice a day `),Fu()()()()),a&2&&(HD(5),pg$1(`ngModel`,s.inlineRadioValue),xE(),HD(3),pg$1(`ngModel`,s.inlineRadioValue),xE(),HD(3),pg$1(`ngModel`,s.inlineRadioValue),xE(),HD(3),pg$1(`ngModel`,s.inlineRadioValue),xE())},dependencies:[ui,Mn,Ni,wi$1,Oi$1,Z$1],encapsulation:2,changeDetection:1})}}return n})();var Ha=(()=>{class n{constructor(){this.groupedRadioValue=null}static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-checkbox-grouped-radio-example`]],standalone:!1,decls:16,vars:4,consts:[[`sui-form`,``],[`suiFormFields`,``,`suiGrouped`,``],[`suiFormField`,``],[`suiType`,`radio`,`suiValue`,`once-a-week`,3,`ngModelChange`,`ngModel`],[`suiType`,`radio`,`suiValue`,`2-3-a-week`,3,`ngModelChange`,`ngModel`],[`suiType`,`radio`,`suiValue`,`once-a-day`,3,`ngModelChange`,`ngModel`],[`suiType`,`radio`,`suiValue`,`twice-a-day`,3,`ngModelChange`,`ngModel`]],template:function(a,s){a&1&&(rs$1(0,`div`,0)(1,`div`,1)(2,`label`),RC(3,`How often do you use checkboxes?`),Fu(),rs$1(4,`div`,2)(5,`sui-checkbox`,3),NE(),hg$1(`ngModelChange`,function(p){return FC(s.groupedRadioValue,p)||(s.groupedRadioValue=p),p}),RC(6,` Once a week `),Fu()(),rs$1(7,`div`,2)(8,`sui-checkbox`,4),NE(),hg$1(`ngModelChange`,function(p){return FC(s.groupedRadioValue,p)||(s.groupedRadioValue=p),p}),RC(9,` 2-3 times a week `),Fu()(),rs$1(10,`div`,2)(11,`sui-checkbox`,5),NE(),hg$1(`ngModelChange`,function(p){return FC(s.groupedRadioValue,p)||(s.groupedRadioValue=p),p}),RC(12,` Once a day `),Fu()(),rs$1(13,`div`,2)(14,`sui-checkbox`,6),NE(),hg$1(`ngModelChange`,function(p){return FC(s.groupedRadioValue,p)||(s.groupedRadioValue=p),p}),RC(15,` Twice a day `),Fu()()()()),a&2&&(HD(5),pg$1(`ngModel`,s.groupedRadioValue),xE(),HD(3),pg$1(`ngModel`,s.groupedRadioValue),xE(),HD(3),pg$1(`ngModel`,s.groupedRadioValue),xE(),HD(3),pg$1(`ngModel`,s.groupedRadioValue),xE())},dependencies:[ui,Mn,Ni,wi$1,Oi$1,Z$1],encapsulation:2,changeDetection:1})}}return n})();var Ra=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-checkbox-basic-slider-example`]],standalone:!1,decls:2,vars:0,consts:[[`suiType`,`slider`]],template:function(a,s){a&1&&(rs$1(0,`sui-checkbox`,0),RC(1,` Accept terms and conditions
`),Fu())},dependencies:[Z$1],encapsulation:2,changeDetection:1})}}return n})();var Wa=(()=>{class n{constructor(){this.groupedSliderValue=null}static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-checkbox-grouped-slider-example`]],standalone:!1,decls:16,vars:4,consts:[[`sui-form`,``],[`suiFormFields`,``,`suiGrouped`,``],[`suiFormField`,``],[`suiType`,`slider`,`suiValue`,`20mb`,3,`ngModelChange`,`ngModel`],[`suiType`,`slider`,`suiValue`,`10mb`,3,`ngModelChange`,`ngModel`],[`suiType`,`slider`,`suiValue`,`5mb`,3,`ngModelChange`,`ngModel`],[`suiType`,`slider`,`suiValue`,`~mb`,3,`ngModelChange`,`ngModel`]],template:function(a,s){a&1&&(rs$1(0,`div`,0)(1,`div`,1)(2,`label`),RC(3,`Outbound Throughput`),Fu(),rs$1(4,`div`,2)(5,`sui-checkbox`,3),NE(),hg$1(`ngModelChange`,function(p){return FC(s.groupedSliderValue,p)||(s.groupedSliderValue=p),p}),RC(6,` 20 mbps max `),Fu()(),rs$1(7,`div`,2)(8,`sui-checkbox`,4),NE(),hg$1(`ngModelChange`,function(p){return FC(s.groupedSliderValue,p)||(s.groupedSliderValue=p),p}),RC(9,` 10 mbps max `),Fu()(),rs$1(10,`div`,2)(11,`sui-checkbox`,5),NE(),hg$1(`ngModelChange`,function(p){return FC(s.groupedSliderValue,p)||(s.groupedSliderValue=p),p}),RC(12,` 5 mbps max `),Fu()(),rs$1(13,`div`,2)(14,`sui-checkbox`,6),NE(),hg$1(`ngModelChange`,function(p){return FC(s.groupedSliderValue,p)||(s.groupedSliderValue=p),p}),RC(15,` Unmetered `),Fu()()()()),a&2&&(HD(5),pg$1(`ngModel`,s.groupedSliderValue),xE(),HD(3),pg$1(`ngModel`,s.groupedSliderValue),xE(),HD(3),pg$1(`ngModel`,s.groupedSliderValue),xE(),HD(3),pg$1(`ngModel`,s.groupedSliderValue),xE())},dependencies:[ui,Mn,Ni,wi$1,Oi$1,Z$1],encapsulation:2,changeDetection:1})}}return n})();var za=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-checkbox-toggle-example`]],standalone:!1,decls:2,vars:0,consts:[[`suiType`,`toggle`]],template:function(a,s){a&1&&(rs$1(0,`sui-checkbox`,0),RC(1,` Subscribe to weekly newsletter
`),Fu())},dependencies:[Z$1],encapsulation:2,changeDetection:1})}}return n})();var Na=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-checkbox-read-only-example`]],standalone:!1,decls:2,vars:0,consts:[[`suiReadOnly`,``]],template:function(a,s){a&1&&(rs$1(0,`sui-checkbox`,0),RC(1,` Read Only
`),Fu())},dependencies:[Z$1],encapsulation:2,changeDetection:1})}}return n})();var ja=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-checkbox-checked-example`]],standalone:!1,decls:2,vars:1,consts:[[3,`checked`]],template:function(a,s){a&1&&(rs$1(0,`sui-checkbox`,0),RC(1,` Active
`),Fu()),a&2&&Bh$1(`checked`,!0)},dependencies:[Z$1],encapsulation:2,changeDetection:1})}}return n})();var Ua=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-checkbox-indeterminate-example`]],standalone:!1,decls:2,vars:0,template:function(a,s){a&1&&(rs$1(0,`sui-checkbox`),RC(1,` Indeterminate
`),Fu())},dependencies:[Z$1],encapsulation:2,changeDetection:1})}}return n})();var $a=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-checkbox-disabled-example`]],standalone:!1,decls:6,vars:0,consts:[[`disabled`,``],[`disabled`,``,`suiType`,`toggle`]],template:function(a,s){a&1&&(rs$1(0,`div`)(1,`sui-checkbox`,0),RC(2,` Disabled `),Fu()(),rs$1(3,`div`)(4,`sui-checkbox`,1),RC(5,` Disabled `),Fu()())},dependencies:[Z$1],encapsulation:2,changeDetection:1})}}return n})();var Ya=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-checkbox-fitted-example`]],standalone:!1,decls:6,vars:0,consts:[[`sui-segment`,``,`suiCompact`,``,`suiFloated`,`left floated`],[`suiFitted`,``],[`suiFitted`,``,`suiType`,`slider`],[`suiFitted`,``,`suiType`,`toggle`]],template:function(a,s){a&1&&(rs$1(0,`div`,0),Hh(1,`sui-checkbox`,1),Fu(),rs$1(2,`div`,0),Hh(3,`sui-checkbox`,2),Fu(),rs$1(4,`div`,0),Hh(5,`sui-checkbox`,3),Fu())},dependencies:[ze,Z$1],encapsulation:2,changeDetection:1})}}return n})();function Yu(n,l){n&1&&Hh(0,`doc-checkbox-standard-example`)}function Gu(n,l){n&1&&Hh(0,`doc-checkbox-basic-radio-example`)}function Xu(n,l){n&1&&Hh(0,`doc-checkbox-inline-radio-example`)}function Ju(n,l){n&1&&Hh(0,`doc-checkbox-grouped-radio-example`)}function Ku(n,l){n&1&&Hh(0,`doc-checkbox-basic-slider-example`)}function Zu(n,l){n&1&&Hh(0,`doc-checkbox-grouped-slider-example`)}function qu(n,l){n&1&&Hh(0,`doc-checkbox-toggle-example`)}function Qu(n,l){n&1&&Hh(0,`doc-checkbox-read-only-example`)}function ec(n,l){n&1&&Hh(0,`doc-checkbox-checked-example`)}function tc(n,l){n&1&&Hh(0,`doc-checkbox-indeterminate-example`)}function ic(n,l){n&1&&Hh(0,`doc-checkbox-disabled-example`)}function nc(n,l){n&1&&Hh(0,`doc-checkbox-fitted-example`)}function oc(n,l){if(n&1&&(rs$1(0,`div`)(1,`h2`,2),RC(2,`Types`),Fu(),rs$1(3,`doc-code-sample`,3)(4,`h3`,4),RC(5,`Checkbox`),Fu(),rs$1(6,`p`),RC(7,`A standard checkbox`),Fu(),Lh$1(8,Yu,1,0,`ng-template`,5),Fu(),rs$1(9,`doc-code-sample`,3)(10,`h3`,4),RC(11,`Radio`),Fu(),rs$1(12,`p`),RC(13,`A checkbox can be formatted as a radio element. This means it is an exclusive option`),Fu(),Lh$1(14,Gu,1,0,`ng-template`,5),Fu(),rs$1(15,`doc-code-sample`,6),Lh$1(16,Xu,1,0,`ng-template`,5),Fu(),rs$1(17,`doc-code-sample`,6),Lh$1(18,Ju,1,0,`ng-template`,5),Fu(),rs$1(19,`doc-code-sample`,3)(20,`h3`,4),RC(21,`Slider`),Fu(),rs$1(22,`p`),RC(23,`A checkbox can be formatted to emphasize the current selection state`),Fu(),Lh$1(24,Ku,1,0,`ng-template`,5),Fu(),rs$1(25,`doc-code-sample`,6),Lh$1(26,Zu,1,0,`ng-template`,5),Fu(),rs$1(27,`doc-code-sample`,3)(28,`h3`,4),RC(29,`Toggle`),Fu(),rs$1(30,`p`),RC(31,`A checkbox can be formatted to show an on or off choice`),Fu(),Lh$1(32,qu,1,0,`ng-template`,5),Fu(),rs$1(33,`h2`,2),RC(34,`States`),Fu(),rs$1(35,`doc-code-sample`,3)(36,`h3`,4),RC(37,`Read-only`),Fu(),rs$1(38,`p`),RC(39,`A checkbox can be read-only and unable to change states`),Fu(),Lh$1(40,Qu,1,0,`ng-template`,5),Fu(),rs$1(41,`doc-code-sample`,3)(42,`h3`,4),RC(43,`Checked`),Fu(),rs$1(44,`p`),RC(45,`A checkbox can be checked`),Fu(),Lh$1(46,ec,1,0,`ng-template`,5),Fu(),rs$1(47,`doc-code-sample`,3)(48,`h3`,4),RC(49,`Indeterminate`),Fu(),rs$1(50,`p`),RC(51,`A checkbox can be indeterminate`),Fu(),Lh$1(52,tc,1,0,`ng-template`,5),Fu(),rs$1(53,`doc-code-sample`,3)(54,`h3`,4),RC(55,`Disabled`),Fu(),rs$1(56,`p`),RC(57,`A checkbox can be read-only and unable to change states`),Fu(),Lh$1(58,ic,1,0,`ng-template`,5),Fu(),rs$1(59,`h2`,2),RC(60,`Variations`),Fu(),rs$1(61,`doc-code-sample`,3)(62,`h3`,4),RC(63,`Fitted`),Fu(),rs$1(64,`p`),RC(65,`A fitted checkbox does not leave padding for a label`),Fu(),Lh$1(66,nc,1,0,`ng-template`,5),Fu()()),n&2){let o=tC();HD(3),Bh$1(`templateCode`,o.snippetStandard),HD(6),Bh$1(`templateCode`,o.snippetBasicRadio),HD(6),Bh$1(`templateCode`,o.snippetInlineRadio)(`componentCode`,o.snippetInlineRadioTs),HD(2),Bh$1(`templateCode`,o.snippetGroupedRadio)(`componentCode`,o.snippetGroupedRadioTs),HD(2),Bh$1(`templateCode`,o.snippetBasicSlider),HD(6),Bh$1(`templateCode`,o.snippetGroupedSlider)(`componentCode`,o.snippetGroupedSliderTs),HD(2),Bh$1(`templateCode`,o.snippetToggle),HD(8),Bh$1(`templateCode`,o.snippetReadOnly),HD(6),Bh$1(`templateCode`,o.snippetChecked),HD(6),Bh$1(`templateCode`,o.snippetIndeterminate),HD(6),Bh$1(`templateCode`,o.snippetDisabled),HD(8),Bh$1(`templateCode`,o.snippetFitted)}}function ac(n,l){n&1&&(rs$1(0,`div`)(1,`h2`,2),RC(2,`sui-checkbox`),Fu(),rs$1(3,`h4`,4),RC(4,`Properties`),Fu(),rs$1(5,`table`,7)(6,`thead`)(7,`tr`)(8,`th`),RC(9,`Property`),Fu(),rs$1(10,`th`),RC(11,`Description`),Fu(),rs$1(12,`th`),RC(13,`Type`),Fu(),rs$1(14,`th`),RC(15,`Default`),Fu()()(),rs$1(16,`tbody`)(17,`tr`)(18,`td`),RC(19,`suiReadOnly`),Fu(),rs$1(20,`td`),RC(21,` Determines if the checkbox's state can be modified `),Fu(),rs$1(22,`td`)(23,`div`,8),RC(24,`boolean`),Fu()(),rs$1(25,`td`)(26,`div`,9),RC(27,`false`),Fu()()(),rs$1(28,`tr`)(29,`td`),RC(30,`suiFitted`),Fu(),rs$1(31,`td`),RC(32,` Determines if the fitted variation of the checkbox is rendered `),Fu(),rs$1(33,`td`)(34,`div`,8),RC(35,`boolean`),Fu()(),rs$1(36,`td`)(37,`div`,9),RC(38,`false`),Fu()()(),rs$1(39,`tr`)(40,`td`),RC(41,`disabled`),Fu(),rs$1(42,`td`),RC(43,` Determines if the checkbox is disabled `),Fu(),rs$1(44,`td`)(45,`div`,8),RC(46,`boolean`),Fu()(),rs$1(47,`td`)(48,`div`,9),RC(49,`false`),Fu()()(),rs$1(50,`tr`)(51,`td`),RC(52,`name`),Fu(),rs$1(53,`td`),RC(54,`Sets the name attribute of the checkbox. Required for form usage`),Fu(),rs$1(55,`td`)(56,`div`,8),RC(57,`string`),Fu()(),rs$1(58,`td`)(59,`div`,9),RC(60,`null`),Fu()()(),rs$1(61,`tr`)(62,`td`),RC(63,`suiValue`),Fu(),rs$1(64,`td`),RC(65,`Sets the value of the checkbox`),Fu(),rs$1(66,`td`)(67,`div`,8),RC(68,`any`),Fu()(),rs$1(69,`td`)(70,`div`,9),RC(71,`null`),Fu()()(),rs$1(72,`tr`)(73,`td`),RC(74,`[(value)]`),Fu(),rs$1(75,`td`),RC(76,`Sets and notifies you of changes to the checkbox's value`),Fu(),rs$1(77,`td`)(78,`div`,8),RC(79,`any`),Fu()(),rs$1(80,`td`)(81,`div`,9),RC(82,`null`),Fu()()(),rs$1(83,`tr`)(84,`td`),RC(85,`[(checked)]`),Fu(),rs$1(86,`td`),RC(87,`Sets and notifies you of changes to the checkbox's check state`),Fu(),rs$1(88,`td`)(89,`div`,8),RC(90,`boolean`),Fu()(),rs$1(91,`td`)(92,`div`,9),RC(93,`null`),Fu()()()()()())}var Ga=(()=>{class n{constructor(o){this.snippetStandard=ba,this.snippetBasicRadio=ya,this.snippetInlineRadio=Ea,this.snippetInlineRadioTs=Ca,this.snippetGroupedRadio=_a,this.snippetGroupedRadioTs=Da,this.snippetBasicSlider=wa,this.snippetGroupedSlider=Ta,this.snippetGroupedSliderTs=Ma,this.snippetToggle=Ia,this.snippetReadOnly=ka,this.snippetChecked=Pa,this.snippetIndeterminate=Aa,this.snippetDisabled=Fa,this.snippetFitted=Va,o.setTitle(`Checkbox | Ngx Semantic`)}static{this.ɵfac=function(a){return new(a||n)(Ce(tV))}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-checkbox`]],standalone:!1,decls:3,vars:2,consts:[[`header`,`Checkbox`,`subHeader`,`A checkbox allows a user to select a value from a small set of options, often binary`],[4,`docPageContent`],[`sui-header`,``,`suiDividing`,``],[3,`templateCode`],[`sui-header`,``],[`docDemo`,``],[3,`templateCode`,`componentCode`],[`sui-table`,``,`suiCelled`,``,`suiDefinition`,``],[`sui-label`,``,`suiColour`,`teal`],[`sui-label`,``,`suiColour`,`grey`]],template:function(a,s){a&1&&(rs$1(0,`doc-page`,0),Lh$1(1,oc,67,15,`div`,1)(2,ac,94,0,`div`,1),Fu()),a&2&&(HD(),Bh$1(`docPageContent`,`definition`),HD(),Bh$1(`docPageContent`,`api`))},dependencies:[wr$1,vr$1,Ri,Oi,fi,U$1,Ys$1,Ba,Oa,La,Ha,Ra,Wa,za,Na,ja,Ua,$a,Ya],encapsulation:2,changeDetection:1})}}return n})();var Xa=`<sui-progress
    suiShowProgress
    [suiValue]="standardValue">
  Uploading Files
</sui-progress>
`;var Ja=`<sui-progress
    suiIndicating
    suiState="active"
    [suiValue]="indicatingValue">
  {{ indicatingValue }}% Funded
</sui-progress>
`;var Ka=`indicatingValue = 40;
`;var Za=`<sui-progress
    [suiValue]="28">
</sui-progress>
`;var qa=`<sui-progress
    suiShowProgress
    [suiValue]="35">
</sui-progress>
`;var Qa=`<sui-progress
    suiState="active"
    [suiValue]="51">
  Uploading Files
</sui-progress>
`;var es=`<sui-progress
    suiState="success"
    [suiValue]="100">
  Everything worked, your file is all ready.
</sui-progress>
`;var ts=`<sui-progress
    suiState="warning"
    [suiValue]="100">
  Your file didn't meet the minimum resolution requirements.
</sui-progress>
`;var is=`<sui-progress
    suiState="error"
    [suiValue]="100">
  There was an error.
</sui-progress>
`;var ns=`<sui-progress
    disabled
    [suiValue]="38">
</sui-progress>
`;var os=`<div sui-segment suiInverted>
  <sui-progress
      suiInverted
      suiShowProgress
      [suiValue]="15">
    Uploading Files
  </sui-progress>
  <sui-progress
      suiInverted
      suiShowProgress
      suiState="success"
      [suiValue]="100">
    Success
  </sui-progress>
  <sui-progress
      suiInverted
      suiShowProgress
      suiState="warning"
      [suiValue]="100">
    Warning
  </sui-progress>
  <sui-progress
      suiInverted
      suiShowProgress
      suiState="error"
      [suiValue]="100">
    Error
  </sui-progress>
</div>
`;var as=`<div sui-segment>
  <sui-progress
      suiAttached="top"
      [suiValue]="21">
  </sui-progress>
  <p style="margin: 20px">La la la la</p>
  <sui-progress
      suiAttached="bottom"
      [suiValue]="31">
  </sui-progress>
</div>
`;var ss=`<div sui-card>
  <div suiCardImage>
    <img src="/assets/images/wireframes/image.png"/>
  </div>
  <div suiCardContent>
    <a suiCardHeader>Project</a>
    <div suiCardMeta>
      <span class="date">Started in 2014</span>
    </div>
  </div>
  <div suiCardExtra>
    <a>
      <i sui-icon suiIconType="user"></i>
      22 Friends
    </a>
  </div>
  <sui-progress
      suiAttached="bottom"
      [suiValue]="31">
  </sui-progress>
</div>
`;var rs=`<sui-progress
    suiSize="tiny"
    [suiValue]="61">
  Tiny
</sui-progress>
<sui-progress
    suiSize="small"
    [suiValue]="21">
  Small
</sui-progress>
<sui-progress
    [suiValue]="41">
  Standard
</sui-progress>
<sui-progress
    suiSize="large"
    [suiValue]="5">
  Large
</sui-progress>
<sui-progress
    suiSize="big"
    [suiValue]="14">
  Big
</sui-progress>
`;var ls=`<sui-progress
    suiColour="red"
    [suiValue]="59">
</sui-progress>
<sui-progress
    suiColour="orange"
    [suiValue]="31">
</sui-progress>
<sui-progress
    suiColour="yellow"
    [suiValue]="48">
</sui-progress>
<sui-progress
    suiColour="olive"
    [suiValue]="35">
</sui-progress>
<sui-progress
    suiColour="green"
    [suiValue]="35">
</sui-progress>
<sui-progress
    suiColour="teal"
    [suiValue]="31">
</sui-progress>
<sui-progress
    suiColour="blue"
    [suiValue]="35">
</sui-progress>
<sui-progress
    suiColour="violet"
    [suiValue]="18">
</sui-progress>
<sui-progress
    suiColour="purple"
    [suiValue]="22">
</sui-progress>
<sui-progress
    suiColour="pink"
    [suiValue]="50">
</sui-progress>
<sui-progress
    suiColour="brown"
    [suiValue]="18">
</sui-progress>
<sui-progress
    suiColour="grey"
    [suiValue]="56">
</sui-progress>
<sui-progress
    suiColour="black"
    [suiValue]="45">
</sui-progress>
`;var ds=`<div sui-segment suiInverted>
  <sui-progress
      suiInverted
      suiShowProgress
      suiColour="red"
      [suiValue]="59">
  </sui-progress>
  <sui-progress
      suiInverted
      suiShowProgress
      suiColour="orange"
      [suiValue]="31">
  </sui-progress>
  <sui-progress
      suiInverted
      suiShowProgress
      suiColour="yellow"
      [suiValue]="48">
  </sui-progress>
  <sui-progress
      suiInverted
      suiShowProgress
      suiColour="olive"
      [suiValue]="35">
  </sui-progress>
  <sui-progress
      suiInverted
      suiShowProgress
      suiColour="green"
      [suiValue]="35">
  </sui-progress>
  <sui-progress
      suiInverted
      suiShowProgress
      suiColour="teal"
      [suiValue]="31">
  </sui-progress>
  <sui-progress
      suiInverted
      suiShowProgress
      suiColour="blue"
      [suiValue]="35">
  </sui-progress>
  <sui-progress
      suiInverted
      suiShowProgress
      suiColour="violet"
      [suiValue]="18">
  </sui-progress>
  <sui-progress
      suiInverted
      suiShowProgress
      suiColour="purple"
      [suiValue]="22">
  </sui-progress>
  <sui-progress
      suiInverted
      suiShowProgress
      suiColour="pink"
      [suiValue]="50">
  </sui-progress>
  <sui-progress
      suiInverted
      suiShowProgress
      suiColour="brown"
      [suiValue]="18">
  </sui-progress>
  <sui-progress
      suiInverted
      suiShowProgress
      suiColour="grey"
      [suiValue]="56">
  </sui-progress>
  <sui-progress
      suiInverted
      suiShowProgress
      suiColour="black"
      [suiValue]="45">
  </sui-progress>
</div>
`;var pe=(()=>{class n{constructor(){this.suiAttached=null,this.suiSize=null,this.suiColour=null,this.suiState=null,this.suiIndicating=!1,this.disabled=!1,this.suiInverted=!1,this.suiShowProgress=!1,this.value=0,this.maxValue=100,this.progressPercentage=0}set suiValue(o){this.value=+o,this.calculatePercentage()}get suiValue(){return this.value}set suiMaxValue(o){this.maxValue=+o,this.calculatePercentage()}get suiMaxValue(){return this.maxValue}get classes(){return J.combineToClass([`ui`,this.suiSize??``,this.suiColour??``,this.suiAttached?`${this.suiAttached} attached`:``,J.getPropClass(this.suiIndicating,`indicating`),J.getPropClass(this.disabled,`disabled`),J.getPropClass(this.suiInverted,`inverted`),`progress`,this.suiState??``])}calculatePercentage(){this.value>this.maxValue||(this.progressPercentage=Math.ceil(this.value*100/this.maxValue))}static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=(function(){let o=[`*`];function a(s,u){if(s&1&&(rs$1(0,`div`,2),RC(1),Fu()),s&2){let p=tC();HD(),Hu(``,p.progressPercentage,`%`)}}return wI({type:n,selectors:[[`sui-progress`]],inputs:{suiAttached:`suiAttached`,suiSize:`suiSize`,suiColour:`suiColour`,suiState:`suiState`,suiIndicating:`suiIndicating`,disabled:`disabled`,suiInverted:`suiInverted`,suiShowProgress:`suiShowProgress`,suiValue:`suiValue`,suiMaxValue:`suiMaxValue`},ngContentSelectors:o,decls:5,vars:5,consts:[[3,`ngClass`],[1,`bar`],[1,`progress`],[1,`label`]],template:function(u,p){u&1&&(rC(),rs$1(0,`div`,0)(1,`div`,1),$I(2,a,2,1,`div`,2),Fu(),rs$1(3,`div`,3),oC(4),Fu()()),u&2&&(Bh$1(`ngClass`,p.classes),Vh$1(`data-percent`,p.progressPercentage),HD(),tg$1(`width`,p.progressPercentage,`%`),HD(),GI(p.suiShowProgress?2:-1))},dependencies:[rl$1,Ow],styles:[`[_nghost-%COMP%]{width:100%}`],changeDetection:1})})()}}return KT([ve$1()],n.prototype,`suiIndicating`,void 0),KT([ve$1()],n.prototype,`disabled`,void 0),KT([ve$1()],n.prototype,`suiInverted`,void 0),KT([ve$1()],n.prototype,`suiShowProgress`,void 0),n})();var ms=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵmod=Cn({type:n})}static{this.ɵinj=bt({imports:[pe]})}}return n})();var ue=class{constructor(){this.standardValue=31,this.indicatingValue=40}addToStandard(l){let o=this.standardValue+l;o>100?o=100:o<0&&(o=0),this.standardValue=o}addToIndicating(l){let o=this.indicatingValue+l;o>100?o=100:o<0&&(o=0),this.indicatingValue=o}};var ps=(()=>{class n extends ue{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-progress-standard-example`]],standalone:!1,features:[uo$1],decls:2,vars:1,consts:[[`suiShowProgress`,``,3,`suiValue`]],template:function(a,s){a&1&&(rs$1(0,`sui-progress`,0),RC(1,` Uploading Files
`),Fu()),a&2&&Bh$1(`suiValue`,s.standardValue)},dependencies:[pe],encapsulation:2,changeDetection:1})}}return n})();var us=(()=>{class n extends ue{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-progress-indicating-example`]],standalone:!1,features:[uo$1],decls:2,vars:2,consts:[[`suiIndicating`,``,`suiState`,`active`,3,`suiValue`]],template:function(a,s){a&1&&(rs$1(0,`sui-progress`,0),RC(1),Fu()),a&2&&(Bh$1(`suiValue`,s.indicatingValue),HD(),Hu(` `,s.indicatingValue,`% Funded
`))},dependencies:[pe],encapsulation:2,changeDetection:1})}}return n})();var cs=(()=>{class n extends ue{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-progress-bar-example`]],standalone:!1,features:[uo$1],decls:1,vars:1,consts:[[3,`suiValue`]],template:function(a,s){a&1&&Hh(0,`sui-progress`,0),a&2&&Bh$1(`suiValue`,28)},dependencies:[pe],encapsulation:2,changeDetection:1})}}return n})();var hs=(()=>{class n extends ue{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-progress-progress-example`]],standalone:!1,features:[uo$1],decls:1,vars:1,consts:[[`suiShowProgress`,``,3,`suiValue`]],template:function(a,s){a&1&&Hh(0,`sui-progress`,0),a&2&&Bh$1(`suiValue`,35)},dependencies:[pe],encapsulation:2,changeDetection:1})}}return n})();var fs=(()=>{class n extends ue{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-progress-label-example`]],standalone:!1,features:[uo$1],decls:2,vars:1,consts:[[`suiShowProgress`,``,3,`suiValue`]],template:function(a,s){a&1&&(rs$1(0,`sui-progress`,0),RC(1,` Uploading Files
`),Fu()),a&2&&Bh$1(`suiValue`,45)},dependencies:[pe],encapsulation:2,changeDetection:1})}}return n})();var gs=(()=>{class n extends ue{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-progress-active-example`]],standalone:!1,features:[uo$1],decls:2,vars:1,consts:[[`suiState`,`active`,3,`suiValue`]],template:function(a,s){a&1&&(rs$1(0,`sui-progress`,0),RC(1,` Uploading Files
`),Fu()),a&2&&Bh$1(`suiValue`,51)},dependencies:[pe],encapsulation:2,changeDetection:1})}}return n})();var Ss=(()=>{class n extends ue{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-progress-success-example`]],standalone:!1,features:[uo$1],decls:2,vars:1,consts:[[`suiState`,`success`,3,`suiValue`]],template:function(a,s){a&1&&(rs$1(0,`sui-progress`,0),RC(1,` Everything worked, your file is all ready.
`),Fu()),a&2&&Bh$1(`suiValue`,100)},dependencies:[pe],encapsulation:2,changeDetection:1})}}return n})();var vs=(()=>{class n extends ue{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-progress-warning-example`]],standalone:!1,features:[uo$1],decls:2,vars:1,consts:[[`suiState`,`warning`,3,`suiValue`]],template:function(a,s){a&1&&(rs$1(0,`sui-progress`,0),RC(1,` Your file didn't meet the minimum resolution requirements.
`),Fu()),a&2&&Bh$1(`suiValue`,100)},dependencies:[pe],encapsulation:2,changeDetection:1})}}return n})();var xs=(()=>{class n extends ue{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-progress-error-example`]],standalone:!1,features:[uo$1],decls:2,vars:1,consts:[[`suiState`,`error`,3,`suiValue`]],template:function(a,s){a&1&&(rs$1(0,`sui-progress`,0),RC(1,` There was an error.
`),Fu()),a&2&&Bh$1(`suiValue`,100)},dependencies:[pe],encapsulation:2,changeDetection:1})}}return n})();var bs=(()=>{class n extends ue{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-progress-disabled-example`]],standalone:!1,features:[uo$1],decls:1,vars:1,consts:[[`disabled`,``,3,`suiValue`]],template:function(a,s){a&1&&Hh(0,`sui-progress`,0),a&2&&Bh$1(`suiValue`,38)},dependencies:[pe],encapsulation:2,changeDetection:1})}}return n})();var ys=(()=>{class n extends ue{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-progress-inverted-example`]],standalone:!1,features:[uo$1],decls:9,vars:4,consts:[[`sui-segment`,``,`suiInverted`,``],[`suiInverted`,``,`suiShowProgress`,``,3,`suiValue`],[`suiInverted`,``,`suiShowProgress`,``,`suiState`,`success`,3,`suiValue`],[`suiInverted`,``,`suiShowProgress`,``,`suiState`,`warning`,3,`suiValue`],[`suiInverted`,``,`suiShowProgress`,``,`suiState`,`error`,3,`suiValue`]],template:function(a,s){a&1&&(rs$1(0,`div`,0)(1,`sui-progress`,1),RC(2,` Uploading Files `),Fu(),rs$1(3,`sui-progress`,2),RC(4,` Success `),Fu(),rs$1(5,`sui-progress`,3),RC(6,` Warning `),Fu(),rs$1(7,`sui-progress`,4),RC(8,` Error `),Fu()()),a&2&&(HD(),Bh$1(`suiValue`,15),HD(2),Bh$1(`suiValue`,100),HD(2),Bh$1(`suiValue`,100),HD(2),Bh$1(`suiValue`,100))},dependencies:[ze,pe],encapsulation:2,changeDetection:1})}}return n})();var Es=(()=>{class n extends ue{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-progress-attached-example`]],standalone:!1,features:[uo$1],decls:5,vars:2,consts:[[`sui-segment`,``],[`suiAttached`,`top`,3,`suiValue`],[2,`margin`,`20px`],[`suiAttached`,`bottom`,3,`suiValue`]],template:function(a,s){a&1&&(rs$1(0,`div`,0),Hh(1,`sui-progress`,1),rs$1(2,`p`,2),RC(3,`La la la la`),Fu(),Hh(4,`sui-progress`,3),Fu()),a&2&&(HD(),Bh$1(`suiValue`,21),HD(3),Bh$1(`suiValue`,31))},dependencies:[ze,pe],encapsulation:2,changeDetection:1})}}return n})();var Cs=(()=>{class n extends ue{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-progress-card-attached-example`]],standalone:!1,features:[uo$1],decls:14,vars:1,consts:[[`sui-card`,``],[`suiCardImage`,``],[`src`,`/assets/images/wireframes/image.png`],[`suiCardContent`,``],[`suiCardHeader`,``],[`suiCardMeta`,``],[1,`date`],[`suiCardExtra`,``],[`sui-icon`,``,`suiIconType`,`user`],[`suiAttached`,`bottom`,3,`suiValue`]],template:function(a,s){a&1&&(rs$1(0,`div`,0)(1,`div`,1),Hh(2,`img`,2),Fu(),rs$1(3,`div`,3)(4,`a`,4),RC(5,`Project`),Fu(),rs$1(6,`div`,5)(7,`span`,6),RC(8,`Started in 2014`),Fu()()(),rs$1(9,`div`,7)(10,`a`),Hh(11,`i`,8),RC(12,` 22 Friends `),Fu()(),Hh(13,`sui-progress`,9),Fu()),a&2&&(HD(13),Bh$1(`suiValue`,31))},dependencies:[P,w$1,b,A,E,L,we,pe],encapsulation:2,changeDetection:1})}}return n})();var _s=(()=>{class n extends ue{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-progress-size-example`]],standalone:!1,features:[uo$1],decls:10,vars:5,consts:[[`suiSize`,`tiny`,3,`suiValue`],[`suiSize`,`small`,3,`suiValue`],[3,`suiValue`],[`suiSize`,`large`,3,`suiValue`],[`suiSize`,`big`,3,`suiValue`]],template:function(a,s){a&1&&(rs$1(0,`sui-progress`,0),RC(1,` Tiny
`),Fu(),rs$1(2,`sui-progress`,1),RC(3,` Small
`),Fu(),rs$1(4,`sui-progress`,2),RC(5,` Standard
`),Fu(),rs$1(6,`sui-progress`,3),RC(7,` Large
`),Fu(),rs$1(8,`sui-progress`,4),RC(9,` Big
`),Fu()),a&2&&(Bh$1(`suiValue`,61),HD(2),Bh$1(`suiValue`,21),HD(2),Bh$1(`suiValue`,41),HD(2),Bh$1(`suiValue`,5),HD(2),Bh$1(`suiValue`,14))},dependencies:[pe],encapsulation:2,changeDetection:1})}}return n})();var Ds=(()=>{class n extends ue{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-progress-colour-example`]],standalone:!1,features:[uo$1],decls:13,vars:13,consts:[[`suiColour`,`red`,3,`suiValue`],[`suiColour`,`orange`,3,`suiValue`],[`suiColour`,`yellow`,3,`suiValue`],[`suiColour`,`olive`,3,`suiValue`],[`suiColour`,`green`,3,`suiValue`],[`suiColour`,`teal`,3,`suiValue`],[`suiColour`,`blue`,3,`suiValue`],[`suiColour`,`violet`,3,`suiValue`],[`suiColour`,`purple`,3,`suiValue`],[`suiColour`,`pink`,3,`suiValue`],[`suiColour`,`brown`,3,`suiValue`],[`suiColour`,`grey`,3,`suiValue`],[`suiColour`,`black`,3,`suiValue`]],template:function(a,s){a&1&&Hh(0,`sui-progress`,0)(1,`sui-progress`,1)(2,`sui-progress`,2)(3,`sui-progress`,3)(4,`sui-progress`,4)(5,`sui-progress`,5)(6,`sui-progress`,6)(7,`sui-progress`,7)(8,`sui-progress`,8)(9,`sui-progress`,9)(10,`sui-progress`,10)(11,`sui-progress`,11)(12,`sui-progress`,12),a&2&&(Bh$1(`suiValue`,59),HD(),Bh$1(`suiValue`,31),HD(),Bh$1(`suiValue`,48),HD(),Bh$1(`suiValue`,35),HD(),Bh$1(`suiValue`,35),HD(),Bh$1(`suiValue`,31),HD(),Bh$1(`suiValue`,35),HD(),Bh$1(`suiValue`,18),HD(),Bh$1(`suiValue`,22),HD(),Bh$1(`suiValue`,50),HD(),Bh$1(`suiValue`,18),HD(),Bh$1(`suiValue`,56),HD(),Bh$1(`suiValue`,45))},dependencies:[pe],encapsulation:2,changeDetection:1})}}return n})();var ws=(()=>{class n extends ue{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-progress-inverted-colour-example`]],standalone:!1,features:[uo$1],decls:14,vars:13,consts:[[`sui-segment`,``,`suiInverted`,``],[`suiInverted`,``,`suiShowProgress`,``,`suiColour`,`red`,3,`suiValue`],[`suiInverted`,``,`suiShowProgress`,``,`suiColour`,`orange`,3,`suiValue`],[`suiInverted`,``,`suiShowProgress`,``,`suiColour`,`yellow`,3,`suiValue`],[`suiInverted`,``,`suiShowProgress`,``,`suiColour`,`olive`,3,`suiValue`],[`suiInverted`,``,`suiShowProgress`,``,`suiColour`,`green`,3,`suiValue`],[`suiInverted`,``,`suiShowProgress`,``,`suiColour`,`teal`,3,`suiValue`],[`suiInverted`,``,`suiShowProgress`,``,`suiColour`,`blue`,3,`suiValue`],[`suiInverted`,``,`suiShowProgress`,``,`suiColour`,`violet`,3,`suiValue`],[`suiInverted`,``,`suiShowProgress`,``,`suiColour`,`purple`,3,`suiValue`],[`suiInverted`,``,`suiShowProgress`,``,`suiColour`,`pink`,3,`suiValue`],[`suiInverted`,``,`suiShowProgress`,``,`suiColour`,`brown`,3,`suiValue`],[`suiInverted`,``,`suiShowProgress`,``,`suiColour`,`grey`,3,`suiValue`],[`suiInverted`,``,`suiShowProgress`,``,`suiColour`,`black`,3,`suiValue`]],template:function(a,s){a&1&&(rs$1(0,`div`,0),Hh(1,`sui-progress`,1)(2,`sui-progress`,2)(3,`sui-progress`,3)(4,`sui-progress`,4)(5,`sui-progress`,5)(6,`sui-progress`,6)(7,`sui-progress`,7)(8,`sui-progress`,8)(9,`sui-progress`,9)(10,`sui-progress`,10)(11,`sui-progress`,11)(12,`sui-progress`,12)(13,`sui-progress`,13),Fu()),a&2&&(HD(),Bh$1(`suiValue`,59),HD(),Bh$1(`suiValue`,31),HD(),Bh$1(`suiValue`,48),HD(),Bh$1(`suiValue`,35),HD(),Bh$1(`suiValue`,35),HD(),Bh$1(`suiValue`,31),HD(),Bh$1(`suiValue`,35),HD(),Bh$1(`suiValue`,18),HD(),Bh$1(`suiValue`,22),HD(),Bh$1(`suiValue`,50),HD(),Bh$1(`suiValue`,18),HD(),Bh$1(`suiValue`,56),HD(),Bh$1(`suiValue`,45))},dependencies:[ze,pe],encapsulation:2,changeDetection:1})}}return n})();function Dc(n,l){n&1&&Hh(0,`doc-progress-standard-example`)}function wc(n,l){n&1&&Hh(0,`doc-progress-indicating-example`)}function Tc(n,l){n&1&&Hh(0,`doc-progress-bar-example`)}function Mc(n,l){n&1&&Hh(0,`doc-progress-progress-example`)}function Ic(n,l){n&1&&Hh(0,`doc-progress-label-example`)}function kc(n,l){n&1&&Hh(0,`doc-progress-active-example`)}function Pc(n,l){n&1&&Hh(0,`doc-progress-success-example`)}function Ac(n,l){n&1&&Hh(0,`doc-progress-warning-example`)}function Fc(n,l){n&1&&Hh(0,`doc-progress-error-example`)}function Vc(n,l){n&1&&Hh(0,`doc-progress-disabled-example`)}function Bc(n,l){n&1&&Hh(0,`doc-progress-inverted-example`)}function Oc(n,l){n&1&&Hh(0,`doc-progress-attached-example`)}function Lc(n,l){n&1&&Hh(0,`doc-progress-card-attached-example`)}function Hc(n,l){n&1&&Hh(0,`doc-progress-size-example`)}function Rc(n,l){n&1&&Hh(0,`doc-progress-colour-example`)}function Wc(n,l){n&1&&Hh(0,`doc-progress-inverted-colour-example`)}function zc(n,l){if(n&1){let o=eC();rs$1(0,`div`)(1,`h2`,2),RC(2,`Types`),Fu(),rs$1(3,`doc-code-sample`,3)(4,`h3`,4),RC(5,`Standard`),Fu(),rs$1(6,`p`),RC(7,`A standard progress bar`),Fu(),Lh$1(8,Dc,1,0,`ng-template`,5),Fu(),rs$1(9,`div`)(10,`div`,6)(11,`button`,7),Wh(`click`,function(){Ld$1(o);let s=tC();return kd$1(s.addToStandard(-11))}),Hh(12,`i`,8),Fu(),rs$1(13,`button`,9),Wh(`click`,function(){Ld$1(o);let s=tC();return kd$1(s.addToStandard(11))}),Hh(14,`i`,10),Fu()()(),rs$1(15,`doc-code-sample`,11)(16,`h3`,4),RC(17,`Indicating`),Fu(),rs$1(18,`p`),RC(19,`An indicating progress bar visually indicates the current level of progress of a task`),Fu(),Lh$1(20,wc,1,0,`ng-template`,5),Fu(),rs$1(21,`div`)(22,`div`,6)(23,`button`,7),Wh(`click`,function(){Ld$1(o);let s=tC();return kd$1(s.addToIndicating(-13))}),Hh(24,`i`,8),Fu(),rs$1(25,`button`,9),Wh(`click`,function(){Ld$1(o);let s=tC();return kd$1(s.addToIndicating(13))}),Hh(26,`i`,10),Fu()()(),rs$1(27,`h2`,2),RC(28,`Content`),Fu(),rs$1(29,`doc-code-sample`,3)(30,`h3`,4),RC(31,`Bar`),Fu(),rs$1(32,`p`),RC(33,`A progress element can contain a bar visually indicating progress`),Fu(),Lh$1(34,Tc,1,0,`ng-template`,5),Fu(),rs$1(35,`doc-code-sample`,3)(36,`h3`,4),RC(37,`Progress`),Fu(),rs$1(38,`p`),RC(39,`A progress bar can contain a text value indicating current progress`),Fu(),Lh$1(40,Mc,1,0,`ng-template`,5),Fu(),rs$1(41,`doc-code-sample`,3)(42,`h3`,4),RC(43,`Label`),Fu(),rs$1(44,`p`),RC(45,`A progress element can contain a label`),Fu(),Lh$1(46,Ic,1,0,`ng-template`,5),Fu(),rs$1(47,`h2`,2),RC(48,`States`),Fu(),rs$1(49,`doc-code-sample`,3)(50,`h3`,4),RC(51,`Active`),Fu(),rs$1(52,`p`),RC(53,`A progress bar can show activity`),Fu(),Lh$1(54,kc,1,0,`ng-template`,5),Fu(),rs$1(55,`doc-code-sample`,3)(56,`h3`,4),RC(57,`Success`),Fu(),rs$1(58,`p`),RC(59,`A progress bar can show a success state`),Fu(),Lh$1(60,Pc,1,0,`ng-template`,5),Fu(),rs$1(61,`doc-code-sample`,3)(62,`h3`,4),RC(63,`Warning`),Fu(),rs$1(64,`p`),RC(65,`A progress bar can show a warning state`),Fu(),Lh$1(66,Ac,1,0,`ng-template`,5),Fu(),rs$1(67,`doc-code-sample`,3)(68,`h3`,4),RC(69,`Error`),Fu(),rs$1(70,`p`),RC(71,`A progress bar can show an error state`),Fu(),Lh$1(72,Fc,1,0,`ng-template`,5),Fu(),rs$1(73,`doc-code-sample`,3)(74,`h3`,4),RC(75,`Disabled`),Fu(),rs$1(76,`p`),RC(77,`A progress bar can show an error state`),Fu(),Lh$1(78,Vc,1,0,`ng-template`,5),Fu(),rs$1(79,`h2`,2),RC(80,`Variations`),Fu(),rs$1(81,`doc-code-sample`,3)(82,`h3`,4),RC(83,`Inverted`),Fu(),rs$1(84,`p`),RC(85,`A progress bar can have its colors inverted`),Fu(),Lh$1(86,Bc,1,0,`ng-template`,5),Fu(),rs$1(87,`doc-code-sample`,3)(88,`h3`,4),RC(89,`Attached`),Fu(),rs$1(90,`p`),RC(91,`AA progress bar can show progress of an element`),Fu(),Lh$1(92,Oc,1,0,`ng-template`,5),Fu(),rs$1(93,`doc-code-sample`,3),Lh$1(94,Lc,1,0,`ng-template`,5),Fu(),rs$1(95,`doc-code-sample`,3)(96,`h3`,4),RC(97,`Size`),Fu(),rs$1(98,`p`),RC(99,`A progress bar can vary in size`),Fu(),rs$1(100,`div`,12),RC(101,` Some small sizes may not be able to fit an inlined label `),Fu(),Lh$1(102,Hc,1,0,`ng-template`,5),Fu(),rs$1(103,`doc-code-sample`,3)(104,`h3`,4),RC(105,`Colours`),Fu(),rs$1(106,`p`),RC(107,`Can have different colours`),Fu(),Lh$1(108,Rc,1,0,`ng-template`,5),Fu(),rs$1(109,`doc-code-sample`,3)(110,`h3`,4),RC(111,`Inverted Colours`),Fu(),rs$1(112,`p`),RC(113,`These colors can also be inverted for improved contrast on dark backgrounds`),Fu(),Lh$1(114,Wc,1,0,`ng-template`,5),Fu()()}if(n&2){let o=tC();HD(3),Bh$1(`templateCode`,o.snippetStandard),HD(12),Bh$1(`templateCode`,o.snippetIndicating)(`componentCode`,o.snippetIndicatingTs),HD(14),Bh$1(`templateCode`,o.snippetBar),HD(6),Bh$1(`templateCode`,o.snippetProgress),HD(6),Bh$1(`templateCode`,o.snippetStandard),HD(8),Bh$1(`templateCode`,o.snippetActive),HD(6),Bh$1(`templateCode`,o.snippetSuccess),HD(6),Bh$1(`templateCode`,o.snippetWarning),HD(6),Bh$1(`templateCode`,o.snippetError),HD(6),Bh$1(`templateCode`,o.snippetDisabled),HD(8),Bh$1(`templateCode`,o.snippetInverted),HD(6),Bh$1(`templateCode`,o.snippetAttached),HD(6),Bh$1(`templateCode`,o.snippetCardAttached),HD(2),Bh$1(`templateCode`,o.snippetSize),HD(8),Bh$1(`templateCode`,o.snippetColour),HD(6),Bh$1(`templateCode`,o.snippetInvertedColour)}}function Nc(n,l){n&1&&(rs$1(0,`div`)(1,`h2`,2),RC(2,`sui-progress`),Fu(),rs$1(3,`h4`,4),RC(4,`Properties`),Fu(),rs$1(5,`table`,13)(6,`thead`)(7,`tr`)(8,`th`),RC(9,`Property`),Fu(),rs$1(10,`th`),RC(11,`Description`),Fu(),rs$1(12,`th`),RC(13,`Type`),Fu(),rs$1(14,`th`),RC(15,`Default`),Fu()()(),rs$1(16,`tbody`)(17,`tr`)(18,`td`),RC(19,`suiColour`),Fu(),rs$1(20,`td`),RC(21,`Set the progress colour. Allowed values could be `),rs$1(22,`span`,14),RC(23,`'red'`),Fu(),RC(24,` | `),rs$1(25,`span`,14),RC(26,`'orange'`),Fu(),RC(27,` | `),rs$1(28,`span`,14),RC(29,`'yellow'`),Fu(),RC(30,` | `),rs$1(31,`span`,14),RC(32,`'olive'`),Fu(),RC(33,` | `),rs$1(34,`span`,14),RC(35,`'green'`),Fu(),RC(36,` | `),rs$1(37,`span`,14),RC(38,`'teal'`),Fu(),RC(39,` | `),rs$1(40,`span`,14),RC(41,`'blue'`),Fu(),RC(42,` | `),rs$1(43,`span`,14),RC(44,`'violet'`),Fu(),RC(45,` | `),rs$1(46,`span`,14),RC(47,`'purple'`),Fu(),RC(48,` | `),rs$1(49,`span`,14),RC(50,`'pink'`),Fu(),RC(51,` | `),rs$1(52,`span`,14),RC(53,`'brown'`),Fu(),RC(54,` | `),rs$1(55,`span`,14),RC(56,`'grey'`),Fu(),RC(57,` | `),rs$1(58,`span`,14),RC(59,`'black'`),Fu(),RC(60,` | `),rs$1(61,`span`,14),RC(62,`null`),Fu()(),rs$1(63,`td`)(64,`div`,15),RC(65,` string `),Fu()(),rs$1(66,`td`)(67,`div`,16),RC(68,` null `),Fu()()(),rs$1(69,`tr`)(70,`td`),RC(71,`suiSize`),Fu(),rs$1(72,`td`),RC(73,`Set the progress size. Allowed values could be `),rs$1(74,`span`,14),RC(75,`'mini'`),Fu(),RC(76,` | `),rs$1(77,`span`,14),RC(78,`'tiny'`),Fu(),RC(79,` | `),rs$1(80,`span`,14),RC(81,`'small'`),Fu(),RC(82,` | `),rs$1(83,`span`,14),RC(84,`'medium'`),Fu(),RC(85,` | `),rs$1(86,`span`,14),RC(87,`'big'`),Fu(),RC(88,` | `),rs$1(89,`span`,14),RC(90,`'huge'`),Fu(),RC(91,` | `),rs$1(92,`span`,14),RC(93,`'massive'`),Fu(),RC(94,` | `),rs$1(95,`span`,14),RC(96,`null`),Fu()(),rs$1(97,`td`)(98,`div`,15),RC(99,` string `),Fu()(),rs$1(100,`td`)(101,`div`,16),RC(102,` null `),Fu()()(),rs$1(103,`tr`)(104,`td`),RC(105,`suiState`),Fu(),rs$1(106,`td`),RC(107,` Determines the progress' state. Allowed values could be `),rs$1(108,`span`,14),RC(109,`'active'`),Fu(),RC(110,` | `),rs$1(111,`span`,14),RC(112,`'success'`),Fu(),RC(113,` | `),rs$1(114,`span`,14),RC(115,`'warning'`),Fu(),RC(116,` | `),rs$1(117,`span`,14),RC(118,`'error'`),Fu(),RC(119,` | `),rs$1(120,`span`,14),RC(121,`null`),Fu()(),rs$1(122,`td`)(123,`div`,15),RC(124,`string`),Fu()(),rs$1(125,`td`)(126,`div`,16),RC(127,`null`),Fu()()(),rs$1(128,`tr`)(129,`td`),RC(130,`suiAttached`),Fu(),rs$1(131,`td`),RC(132,` Determines the progress' attachment position. Allowed values could be `),rs$1(133,`span`,14),RC(134,`'bottom'`),Fu(),RC(135,` | `),rs$1(136,`span`,14),RC(137,`'top'`),Fu(),RC(138,` | `),rs$1(139,`span`,14),RC(140,`null`),Fu()(),rs$1(141,`td`)(142,`div`,15),RC(143,`string`),Fu()(),rs$1(144,`td`)(145,`div`,16),RC(146,`null`),Fu()()(),rs$1(147,`tr`)(148,`td`),RC(149,`suiIndicating`),Fu(),rs$1(150,`td`),RC(151,` Determines if the progress is indicating `),Fu(),rs$1(152,`td`)(153,`div`,15),RC(154,`boolean`),Fu()(),rs$1(155,`td`)(156,`div`,16),RC(157,`false`),Fu()()(),rs$1(158,`tr`)(159,`td`),RC(160,`disabled`),Fu(),rs$1(161,`td`),RC(162,` Determines if the progress is disabled `),Fu(),rs$1(163,`td`)(164,`div`,15),RC(165,`boolean`),Fu()(),rs$1(166,`td`)(167,`div`,16),RC(168,`false`),Fu()()(),rs$1(169,`tr`)(170,`td`),RC(171,`suiInverted`),Fu(),rs$1(172,`td`),RC(173,`Determines whether the progress bar uses inverted colours`),Fu(),rs$1(174,`td`)(175,`div`,15),RC(176,`boolean`),Fu()(),rs$1(177,`td`)(178,`div`,16),RC(179,`false`),Fu()()(),rs$1(180,`tr`)(181,`td`),RC(182,`suiShowProgress`),Fu(),rs$1(183,`td`),RC(184,`Determines whether the progress percentage is displayed`),Fu(),rs$1(185,`td`)(186,`div`,15),RC(187,`boolean`),Fu()(),rs$1(188,`td`)(189,`div`,16),RC(190,`false`),Fu()()()()()())}var Ts=(()=>{class n{constructor(o){this.snippetStandard=Xa,this.snippetIndicating=Ja,this.snippetIndicatingTs=Ka,this.snippetBar=Za,this.snippetProgress=qa,this.snippetActive=Qa,this.snippetSuccess=es,this.snippetWarning=ts,this.snippetError=is,this.snippetDisabled=ns,this.snippetInverted=os,this.snippetAttached=as,this.snippetCardAttached=ss,this.snippetSize=rs,this.snippetColour=ls,this.snippetInvertedColour=ds,this.standardValue=31,this.indicatingValue=40,o.setTitle(`Progress | Ngx Semantic`)}addToStandard(o){let a=this.standardValue+o;a>100?a=100:a<0&&(a=0),this.standardValue=a}addToIndicating(o){let a=this.indicatingValue+o;a>100?a=100:a<0&&(a=0),this.indicatingValue=a}static{this.ɵfac=function(a){return new(a||n)(Ce(tV))}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-progress`]],standalone:!1,decls:3,vars:2,consts:[[`header`,`Progress`,`subHeader`,`A progress bar shows the progression of a task`],[4,`docPageContent`],[`sui-header`,``,`suiDividing`,``],[3,`templateCode`],[`sui-header`,``],[`docDemo`,``],[`sui-buttons`,``],[`sui-button`,``,`suiIcon`,``,`suiBasic`,``,`suiColour`,`red`,3,`click`],[`sui-icon`,``,`suiIconType`,`minus`],[`sui-button`,``,`suiIcon`,``,`suiBasic`,``,`suiColour`,`green`,3,`click`],[`sui-icon`,``,`suiIconType`,`plus`],[3,`templateCode`,`componentCode`],[`sui-message`,``,`suiState`,`info`],[`sui-table`,``,`suiCelled`,``,`suiDefinition`,``],[`sui-label`,``],[`sui-label`,``,`suiColour`,`teal`],[`sui-label`,``,`suiColour`,`grey`]],template:function(a,s){a&1&&(rs$1(0,`doc-page`,0),Lh$1(1,zc,115,17,`div`,1)(2,Nc,191,0,`div`,1),Fu()),a&2&&(HD(),Bh$1(`docPageContent`,`definition`),HD(),Bh$1(`docPageContent`,`api`))},dependencies:[wr$1,vr$1,Ri,Oi,fi,U$1,Ys$1,Ii,Di$1,we,li,ps,us,cs,hs,fs,gs,Ss,vs,xs,bs,ys,Es,Cs,_s,Ds,ws],encapsulation:2,changeDetection:1})}}return n})();var Ms=`<button sui-button suiIcon
        sui-popup suiPopupContent="Add users to your feed">
  <i sui-icon suiIconType="add"></i>
</button>
`;var Is=`<img sui-image suiAvatar
     sui-popup suiPopupTitle="Elliot Fu" suiPopupContent="Elliot has been a member since July 2012"
     src="/assets/images/elliot.jpg"/>
<img sui-image suiAvatar
     sui-popup suiPopupTitle="Stevie Feliciano" suiPopupContent="Stevie has been a member since August 2013"
     src="/assets/images/stevie.jpg"/>
<img sui-image suiAvatar
     sui-popup suiPopupTitle="Matt" suiPopupContent="Matt has been a member since July 2014"
     src="/assets/images/matt.jpg"/>
`;var ks=`<div sui-card
     sui-popup suiPopupTitle="User Rating" [suiPopupContent]="popupContent">
  <div suiCardImage>
    <img src="https://semantic-ui.com/images/movies/watchmen-horizontal.jpg"/>
  </div>
  <div suiCardContent>
    <div suiCardHeader>Watchmen</div>
    <div suiCardDescription>
      In a gritty and alternate 1985 the glory days of costumed vigilantes have been brought to a close by a
      government crackdown, but after one of the masked veterans is brutally murdered an investigation into the
      killer is initiated.
    </div>
  </div>
  <div sui-buttons suiAttached suiWidth="two" suiAttachedPosition="bottom">
    <div sui-button>
      <i sui-icon suiIconType="add"></i>
      Queue
    </div>
    <div sui-button suiEmphasis="primary">
      <i sui-icon suiIconType="play"></i>
      Watch
    </div>
  </div>
</div>

<ng-template #popupContent>
  <sui-rating suiValue="3" suiMaxValue="5"></sui-rating>
</ng-template>
`;var Ps=`<button sui-button suiIcon
        sui-popup suiPopupBasic suiPopupContent="The default theme's basic popup removes the pointing arrow.">
  <i sui-icon suiIconType="add"></i>
</button>
`;var As=`<i sui-icon suiCircular suiLink suiIconType="heart"
   sui-popup suiPopupWidth="wide"
   suiPopupContent="Hello. This is a wide pop-up which allows for lots of content with additional space. You can fit a lot of words here and the paragraphs will be pretty wide."></i>
<i sui-icon suiCircular suiLink suiIconType="heart"
   sui-popup suiPopupWidth="very wide"
   suiPopupContent="Hello. This is a very wide pop-up which allows for lots of content with additional space. You can fit a lot of words here and the paragraphs will be pretty wide."></i>
`;var Fs=`<div sui-button
     sui-popup [suiPopupContent]="fluidPopup">
  Show fluid popup
</div>
<ng-template #fluidPopup>
  <div sui-grid suiDivided="divided" suiAlignment="center aligned" suiWidth="four">
    <div suiGridColumn>1</div>
    <div suiGridColumn>2</div>
    <div suiGridColumn>3</div>
    <div suiGridColumn>4</div>
  </div>
</ng-template>
`;var Vs=`<i sui-icon suiCircular suiLink suiIconType="heart"
   sui-popup suiPopupSize="mini"
   suiPopupContent="Hello. This is a mini popup"></i>
<i sui-icon suiCircular suiLink suiIconType="heart"
   sui-popup suiPopupSize="tiny"
   suiPopupContent="Hello. This is a tiny popup"></i>
<i sui-icon suiCircular suiLink suiIconType="heart"
   sui-popup suiPopupSize="small"
   suiPopupContent="Hello. This is a small popup"></i>
<i sui-icon suiCircular suiLink suiIconType="heart"
   sui-popup suiPopupSize="large"
   suiPopupContent="Hello. This is a large popup"></i>
<i sui-icon suiCircular suiLink suiIconType="heart"
   sui-popup suiPopupSize="huge"
   suiPopupContent="Hello. This is a huge popup"></i>
`;var Bs=`<div sui-button
     sui-popup suiPopupFlowing [suiPopupContent]="flowingTemplate">
  Show flowing popup
</div>
<ng-template #flowingTemplate>
  <div sui-grid suiDivided="divided" suiAlignment="center aligned" suiWidth="three">
    <div suiGridColumn>
      <div sui-header>Basic Plan</div>
      <p><b>2</b> projects, $10 a month</p>
      <div sui-button>Choose</div>
    </div>
    <div suiGridColumn>
      <div sui-header>Business Plan</div>
      <p><b>5</b> projects, $20 a month</p>
      <div sui-button>Choose</div>
    </div>
    <div suiGridColumn>
      <div sui-header>Premium Plan</div>
      <p><b>8</b> projects, $25 a month</p>
      <div sui-button>Choose</div>
    </div>
  </div>
</ng-template>
`;var Os=`<i sui-icon suiCircular suiLink suiIconType="heart"
   sui-popup suiPopupInverted suiPopupContent="Hello. This is an inverted popup"></i>
<button sui-button suiIcon
        sui-popup suiPopupInverted suiPopupContent="Hello. This is an inverted popup">
  <i sui-icon suiIconType="add"></i>
</button>
`;var Ls=`<i sui-icon suiCircular suiColour="red" suiSize="big" suiIconType="heart"
   sui-popup suiPopupPlacement="bottom left" suiPopupContent="This is a bottom left popup"></i>
<i sui-icon suiCircular suiColour="teal" suiSize="big" suiIconType="heart"
   sui-popup suiPopupPlacement="top right" suiPopupContent="This is a top right popup"></i>
`;function Qc(n,l){n&1&&Hh(0,`sui-rating`,12)}function e0(n,l){n&1&&(rs$1(0,`div`,2)(1,`div`,3),RC(2,`1`),Fu(),rs$1(3,`div`,3),RC(4,`2`),Fu(),rs$1(5,`div`,3),RC(6,`3`),Fu(),rs$1(7,`div`,3),RC(8,`4`),Fu()())}function t0(n,l){n&1&&(rs$1(0,`div`,2)(1,`div`,3)(2,`div`,4),RC(3,`Basic Plan`),Fu(),rs$1(4,`p`)(5,`b`),RC(6,`2`),Fu(),RC(7,` projects, $10 a month`),Fu(),rs$1(8,`div`,5),RC(9,`Choose`),Fu()(),rs$1(10,`div`,3)(11,`div`,4),RC(12,`Business Plan`),Fu(),rs$1(13,`p`)(14,`b`),RC(15,`5`),Fu(),RC(16,` projects, $20 a month`),Fu(),rs$1(17,`div`,5),RC(18,`Choose`),Fu()(),rs$1(19,`div`,3)(20,`div`,4),RC(21,`Premium Plan`),Fu(),rs$1(22,`p`)(23,`b`),RC(24,`8`),Fu(),RC(25,` projects, $25 a month`),Fu(),rs$1(26,`div`,5),RC(27,`Choose`),Fu()()())}var Hs=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-popup-standard-example`]],standalone:!1,decls:2,vars:0,consts:[[`sui-button`,``,`suiIcon`,``,`sui-popup`,``,`suiPopupContent`,`Add users to your feed`],[`sui-icon`,``,`suiIconType`,`add`]],template:function(a,s){a&1&&(rs$1(0,`button`,0),Hh(1,`i`,1),Fu())},dependencies:[Ii,we,Le],encapsulation:2,changeDetection:1})}}return n})();var Rs=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-popup-titled-example`]],standalone:!1,decls:3,vars:0,consts:[[`sui-image`,``,`suiAvatar`,``,`sui-popup`,``,`suiPopupTitle`,`Elliot Fu`,`suiPopupContent`,`Elliot has been a member since July 2012`,`src`,`/assets/images/elliot.jpg`],[`sui-image`,``,`suiAvatar`,``,`sui-popup`,``,`suiPopupTitle`,`Stevie Feliciano`,`suiPopupContent`,`Stevie has been a member since August 2013`,`src`,`/assets/images/stevie.jpg`],[`sui-image`,``,`suiAvatar`,``,`sui-popup`,``,`suiPopupTitle`,`Matt`,`suiPopupContent`,`Matt has been a member since July 2014`,`src`,`/assets/images/matt.jpg`]],template:function(a,s){a&1&&Hh(0,`img`,0)(1,`img`,1)(2,`img`,2)},dependencies:[z,Le],encapsulation:2,changeDetection:1})}}return n})();var Ws=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-popup-html-example`]],standalone:!1,decls:17,vars:1,consts:[[`popupContent`,``],[`sui-card`,``,`sui-popup`,``,`suiPopupTitle`,`User Rating`,3,`suiPopupContent`],[`suiCardImage`,``],[`src`,`https://semantic-ui.com/images/movies/watchmen-horizontal.jpg`],[`suiCardContent`,``],[`suiCardHeader`,``],[`suiCardDescription`,``],[`sui-buttons`,``,`suiAttached`,``,`suiWidth`,`two`,`suiAttachedPosition`,`bottom`],[`sui-button`,``],[`sui-icon`,``,`suiIconType`,`add`],[`sui-button`,``,`suiEmphasis`,`primary`],[`sui-icon`,``,`suiIconType`,`play`],[`suiValue`,`3`,`suiMaxValue`,`5`]],template:function(a,s){if(a&1&&(rs$1(0,`div`,1)(1,`div`,2),Hh(2,`img`,3),Fu(),rs$1(3,`div`,4)(4,`div`,5),RC(5,`Watchmen`),Fu(),rs$1(6,`div`,6),RC(7,` In a gritty and alternate 1985 the glory days of costumed vigilantes have been brought to a close by a government crackdown, but after one of the masked veterans is brutally murdered an investigation into the killer is initiated. `),Fu()(),rs$1(8,`div`,7)(9,`div`,8),Hh(10,`i`,9),RC(11,` Queue `),Fu(),rs$1(12,`div`,10),Hh(13,`i`,11),RC(14,` Watch `),Fu()()(),Lh$1(15,Qc,1,0,`ng-template`,null,0,ZC)),a&2){let u=cC(16);Bh$1(`suiPopupContent`,u)}},dependencies:[P,b,A,F,L,It,Ii,Di$1,we,Le],encapsulation:2,changeDetection:1})}}return n})();var zs=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-popup-basic-example`]],standalone:!1,decls:2,vars:0,consts:[[`sui-button`,``,`suiIcon`,``,`sui-popup`,``,`suiPopupBasic`,``,`suiPopupContent`,`The default theme's basic popup removes the pointing arrow.`],[`sui-icon`,``,`suiIconType`,`add`]],template:function(a,s){a&1&&(rs$1(0,`button`,0),Hh(1,`i`,1),Fu())},dependencies:[Ii,we,Le],encapsulation:2,changeDetection:1})}}return n})();var Ns=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-popup-width-example`]],standalone:!1,decls:2,vars:0,consts:[[`sui-icon`,``,`suiCircular`,``,`suiLink`,``,`suiIconType`,`heart`,`sui-popup`,``,`suiPopupWidth`,`wide`,`suiPopupContent`,`Hello. This is a wide pop-up which allows for lots of content with additional space. You can fit a lot of words here and the paragraphs will be pretty wide.`],[`sui-icon`,``,`suiCircular`,``,`suiLink`,``,`suiIconType`,`heart`,`sui-popup`,``,`suiPopupWidth`,`very wide`,`suiPopupContent`,`Hello. This is a very wide pop-up which allows for lots of content with additional space. You can fit a lot of words here and the paragraphs will be pretty wide.`]],template:function(a,s){a&1&&Hh(0,`i`,0)(1,`i`,1)},dependencies:[we,Le],encapsulation:2,changeDetection:1})}}return n})();var js=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-popup-fluid-example`]],standalone:!1,decls:4,vars:1,consts:[[`fluidPopup`,``],[`sui-button`,``,`sui-popup`,``,3,`suiPopupContent`],[`sui-grid`,``,`suiDivided`,`divided`,`suiAlignment`,`center aligned`,`suiWidth`,`four`],[`suiGridColumn`,``]],template:function(a,s){if(a&1&&(rs$1(0,`div`,1),RC(1,` Show fluid popup
`),Fu(),Lh$1(2,e0,9,0,`ng-template`,null,0,ZC)),a&2){let u=cC(3);Bh$1(`suiPopupContent`,u)}},dependencies:[Ii,mi$1,vi,Le],encapsulation:2,changeDetection:1})}}return n})();var Us=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-popup-size-example`]],standalone:!1,decls:5,vars:0,consts:[[`sui-icon`,``,`suiCircular`,``,`suiLink`,``,`suiIconType`,`heart`,`sui-popup`,``,`suiPopupSize`,`mini`,`suiPopupContent`,`Hello. This is a mini popup`],[`sui-icon`,``,`suiCircular`,``,`suiLink`,``,`suiIconType`,`heart`,`sui-popup`,``,`suiPopupSize`,`tiny`,`suiPopupContent`,`Hello. This is a tiny popup`],[`sui-icon`,``,`suiCircular`,``,`suiLink`,``,`suiIconType`,`heart`,`sui-popup`,``,`suiPopupSize`,`small`,`suiPopupContent`,`Hello. This is a small popup`],[`sui-icon`,``,`suiCircular`,``,`suiLink`,``,`suiIconType`,`heart`,`sui-popup`,``,`suiPopupSize`,`large`,`suiPopupContent`,`Hello. This is a large popup`],[`sui-icon`,``,`suiCircular`,``,`suiLink`,``,`suiIconType`,`heart`,`sui-popup`,``,`suiPopupSize`,`huge`,`suiPopupContent`,`Hello. This is a huge popup`]],template:function(a,s){a&1&&Hh(0,`i`,0)(1,`i`,1)(2,`i`,2)(3,`i`,3)(4,`i`,4)},dependencies:[we,Le],encapsulation:2,changeDetection:1})}}return n})();var $s=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-popup-flowing-example`]],standalone:!1,decls:4,vars:1,consts:[[`flowingTemplate`,``],[`sui-button`,``,`sui-popup`,``,`suiPopupFlowing`,``,3,`suiPopupContent`],[`sui-grid`,``,`suiDivided`,`divided`,`suiAlignment`,`center aligned`,`suiWidth`,`three`],[`suiGridColumn`,``],[`sui-header`,``],[`sui-button`,``]],template:function(a,s){if(a&1&&(rs$1(0,`div`,1),RC(1,` Show flowing popup
`),Fu(),Lh$1(2,t0,28,0,`ng-template`,null,0,ZC)),a&2){let u=cC(3);Bh$1(`suiPopupContent`,u)}},dependencies:[Ys$1,Ii,mi$1,vi,Le],encapsulation:2,changeDetection:1})}}return n})();var Ys=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-popup-inverted-example`]],standalone:!1,decls:3,vars:0,consts:[[`sui-icon`,``,`suiCircular`,``,`suiLink`,``,`suiIconType`,`heart`,`sui-popup`,``,`suiPopupInverted`,``,`suiPopupContent`,`Hello. This is an inverted popup`],[`sui-button`,``,`suiIcon`,``,`sui-popup`,``,`suiPopupInverted`,``,`suiPopupContent`,`Hello. This is an inverted popup`],[`sui-icon`,``,`suiIconType`,`add`]],template:function(a,s){a&1&&(Hh(0,`i`,0),rs$1(1,`button`,1),Hh(2,`i`,2),Fu())},dependencies:[Ii,we,Le],encapsulation:2,changeDetection:1})}}return n})();var Gs=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-popup-position-example`]],standalone:!1,decls:2,vars:0,consts:[[`sui-icon`,``,`suiCircular`,``,`suiColour`,`red`,`suiSize`,`big`,`suiIconType`,`heart`,`sui-popup`,``,`suiPopupPlacement`,`bottom left`,`suiPopupContent`,`This is a bottom left popup`],[`sui-icon`,``,`suiCircular`,``,`suiColour`,`teal`,`suiSize`,`big`,`suiIconType`,`heart`,`sui-popup`,``,`suiPopupPlacement`,`top right`,`suiPopupContent`,`This is a top right popup`]],template:function(a,s){a&1&&Hh(0,`i`,0)(1,`i`,1)},dependencies:[we,Le],encapsulation:2,changeDetection:1})}}return n})();function n0(n,l){n&1&&Hh(0,`doc-popup-standard-example`)}function o0(n,l){n&1&&Hh(0,`doc-popup-titled-example`)}function a0(n,l){n&1&&Hh(0,`doc-popup-html-example`)}function s0(n,l){n&1&&Hh(0,`doc-popup-basic-example`)}function r0(n,l){n&1&&Hh(0,`doc-popup-width-example`)}function l0(n,l){n&1&&Hh(0,`doc-popup-fluid-example`)}function d0(n,l){n&1&&Hh(0,`doc-popup-size-example`)}function m0(n,l){n&1&&Hh(0,`doc-popup-flowing-example`)}function p0(n,l){n&1&&Hh(0,`doc-popup-inverted-example`)}function u0(n,l){n&1&&Hh(0,`doc-popup-position-example`)}function c0(n,l){if(n&1&&(rs$1(0,`div`)(1,`h2`,2),RC(2,`Types`),Fu(),rs$1(3,`doc-code-sample`,3)(4,`h3`,4),RC(5,`Popup`),Fu(),rs$1(6,`p`),RC(7,`An element can specify popup content to appear`),Fu(),rs$1(8,`div`,5),RC(9,` Popup relies on `),rs$1(10,`a`,6),RC(11,`Angular CDK`),Fu(),RC(12,`. Ensure that you have the latest version compatible with your Angular version `),Fu(),Lh$1(13,n0,1,0,`ng-template`,7),Fu(),rs$1(14,`doc-code-sample`,3)(15,`h3`,4),RC(16,`Titled`),Fu(),rs$1(17,`p`),RC(18,`An element can specify popup content with a title`),Fu(),Lh$1(19,o0,1,0,`ng-template`,7),Fu(),rs$1(20,`doc-code-sample`,3)(21,`h3`,4),RC(22,`HTML`),Fu(),rs$1(23,`p`),RC(24,`An element can specify template HTML for a popup`),Fu(),Lh$1(25,a0,1,0,`ng-template`,7),Fu(),rs$1(26,`h2`,2),RC(27,`Variations`),Fu(),rs$1(28,`doc-code-sample`,3)(29,`h3`,4),RC(30,`Basic`),Fu(),rs$1(31,`p`),RC(32,`A popup can provide more basic formatting`),Fu(),Lh$1(33,s0,1,0,`ng-template`,7),Fu(),rs$1(34,`doc-code-sample`,3)(35,`h3`,4),RC(36,`Width`),Fu(),rs$1(37,`p`),RC(38,`A popup can be extra wide to allow for longer content`),Fu(),Lh$1(39,r0,1,0,`ng-template`,7),Fu(),rs$1(40,`doc-code-sample`,3)(41,`h3`,4),RC(42,`Fluid`),Fu(),rs$1(43,`p`),RC(44,`A fluid popup will take up the entire width of its offset container`),Fu(),Lh$1(45,l0,1,0,`ng-template`,7),Fu(),rs$1(46,`doc-code-sample`,3)(47,`h3`,4),RC(48,`Size`),Fu(),rs$1(49,`p`),RC(50,`A popup can vary in size`),Fu(),Lh$1(51,d0,1,0,`ng-template`,7),Fu(),rs$1(52,`doc-code-sample`,3)(53,`h3`,4),RC(54,`Flowing`),Fu(),rs$1(55,`p`),RC(56,`A popup can have no maximum width and continue to flow to fit its content`),Fu(),Lh$1(57,m0,1,0,`ng-template`,7),Fu(),rs$1(58,`doc-code-sample`,3)(59,`h3`,4),RC(60,`Inverted`),Fu(),rs$1(61,`p`),RC(62,`A popup can have its colors inverted`),Fu(),Lh$1(63,p0,1,0,`ng-template`,7),Fu(),rs$1(64,`doc-code-sample`,3)(65,`h3`,4),RC(66,`Position`),Fu(),rs$1(67,`p`),RC(68,`A popup can be position around its trigger`),Fu(),Lh$1(69,u0,1,0,`ng-template`,7),Fu()()),n&2){let o=tC();HD(3),Bh$1(`templateCode`,o.snippetStandard),HD(11),Bh$1(`templateCode`,o.snippetTitled),HD(6),Bh$1(`templateCode`,o.snippetHtml),HD(8),Bh$1(`templateCode`,o.snippetBasic),HD(6),Bh$1(`templateCode`,o.snippetWidth),HD(6),Bh$1(`templateCode`,o.snippetFluid),HD(6),Bh$1(`templateCode`,o.snippetSize),HD(6),Bh$1(`templateCode`,o.snippetFlowing),HD(6),Bh$1(`templateCode`,o.snippetInverted),HD(6),Bh$1(`templateCode`,o.snippetPosition)}}function h0(n,l){n&1&&(rs$1(0,`div`)(1,`h2`,2),RC(2,`sui-popup`),Fu(),rs$1(3,`h4`,4),RC(4,`Properties`),Fu(),rs$1(5,`table`,8)(6,`thead`)(7,`tr`)(8,`th`),RC(9,`Property`),Fu(),rs$1(10,`th`),RC(11,`Description`),Fu(),rs$1(12,`th`),RC(13,`Type`),Fu(),rs$1(14,`th`),RC(15,`Default`),Fu()()(),rs$1(16,`tbody`)(17,`tr`)(18,`td`),RC(19,`suiPopupPlacement`),Fu(),rs$1(20,`td`),RC(21,`Set the popup's position. Allowed values could be `),rs$1(22,`span`,9),RC(23,`'top left'`),Fu(),RC(24,` | `),rs$1(25,`span`,9),RC(26,`'top center'`),Fu(),RC(27,` | `),rs$1(28,`span`,9),RC(29,`'top right'`),Fu(),RC(30,` | `),rs$1(31,`span`,9),RC(32,`'bottom left'`),Fu(),RC(33,` | `),rs$1(34,`span`,9),RC(35,`'bottom center'`),Fu(),RC(36,` | `),rs$1(37,`span`,9),RC(38,`'bottom right'`),Fu(),RC(39,` | `),rs$1(40,`span`,9),RC(41,`'right center'`),Fu(),RC(42,` | `),rs$1(43,`span`,9),RC(44,`'left center'`),Fu()(),rs$1(45,`td`)(46,`div`,10),RC(47,` string `),Fu()(),rs$1(48,`td`)(49,`div`,11),RC(50,` top left `),Fu()()(),rs$1(51,`tr`)(52,`td`),RC(53,`suiPopupSize`),Fu(),rs$1(54,`td`),RC(55,`Set the popup size. Allowed values could be `),rs$1(56,`span`,9),RC(57,`'mini'`),Fu(),RC(58,` | `),rs$1(59,`span`,9),RC(60,`'tiny'`),Fu(),RC(61,` | `),rs$1(62,`span`,9),RC(63,`'small'`),Fu(),RC(64,` | `),rs$1(65,`span`,9),RC(66,`'medium'`),Fu(),RC(67,` | `),rs$1(68,`span`,9),RC(69,`'big'`),Fu(),RC(70,` | `),rs$1(71,`span`,9),RC(72,`'huge'`),Fu(),RC(73,` | `),rs$1(74,`span`,9),RC(75,`'massive'`),Fu(),RC(76,` | `),rs$1(77,`span`,9),RC(78,`null`),Fu()(),rs$1(79,`td`)(80,`div`,10),RC(81,` string `),Fu()(),rs$1(82,`td`)(83,`div`,11),RC(84,` null `),Fu()()(),rs$1(85,`tr`)(86,`td`),RC(87,`suiPopupWidth`),Fu(),rs$1(88,`td`),RC(89,` Determines the popup's width. Allowed values could be `),rs$1(90,`span`,9),RC(91,`'wide'`),Fu(),RC(92,` | `),rs$1(93,`span`,9),RC(94,`'very wide'`),Fu(),RC(95,` | `),rs$1(96,`span`,9),RC(97,`null`),Fu()(),rs$1(98,`td`)(99,`div`,10),RC(100,`string`),Fu()(),rs$1(101,`td`)(102,`div`,11),RC(103,`null`),Fu()()(),rs$1(104,`tr`)(105,`td`),RC(106,`suiPopupTrigger`),Fu(),rs$1(107,`td`),RC(108,` Determines the popup's trigger. Allowed values could be `),rs$1(109,`span`,9),RC(110,`'hover'`),Fu(),RC(111,` | `),rs$1(112,`span`,9),RC(113,`'click'`),Fu()(),rs$1(114,`td`)(115,`div`,10),RC(116,`string`),Fu()(),rs$1(117,`td`)(118,`div`,11),RC(119,`hover`),Fu()()(),rs$1(120,`tr`)(121,`td`),RC(122,`suiPopupTitle`),Fu(),rs$1(123,`td`),RC(124,` What should get rendered as the popup's title/header `),Fu(),rs$1(125,`td`)(126,`div`,10),RC(127,`string`),Fu()(),rs$1(128,`td`)(129,`div`,11),RC(130,`null`),Fu()()(),rs$1(131,`tr`)(132,`td`),RC(133,`suiPopupContent`),Fu(),rs$1(134,`td`),RC(135,` What should get rendered as the popup's content. Could be a string or a template reference `),Fu(),rs$1(136,`td`)(137,`div`,10),RC(138,`string`),Fu(),RC(139,` | `),rs$1(140,`div`,10),RC(141,`TemplateRef<any>`),Fu()(),rs$1(142,`td`)(143,`div`,11),RC(144,`null`),Fu()()(),rs$1(145,`tr`)(146,`td`),RC(147,`suiPopupInverted`),Fu(),rs$1(148,`td`),RC(149,` Determines if the popup uses inverted colours `),Fu(),rs$1(150,`td`)(151,`div`,10),RC(152,`boolean`),Fu()(),rs$1(153,`td`)(154,`div`,11),RC(155,`false`),Fu()()(),rs$1(156,`tr`)(157,`td`),RC(158,`suiPopupFluid`),Fu(),rs$1(159,`td`),RC(160,` Determines if the popup uses fluid styling `),Fu(),rs$1(161,`td`)(162,`div`,10),RC(163,`boolean`),Fu()(),rs$1(164,`td`)(165,`div`,11),RC(166,`false`),Fu()()(),rs$1(167,`tr`)(168,`td`),RC(169,`suiPopupFlowing`),Fu(),rs$1(170,`td`),RC(171,` Determines if the popup uses flowing styling `),Fu(),rs$1(172,`td`)(173,`div`,10),RC(174,`boolean`),Fu()(),rs$1(175,`td`)(176,`div`,11),RC(177,`false`),Fu()()(),rs$1(178,`tr`)(179,`td`),RC(180,`suiPopupBasic`),Fu(),rs$1(181,`td`),RC(182,`Determines whether the popup uses basic styling and renders without the arrow`),Fu(),rs$1(183,`td`)(184,`div`,10),RC(185,`boolean`),Fu()(),rs$1(186,`td`)(187,`div`,11),RC(188,`false`),Fu()()()()()())}var Xs=(()=>{class n{constructor(o){this.snippetStandard=Ms,this.snippetTitled=Is,this.snippetHtml=ks,this.snippetBasic=Ps,this.snippetWidth=As,this.snippetFluid=Fs,this.snippetSize=Vs,this.snippetFlowing=Bs,this.snippetInverted=Os,this.snippetPosition=Ls,o.setTitle(`Popup | Ngx Semantic`)}static{this.ɵfac=function(a){return new(a||n)(Ce(tV))}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-popup`]],standalone:!1,decls:3,vars:2,consts:[[`header`,`Popup`,`subHeader`,`A popup displays additional information on top of a page`],[4,`docPageContent`],[`sui-header`,``,`suiDividing`,``],[3,`templateCode`],[`sui-header`,``],[`sui-message`,``,`suiState`,`info`],[`href`,`https://www.npmjs.com/package/@angular/cdk`],[`docDemo`,``],[`sui-table`,``,`suiCelled`,``,`suiDefinition`,``],[`sui-label`,``],[`sui-label`,``,`suiColour`,`teal`],[`sui-label`,``,`suiColour`,`grey`]],template:function(a,s){a&1&&(rs$1(0,`doc-page`,0),Lh$1(1,c0,70,10,`div`,1)(2,h0,189,0,`div`,1),Fu()),a&2&&(HD(),Bh$1(`docPageContent`,`definition`),HD(),Bh$1(`docPageContent`,`api`))},dependencies:[wr$1,vr$1,Ri,Oi,fi,U$1,Ys$1,li,Hs,Rs,Ws,zs,Ns,js,Us,$s,Ys,Gs],encapsulation:2,changeDetection:1})}}return n})();var Js=`<sui-select
    suiPlaceholder="Gender"
    [suiOptions]="genderOptions">
</sui-select>
`;var Ks=`<sui-select
    suiFluid
    name="fluid"
    suiPlaceholder="Gender"
    [suiOptions]="genderOptions">
</sui-select>
`;var Zs=`<sui-select
    suiSearch
    suiPlaceholder="Select State"
    [suiOptions]="states">
</sui-select>
`;var qs=`<sui-select
    suiMultiple
    name="multiple"
    suiPlaceholder="State"
    [suiOptions]="states">
</sui-select>
`;var Qs=`<sui-select
    suiSearch
    suiMultiple
    name="multiple-search"
    suiPlaceholder="State"
    [suiOptions]="states">
</sui-select>
`;var er=`<sui-select
    name="flag"
    suiPlaceholder="Select Country"
    [suiOptions]="countries">
</sui-select>
`;var tr=`<sui-select
    name="images"
    suiPlaceholder="Select User"
    [suiOptions]="persons">
</sui-select>
`;var ir=`<sui-select
    suiPlaceholder="Gender"
    [suiOptions]="genderOptions"
    [(ngModel)]="selectedGender"
    (suiSelectionChanged)="onSelectionChanged($event)">
</sui-select>

<p>
  Selected value: <strong>{{ selectedGender }}</strong><br>
  Last change event: <strong>{{ lastChange }}</strong>
</p>
`;var nr=`<sui-select
    suiFluid
    suiMultiple
    suiLoading
    suiPlaceholder="Dropdown"
    [suiOptions]="options">
</sui-select>
`;var or=`<sui-select
    suiError
    suiPlaceholder="Dropdown"
    [suiOptions]="options">
</sui-select>
`;var ar=`<sui-select
    disabled
    suiPlaceholder="Dropdown"
    [suiOptions]="options">
</sui-select>
`;var sr=`<sui-select
    suiScrolling
    suiPlaceholder="Select State"
    [suiOptions]="states">
</sui-select>
`;var rr=`<sui-select
    suiCompact
    suiPlaceholder="Gender"
    [suiOptions]="genderOptions">
</sui-select>
`;var lr=`genderOptions: ISelectOption[] = [ { text: 'Male', value: 0 }, { text: 'Female', value: 1 } ];
`;var dr=`states: ISelectOption[] = [
  { text: 'Alabama', value: 'AL' }, { text: 'Arizona', value: 'AZ' },
  { text: 'California', value: 'CA' }, { text: 'District Of Columbia', value: 'DC' },
  { text: 'Idaho', value: 'ID' }, { text: 'Indiana', value: 'IN' },
  { text: 'Kansas', value: 'KS' }, { text: 'Louisiana', value: 'LA' },
  { text: 'Maryland', value: 'MD' }, { text: 'Utah', value: 'UT' },
];
`;var mr=`states: ISelectOption[] = [
  { text: 'Alabama', value: 'AL' }, { text: 'Arizona', value: 'AZ' },
  { text: 'California', value: 'CA' }, { text: 'District Of Columbia', value: 'DC' },
  { text: 'Idaho', value: 'ID' }, { text: 'Indiana', value: 'IN' },
  { text: 'Kansas', value: 'KS' }, { text: 'Louisiana', value: 'LA' },
  { text: 'Maryland', value: 'MD' }, { text: 'Utah', value: 'UT' },
];
`;var pr=`countries: ISelectOption[] = [
  { text: 'Albania', value: 'al', flag: 'al' },
  { text: 'Angola', value: 'ao', flag: 'ao' },
  { text: 'Azerbaijan', value: 'az', flag: 'az' },
  { text: 'Botswana', value: 'bw', flag: 'bw' },
  { text: 'Nigeria', value: 'ng', flag: 'ng' },
];
`;var ur=`persons: ISelectOption[] = [
  { text: 'Elliot', value: null, image: { avatar: true, src: '/assets/images/elliot.jpg'} },
  { text: 'Helen', value: null, image: { avatar: true, src: '/assets/images/helen.jpg'} },
  { text: 'Jenny', value: null, image: { avatar: true, src: '/assets/images/jenny.jpg'} },
  { text: 'Joe', value: null, image: { avatar: true, src: '/assets/images/joe.jpg'} },
  { text: 'Justen', value: null, image: { avatar: true, src: '/assets/images/justen.jpg'} },
  { text: 'Laura', value: null, image: { avatar: true, src: '/assets/images/laura.jpg'} },
  { text: 'Matt', value: null, image: { avatar: true, src: '/assets/images/matt.jpg'} },
  { text: 'Stevie', value: null, image: { avatar: true, src: '/assets/images/stevie.jpg'} },
];
`;var cr=`selectedGender: number | null = 1;
lastChange: number | null = null;

genderOptions: ISelectOption[] = [ { text: 'Male', value: 0 }, { text: 'Female', value: 1 } ];

onSelectionChanged(value: number): void {
  this.lastChange = value;
}
`;var hr=`options: ISelectOption[] = [
  { text: 'Option 1', value: 'one' },
  { text: 'Option 2', value: 'two' },
  { text: 'Option 3', value: 'three' },
];
`;var fr=`states: ISelectOption[] = [
  { text: 'Alabama', value: 'AL' }, { text: 'Arizona', value: 'AZ' },
  { text: 'California', value: 'CA' }, { text: 'District Of Columbia', value: 'DC' },
  { text: 'Idaho', value: 'ID' }, { text: 'Indiana', value: 'IN' },
  { text: 'Kansas', value: 'KS' }, { text: 'Louisiana', value: 'LA' },
  { text: 'Maryland', value: 'MD' }, { text: 'Utah', value: 'UT' },
];
`;var gr=`genderOptions: ISelectOption[] = [ { text: 'Male', value: 0 }, { text: 'Female', value: 1 } ];
`;var ke=class{constructor(){this.selectedGender=1,this.lastChange=null,this.genderOptions=[{text:`Male`,value:0},{text:`Female`,value:1}],this.countries=[{text:`Albania`,value:`al`,flag:`al`},{text:`Angola`,value:`ao`,flag:`ao`},{text:`Azerbaijan`,value:`az`,flag:`az`},{text:`Botswana`,value:`bw`,flag:`bw`},{text:`Nigeria`,value:`ng`,flag:`ng`}],this.states=[{text:`Alabama`,value:`AL`},{text:`Arizona`,value:`AZ`},{text:`California`,value:`CA`},{text:`District Of Columbia`,value:`DC`},{text:`Idaho`,value:`ID`},{text:`Indiana`,value:`IN`},{text:`Kansas`,value:`KS`},{text:`Louisiana`,value:`LA`},{text:`Maryland`,value:`MD`},{text:`Utah`,value:`UT`}],this.persons=[{text:`Elliot`,value:null,image:{avatar:!0,src:`/assets/images/elliot.jpg`}},{text:`Helen`,value:null,image:{avatar:!0,src:`/assets/images/helen.jpg`}},{text:`Jenny`,value:null,image:{avatar:!0,src:`/assets/images/jenny.jpg`}},{text:`Joe`,value:null,image:{avatar:!0,src:`/assets/images/joe.jpg`}},{text:`Justen`,value:null,image:{avatar:!0,src:`/assets/images/justen.jpg`}},{text:`Laura`,value:null,image:{avatar:!0,src:`/assets/images/laura.jpg`}},{text:`Matt`,value:null,image:{avatar:!0,src:`/assets/images/matt.jpg`}},{text:`Stevie`,value:null,image:{avatar:!0,src:`/assets/images/stevie.jpg`}}],this.options=[{text:`Option 1`,value:`one`},{text:`Option 2`,value:`two`},{text:`Option 3`,value:`three`}]}onSelectionChanged(l){this.lastChange=l}};var Sr=(()=>{class n extends ke{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-select-standard-example`]],standalone:!1,features:[uo$1],decls:1,vars:1,consts:[[`suiPlaceholder`,`Gender`,3,`suiOptions`]],template:function(a,s){a&1&&Hh(0,`sui-select`,0),a&2&&Bh$1(`suiOptions`,s.genderOptions)},dependencies:[Oe],encapsulation:2,changeDetection:1})}}return n})();var vr=(()=>{class n extends ke{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-select-fluid-example`]],standalone:!1,features:[uo$1],decls:1,vars:1,consts:[[`suiFluid`,``,`name`,`fluid`,`suiPlaceholder`,`Gender`,3,`suiOptions`]],template:function(a,s){a&1&&Hh(0,`sui-select`,0),a&2&&Bh$1(`suiOptions`,s.genderOptions)},dependencies:[Oe],encapsulation:2,changeDetection:1})}}return n})();var xr=(()=>{class n extends ke{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-select-multiple-example`]],standalone:!1,features:[uo$1],decls:1,vars:1,consts:[[`suiMultiple`,``,`name`,`multiple`,`suiPlaceholder`,`State`,3,`suiOptions`]],template:function(a,s){a&1&&Hh(0,`sui-select`,0),a&2&&Bh$1(`suiOptions`,s.states)},dependencies:[Oe],encapsulation:2,changeDetection:1})}}return n})();var br=(()=>{class n extends ke{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-select-multiple-search-example`]],standalone:!1,features:[uo$1],decls:1,vars:1,consts:[[`suiSearch`,``,`suiMultiple`,``,`name`,`multiple-search`,`suiPlaceholder`,`State`,3,`suiOptions`]],template:function(a,s){a&1&&Hh(0,`sui-select`,0),a&2&&Bh$1(`suiOptions`,s.states)},dependencies:[Oe],encapsulation:2,changeDetection:1})}}return n})();var yr=(()=>{class n extends ke{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-select-flag-example`]],standalone:!1,features:[uo$1],decls:1,vars:1,consts:[[`name`,`flag`,`suiPlaceholder`,`Select Country`,3,`suiOptions`]],template:function(a,s){a&1&&Hh(0,`sui-select`,0),a&2&&Bh$1(`suiOptions`,s.countries)},dependencies:[Oe],encapsulation:2,changeDetection:1})}}return n})();var Er=(()=>{class n extends ke{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-select-images-example`]],standalone:!1,features:[uo$1],decls:1,vars:1,consts:[[`name`,`images`,`suiPlaceholder`,`Select User`,3,`suiOptions`]],template:function(a,s){a&1&&Hh(0,`sui-select`,0),a&2&&Bh$1(`suiOptions`,s.persons)},dependencies:[Oe],encapsulation:2,changeDetection:1})}}return n})();var Cr=(()=>{class n extends ke{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-select-loading-example`]],standalone:!1,features:[uo$1],decls:1,vars:1,consts:[[`suiFluid`,``,`suiMultiple`,``,`suiLoading`,``,`suiPlaceholder`,`Dropdown`,3,`suiOptions`]],template:function(a,s){a&1&&Hh(0,`sui-select`,0),a&2&&Bh$1(`suiOptions`,s.options)},dependencies:[Oe],encapsulation:2,changeDetection:1})}}return n})();var _r=(()=>{class n extends ke{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-select-error-example`]],standalone:!1,features:[uo$1],decls:1,vars:1,consts:[[`suiError`,``,`suiPlaceholder`,`Dropdown`,3,`suiOptions`]],template:function(a,s){a&1&&Hh(0,`sui-select`,0),a&2&&Bh$1(`suiOptions`,s.options)},dependencies:[Oe],encapsulation:2,changeDetection:1})}}return n})();var Dr=(()=>{class n extends ke{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-select-disabled-example`]],standalone:!1,features:[uo$1],decls:1,vars:1,consts:[[`disabled`,``,`suiPlaceholder`,`Dropdown`,3,`suiOptions`]],template:function(a,s){a&1&&Hh(0,`sui-select`,0),a&2&&Bh$1(`suiOptions`,s.options)},dependencies:[Oe],encapsulation:2,changeDetection:1})}}return n})();var wr=(()=>{class n extends ke{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-select-search-example`]],standalone:!1,features:[uo$1],decls:1,vars:1,consts:[[`suiSearch`,``,`suiPlaceholder`,`Select State`,3,`suiOptions`]],template:function(a,s){a&1&&Hh(0,`sui-select`,0),a&2&&Bh$1(`suiOptions`,s.states)},dependencies:[Oe],encapsulation:2,changeDetection:1})}}return n})();var Tr=(()=>{class n extends ke{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-select-scrolling-example`]],standalone:!1,features:[uo$1],decls:1,vars:1,consts:[[`suiScrolling`,``,`suiPlaceholder`,`Select State`,3,`suiOptions`]],template:function(a,s){a&1&&Hh(0,`sui-select`,0),a&2&&Bh$1(`suiOptions`,s.states)},dependencies:[Oe],encapsulation:2,changeDetection:1})}}return n})();var Mr=(()=>{class n extends ke{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-select-compact-example`]],standalone:!1,features:[uo$1],decls:1,vars:1,consts:[[`suiCompact`,``,`suiPlaceholder`,`Gender`,3,`suiOptions`]],template:function(a,s){a&1&&Hh(0,`sui-select`,0),a&2&&Bh$1(`suiOptions`,s.genderOptions)},dependencies:[Oe],encapsulation:2,changeDetection:1})}}return n})();var Ir=(()=>{class n extends ke{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-select-two-way-example`]],standalone:!1,features:[uo$1],decls:9,vars:4,consts:[[`suiPlaceholder`,`Gender`,3,`ngModelChange`,`suiSelectionChanged`,`suiOptions`,`ngModel`]],template:function(a,s){a&1&&(rs$1(0,`sui-select`,0),NE(),hg$1(`ngModelChange`,function(p){return FC(s.selectedGender,p)||(s.selectedGender=p),p}),Wh(`suiSelectionChanged`,function(p){return s.onSelectionChanged(p)}),Fu(),rs$1(1,`p`),RC(2,` Selected value: `),rs$1(3,`strong`),RC(4),Fu(),Hh(5,`br`),RC(6,` Last change event: `),rs$1(7,`strong`),RC(8),Fu()()),a&2&&(Bh$1(`suiOptions`,s.genderOptions),pg$1(`ngModel`,s.selectedGender),xE(),HD(4),lg$1(s.selectedGender),HD(4),lg$1(s.lastChange))},dependencies:[ui,Mn,Oe],encapsulation:2,changeDetection:1})}}return n})();function R0(n,l){n&1&&Hh(0,`doc-select-standard-example`)}function W0(n,l){n&1&&Hh(0,`doc-select-fluid-example`)}function z0(n,l){n&1&&Hh(0,`doc-select-search-example`)}function N0(n,l){n&1&&Hh(0,`doc-select-multiple-example`)}function j0(n,l){n&1&&Hh(0,`doc-select-multiple-search-example`)}function U0(n,l){n&1&&Hh(0,`doc-select-flag-example`)}function $0(n,l){n&1&&Hh(0,`doc-select-images-example`)}function Y0(n,l){n&1&&Hh(0,`doc-select-two-way-example`)}function G0(n,l){n&1&&Hh(0,`doc-select-loading-example`)}function X0(n,l){n&1&&Hh(0,`doc-select-error-example`)}function J0(n,l){n&1&&Hh(0,`doc-select-disabled-example`)}function K0(n,l){n&1&&Hh(0,`doc-select-scrolling-example`)}function Z0(n,l){n&1&&Hh(0,`doc-select-compact-example`)}function q0(n,l){if(n&1&&(rs$1(0,`div`)(1,`h2`,2),RC(2,`Types`),Fu(),rs$1(3,`doc-code-sample`,3)(4,`h3`,4),RC(5,`Selection`),Fu(),rs$1(6,`p`),RC(7,`A standard select can be used to pick between choices in a form.`),Fu(),Lh$1(8,R0,1,0,`ng-template`,5),Fu(),rs$1(9,`doc-code-sample`,3),Lh$1(10,W0,1,0,`ng-template`,5),Fu(),rs$1(11,`doc-code-sample`,3)(12,`h3`,4),RC(13,`Search Selection`),Fu(),rs$1(14,`p`),RC(15,`A selection dropdown can allow a user to search through a large list of choices.`),Fu(),Lh$1(16,z0,1,0,`ng-template`,5),Fu(),rs$1(17,`doc-code-sample`,3)(18,`h3`,4),RC(19,`Multiple Selection`),Fu(),rs$1(20,`p`),RC(21,`A selection dropdown can allow multiple selections.`),Fu(),rs$1(22,`div`,6),Hh(23,`i`,7),rs$1(24,`div`,8)(25,`p`),RC(26,`Selected values are emitted as an array.`),Fu()()(),Lh$1(27,N0,1,0,`ng-template`,5),Fu(),rs$1(28,`doc-code-sample`,3)(29,`h3`,4),RC(30,`Multiple Search Selection`),Fu(),rs$1(31,`p`),RC(32,`A selection dropdown can allow multiple search selections.`),Fu(),Lh$1(33,j0,1,0,`ng-template`,5),Fu(),rs$1(34,`doc-code-sample`,3)(35,`h3`,4),RC(36,`Flag Selection`),Fu(),rs$1(37,`p`),RC(38,`A selection can include flag icons.`),Fu(),rs$1(39,`div`,6),Hh(40,`i`,7),rs$1(41,`div`,8)(42,`p`),RC(43,`Set `),rs$1(44,`span`,9),RC(45,`flag`),Fu(),RC(46,` on an option to the two-letter country code of the flag to show.`),Fu()()(),Lh$1(47,U0,1,0,`ng-template`,5),Fu(),rs$1(48,`doc-code-sample`,3)(49,`h3`,4),RC(50,`Image Selection`),Fu(),rs$1(51,`p`),RC(52,`A selection can include images.`),Fu(),Lh$1(53,$0,1,0,`ng-template`,5),Fu(),rs$1(54,`h2`,2),RC(55,`Forms`),Fu(),rs$1(56,`doc-code-sample`,3)(57,`h3`,4),RC(58,`Form Binding`),Fu(),rs$1(59,`p`),RC(60,`A select is a form control. Use it with `),rs$1(61,`span`,9),RC(62,`ngModel`),Fu(),RC(63,`, or with `),rs$1(64,`span`,9),RC(65,`formControl`),Fu(),RC(66,` / `),rs$1(67,`span`,9),RC(68,`formControlName`),Fu(),RC(69,` in reactive forms. The `),rs$1(70,`span`,9),RC(71,`suiSelectionChanged`),Fu(),RC(72,` event fires when the user changes the selection. It does not fire when a value is written from the form model.`),Fu(),rs$1(73,`div`,6),Hh(74,`i`,7),rs$1(75,`div`,8)(76,`p`),RC(77,`Form binding with `),rs$1(78,`span`,9),RC(79,`ngModel`),Fu(),RC(80,` and reactive forms requires `),rs$1(81,`span`,9),RC(82,`FormsModule`),Fu(),RC(83,` or `),rs$1(84,`span`,9),RC(85,`ReactiveFormsModule`),Fu(),RC(86,`. Programmatic value writes are supported for single selection.`),Fu()()(),Lh$1(87,Y0,1,0,`ng-template`,5),Fu(),rs$1(88,`h2`,2),RC(89,`States`),Fu(),rs$1(90,`doc-code-sample`,3)(91,`h3`,4),RC(92,`Loading`),Fu(),rs$1(93,`p`),RC(94,`A dropdown can show that it is currently loading data.`),Fu(),Lh$1(95,G0,1,0,`ng-template`,5),Fu(),rs$1(96,`doc-code-sample`,3)(97,`h3`,4),RC(98,`Error`),Fu(),rs$1(99,`p`),RC(100,`An errored dropdown can alert a user to a problem.`),Fu(),Lh$1(101,X0,1,0,`ng-template`,5),Fu(),rs$1(102,`doc-code-sample`,3)(103,`h3`,4),RC(104,`Disabled`),Fu(),rs$1(105,`p`),RC(106,`A disabled dropdown menu or item does not allow user interaction.`),Fu(),Lh$1(107,J0,1,0,`ng-template`,5),Fu(),rs$1(108,`h2`,2),RC(109,`Variations`),Fu(),rs$1(110,`doc-code-sample`,3)(111,`h3`,4),RC(112,`Scrolling`),Fu(),rs$1(113,`p`),RC(114,`A selection dropdown can have its menu scroll.`),Fu(),Lh$1(115,K0,1,0,`ng-template`,5),Fu(),rs$1(116,`doc-code-sample`,3)(117,`h3`,4),RC(118,`Compact`),Fu(),rs$1(119,`p`),RC(120,`A compact selection dropdown has no minimum width.`),Fu(),Lh$1(121,Z0,1,0,`ng-template`,5),Fu()()),n&2){let o=tC();HD(3),Bh$1(`templateCode`,o.snippetStandard)(`componentCode`,o.snippetStandardTs),HD(6),Bh$1(`templateCode`,o.snippetFluid)(`componentCode`,o.snippetStandardTs),HD(2),Bh$1(`templateCode`,o.snippetSearch)(`componentCode`,o.snippetSearchTs),HD(6),Bh$1(`templateCode`,o.snippetMultiple)(`componentCode`,o.snippetMultipleTs),HD(11),Bh$1(`templateCode`,o.snippetMultipleSearch)(`componentCode`,o.snippetMultipleTs),HD(6),Bh$1(`templateCode`,o.snippetFlag)(`componentCode`,o.snippetFlagsTs),HD(14),Bh$1(`templateCode`,o.snippetImages)(`componentCode`,o.snippetImagesTs),HD(8),Bh$1(`templateCode`,o.snippetTwoWay)(`componentCode`,o.snippetTwoWayTs),HD(34),Bh$1(`templateCode`,o.snippetLoading)(`componentCode`,o.snippetStatesTs),HD(6),Bh$1(`templateCode`,o.snippetError)(`componentCode`,o.snippetStatesTs),HD(6),Bh$1(`templateCode`,o.snippetDisabled)(`componentCode`,o.snippetStatesTs),HD(8),Bh$1(`templateCode`,o.snippetScrolling)(`componentCode`,o.snippetScrollingTs),HD(6),Bh$1(`templateCode`,o.snippetCompact)(`componentCode`,o.snippetCompactTs)}}function Q0(n,l){n&1&&(rs$1(0,`div`)(1,`div`,6),Hh(2,`i`,7),rs$1(3,`div`,8)(4,`p`),RC(5,` Import `),rs$1(6,`span`,9),RC(7,`SuiSelectModule`),Fu(),RC(8,` from `),rs$1(9,`span`,9),RC(10,`ngx-semantic/modules/select`),Fu(),RC(11,`. The select builds its own menu from `),rs$1(12,`span`,9),RC(13,`suiOptions`),Fu(),RC(14,`, so you do not need to write menu markup. Looking for a menu of actions? See `),rs$1(15,`a`,10),RC(16,`Dropdown`),Fu(),RC(17,`. `),Fu()()(),rs$1(18,`h2`,2),RC(19,`sui-select`),Fu(),rs$1(20,`p`),RC(21,`Selector: `),rs$1(22,`span`,9),RC(23,`sui-select`),Fu(),RC(24,`. Implements `),rs$1(25,`span`,9),RC(26,`ControlValueAccessor`),Fu(),RC(27,` so it can be used with template-driven and reactive forms.`),Fu(),rs$1(28,`h4`,4),RC(29,`Properties`),Fu(),rs$1(30,`table`,11)(31,`thead`)(32,`tr`)(33,`th`),RC(34,`Property`),Fu(),rs$1(35,`th`),RC(36,`Description`),Fu(),rs$1(37,`th`),RC(38,`Type`),Fu(),rs$1(39,`th`),RC(40,`Default`),Fu()()(),rs$1(41,`tbody`)(42,`tr`)(43,`td`),RC(44,`suiOptions`),Fu(),rs$1(45,`td`),RC(46,`The options to choose from. See `),rs$1(47,`span`,9),RC(48,`ISelectOption`),Fu(),RC(49,` below.`),Fu(),rs$1(50,`td`)(51,`div`,12),RC(52,` ISelectOption[] `),Fu()(),rs$1(53,`td`)(54,`div`,13),RC(55,` [] `),Fu()()(),rs$1(56,`tr`)(57,`td`),RC(58,`suiPlaceholder`),Fu(),rs$1(59,`td`),RC(60,`The select’s placeholder text.`),Fu(),rs$1(61,`td`)(62,`div`,12),RC(63,` string `),Fu()(),rs$1(64,`td`)(65,`div`,13),RC(66,` null `),Fu()()(),rs$1(67,`tr`)(68,`td`),RC(69,`suiSearch`),Fu(),rs$1(70,`td`),RC(71,`Determines if the select supports searching through its options.`),Fu(),rs$1(72,`td`)(73,`div`,12),RC(74,` boolean `),Fu()(),rs$1(75,`td`)(76,`div`,13),RC(77,` false `),Fu()()(),rs$1(78,`tr`)(79,`td`),RC(80,`suiMultiple`),Fu(),rs$1(81,`td`),RC(82,`Determines if the select allows for multiple selection. The selection is then an array of option values.`),Fu(),rs$1(83,`td`)(84,`div`,12),RC(85,` boolean `),Fu()(),rs$1(86,`td`)(87,`div`,13),RC(88,` false `),Fu()()(),rs$1(89,`tr`)(90,`td`),RC(91,`suiFluid`),Fu(),rs$1(92,`td`),RC(93,`Determines if the select is rendered as fluid, taking the full width of its parent.`),Fu(),rs$1(94,`td`)(95,`div`,12),RC(96,` boolean `),Fu()(),rs$1(97,`td`)(98,`div`,13),RC(99,` false `),Fu()()(),rs$1(100,`tr`)(101,`td`),RC(102,`suiInline`),Fu(),rs$1(103,`td`),RC(104,`Determines if the select is rendered inline.`),Fu(),rs$1(105,`td`)(106,`div`,12),RC(107,` boolean `),Fu()(),rs$1(108,`td`)(109,`div`,13),RC(110,` false `),Fu()()(),rs$1(111,`tr`)(112,`td`),RC(113,`suiLoading`),Fu(),rs$1(114,`td`),RC(115,`Determines if the select is rendered as loading.`),Fu(),rs$1(116,`td`)(117,`div`,12),RC(118,` boolean `),Fu()(),rs$1(119,`td`)(120,`div`,13),RC(121,` false `),Fu()()(),rs$1(122,`tr`)(123,`td`),RC(124,`suiError`),Fu(),rs$1(125,`td`),RC(126,`Determines if the select is rendered to depict an error.`),Fu(),rs$1(127,`td`)(128,`div`,12),RC(129,` boolean `),Fu()(),rs$1(130,`td`)(131,`div`,13),RC(132,` false `),Fu()()(),rs$1(133,`tr`)(134,`td`),RC(135,`disabled`),Fu(),rs$1(136,`td`),RC(137,`Determines if the select is disabled.`),Fu(),rs$1(138,`td`)(139,`div`,12),RC(140,` boolean `),Fu()(),rs$1(141,`td`)(142,`div`,13),RC(143,` false `),Fu()()(),rs$1(144,`tr`)(145,`td`),RC(146,`suiScrolling`),Fu(),rs$1(147,`td`),RC(148,`Determines if the select’s menu is rendered as scrollable.`),Fu(),rs$1(149,`td`)(150,`div`,12),RC(151,` boolean `),Fu()(),rs$1(152,`td`)(153,`div`,13),RC(154,` false `),Fu()()(),rs$1(155,`tr`)(156,`td`),RC(157,`suiCompact`),Fu(),rs$1(158,`td`),RC(159,`Determines if the select is rendered as compact, with no minimum width.`),Fu(),rs$1(160,`td`)(161,`div`,12),RC(162,` boolean `),Fu()(),rs$1(163,`td`)(164,`div`,13),RC(165,` false `),Fu()()(),rs$1(166,`tr`)(167,`td`),RC(168,`name`),Fu(),rs$1(169,`td`),RC(170,`The component’s name.`),Fu(),rs$1(171,`td`)(172,`div`,12),RC(173,` string `),Fu()(),rs$1(174,`td`)(175,`div`,13),RC(176,` null `),Fu()()()()(),rs$1(177,`h4`,4),RC(178,`Events`),Fu(),rs$1(179,`table`,11)(180,`thead`)(181,`tr`)(182,`th`),RC(183,`Event`),Fu(),rs$1(184,`th`),RC(185,`Description`),Fu(),rs$1(186,`th`),RC(187,`Type`),Fu()()(),rs$1(188,`tbody`)(189,`tr`)(190,`td`),RC(191,`suiSelectionChanged`),Fu(),rs$1(192,`td`),RC(193,`Fired when the user changes the selection. Emits the selected option value, or an array of values when `),rs$1(194,`span`,9),RC(195,`suiMultiple`),Fu(),RC(196,` is set.`),Fu(),rs$1(197,`td`)(198,`div`,12),RC(199,` any | any[] `),Fu()()()()(),rs$1(200,`h2`,2),RC(201,`ISelectOption`),Fu(),rs$1(202,`p`),RC(203,`The shape of each entry in `),rs$1(204,`span`,9),RC(205,`suiOptions`),Fu(),RC(206,`. Import it from `),rs$1(207,`span`,9),RC(208,`ngx-semantic/modules/select`),Fu(),RC(209,`.`),Fu(),rs$1(210,`h4`,4),RC(211,`Properties`),Fu(),rs$1(212,`table`,11)(213,`thead`)(214,`tr`)(215,`th`),RC(216,`Property`),Fu(),rs$1(217,`th`),RC(218,`Description`),Fu(),rs$1(219,`th`),RC(220,`Type`),Fu(),rs$1(221,`th`),RC(222,`Default`),Fu()()(),rs$1(223,`tbody`)(224,`tr`)(225,`td`),RC(226,`text`),Fu(),rs$1(227,`td`),RC(228,`The text displayed for the option. This is also what the search filters on.`),Fu(),rs$1(229,`td`)(230,`div`,12),RC(231,` string `),Fu()(),rs$1(232,`td`)(233,`div`,13),RC(234,` - `),Fu()()(),rs$1(235,`tr`)(236,`td`),RC(237,`value`),Fu(),rs$1(238,`td`),RC(239,`The value emitted when the option is selected.`),Fu(),rs$1(240,`td`)(241,`div`,12),RC(242,` any `),Fu()(),rs$1(243,`td`)(244,`div`,13),RC(245,` - `),Fu()()(),rs$1(246,`tr`)(247,`td`),RC(248,`image`),Fu(),rs$1(249,`td`),RC(250,`Shows an image next to the option text. See `),rs$1(251,`span`,9),RC(252,`ISelectOptionImage`),Fu(),RC(253,`.`),Fu(),rs$1(254,`td`)(255,`div`,12),RC(256,` ISelectOptionImage `),Fu()(),rs$1(257,`td`)(258,`div`,13),RC(259,` undefined `),Fu()()(),rs$1(260,`tr`)(261,`td`),RC(262,`flag`),Fu(),rs$1(263,`td`),RC(264,`The country code of a flag to show next to the option text, for example `),rs$1(265,`span`,9),RC(266,`ng`),Fu(),RC(267,`.`),Fu(),rs$1(268,`td`)(269,`div`,12),RC(270,` string `),Fu()(),rs$1(271,`td`)(272,`div`,13),RC(273,` undefined `),Fu()()()()(),rs$1(274,`h2`,2),RC(275,`ISelectOptionImage`),Fu(),rs$1(276,`p`),RC(277,`The shape of `),rs$1(278,`span`,9),RC(279,`ISelectOption.image`),Fu(),RC(280,`.`),Fu(),rs$1(281,`h4`,4),RC(282,`Properties`),Fu(),rs$1(283,`table`,11)(284,`thead`)(285,`tr`)(286,`th`),RC(287,`Property`),Fu(),rs$1(288,`th`),RC(289,`Description`),Fu(),rs$1(290,`th`),RC(291,`Type`),Fu(),rs$1(292,`th`),RC(293,`Default`),Fu()()(),rs$1(294,`tbody`)(295,`tr`)(296,`td`),RC(297,`src`),Fu(),rs$1(298,`td`),RC(299,`The image source.`),Fu(),rs$1(300,`td`)(301,`div`,12),RC(302,` string `),Fu()(),rs$1(303,`td`)(304,`div`,13),RC(305,` - `),Fu()()(),rs$1(306,`tr`)(307,`td`),RC(308,`avatar`),Fu(),rs$1(309,`td`),RC(310,`When true, renders the image as a small avatar.`),Fu(),rs$1(311,`td`)(312,`div`,12),RC(313,` boolean `),Fu()(),rs$1(314,`td`)(315,`div`,13),RC(316,` - `),Fu()()()()(),rs$1(317,`h2`,2),RC(318,`suiSelectMenu`),Fu(),rs$1(319,`p`),RC(320,`Selector: `),rs$1(321,`span`,9),RC(322,`[suiSelectMenu]`),Fu(),RC(323,`. The options menu rendered inside `),rs$1(324,`span`,9),RC(325,`sui-select`),Fu(),RC(326,`. You do not normally use this directly.`),Fu(),rs$1(327,`h4`,4),RC(328,`Properties`),Fu(),rs$1(329,`table`,11)(330,`thead`)(331,`tr`)(332,`th`),RC(333,`Property`),Fu(),rs$1(334,`th`),RC(335,`Description`),Fu(),rs$1(336,`th`),RC(337,`Type`),Fu(),rs$1(338,`th`),RC(339,`Default`),Fu()()(),rs$1(340,`tbody`)(341,`tr`)(342,`td`),RC(343,`suiDirection`),Fu(),rs$1(344,`td`),RC(345,`Sets the direction the menu opens. Allowed values are `),rs$1(346,`span`,9),RC(347,`left`),Fu(),RC(348,` | `),rs$1(349,`span`,9),RC(350,`right`),Fu(),RC(351,` | `),rs$1(352,`span`,9),RC(353,`null`),Fu()(),rs$1(354,`td`)(355,`div`,12),RC(356,` string `),Fu()(),rs$1(357,`td`)(358,`div`,13),RC(359,` null `),Fu()()(),rs$1(360,`tr`)(361,`td`),RC(362,`suiScrolling`),Fu(),rs$1(363,`td`),RC(364,`Determines if the menu is scrollable or not.`),Fu(),rs$1(365,`td`)(366,`div`,12),RC(367,` boolean `),Fu()(),rs$1(368,`td`)(369,`div`,13),RC(370,` false `),Fu()()(),rs$1(371,`tr`)(372,`td`),RC(373,`suiIsOpen`),Fu(),rs$1(374,`td`),RC(375,`Sets whether the menu is open. This is managed by the select.`),Fu(),rs$1(376,`td`)(377,`div`,12),RC(378,` boolean `),Fu()(),rs$1(379,`td`)(380,`div`,13),RC(381,` false `),Fu()()()()(),rs$1(382,`h2`,2),RC(383,`suiSelectMenuItem`),Fu(),rs$1(384,`p`),RC(385,`Selector: `),rs$1(386,`span`,9),RC(387,`[suiSelectMenuItem]`),Fu(),RC(388,`. An option inside the menu rendered by `),rs$1(389,`span`,9),RC(390,`sui-select`),Fu(),RC(391,`. You do not normally use this directly.`),Fu(),rs$1(392,`h4`,4),RC(393,`Properties`),Fu(),rs$1(394,`table`,11)(395,`thead`)(396,`tr`)(397,`th`),RC(398,`Property`),Fu(),rs$1(399,`th`),RC(400,`Description`),Fu(),rs$1(401,`th`),RC(402,`Type`),Fu(),rs$1(403,`th`),RC(404,`Default`),Fu()()(),rs$1(405,`tbody`)(406,`tr`)(407,`td`),RC(408,`suiValue`),Fu(),rs$1(409,`td`),RC(410,`The value to be emitted if this menu item is selected.`),Fu(),rs$1(411,`td`)(412,`div`,12),RC(413,` any `),Fu()(),rs$1(414,`td`)(415,`div`,13),RC(416,` null `),Fu()()(),rs$1(417,`tr`)(418,`td`),RC(419,`suiSelected`),Fu(),rs$1(420,`td`),RC(421,`Determines if the menu item is shown as selected.`),Fu(),rs$1(422,`td`)(423,`div`,12),RC(424,` boolean `),Fu()(),rs$1(425,`td`)(426,`div`,13),RC(427,` false `),Fu()()(),rs$1(428,`tr`)(429,`td`),RC(430,`suiMultiple`),Fu(),rs$1(431,`td`),RC(432,`Determines if this menu allows for selecting multiple items.`),Fu(),rs$1(433,`td`)(434,`div`,12),RC(435,` boolean `),Fu()(),rs$1(436,`td`)(437,`div`,13),RC(438,` false `),Fu()()()()()())}var kr=(()=>{class n{constructor(o){this.snippetStandard=Js,this.snippetFluid=Ks,this.snippetSearch=Zs,this.snippetMultiple=qs,this.snippetMultipleSearch=Qs,this.snippetFlag=er,this.snippetImages=tr,this.snippetTwoWay=ir,this.snippetLoading=nr,this.snippetError=or,this.snippetDisabled=ar,this.snippetScrolling=sr,this.snippetCompact=rr,this.snippetStandardTs=lr,this.snippetSearchTs=dr,this.snippetMultipleTs=mr,this.snippetFlagsTs=pr,this.snippetImagesTs=ur,this.snippetTwoWayTs=cr,this.snippetStatesTs=hr,this.snippetScrollingTs=fr,this.snippetCompactTs=gr,o.setTitle(`Select | Ngx Semantic`)}static{this.ɵfac=function(a){return new(a||n)(Ce(tV))}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-select`]],standalone:!1,decls:3,vars:2,consts:[[`header`,`Select`,`subHeader`,`A select is a dropdown used to pick one or more values from a list of options`],[4,`docPageContent`],[`sui-header`,``,`suiDividing`,``],[3,`templateCode`,`componentCode`],[`sui-header`,``],[`docDemo`,``],[`sui-message`,``,`suiIcon`,``],[`sui-icon`,``,`suiIconType`,`info circle`],[`suiMessageContent`,``],[`sui-label`,``],[`routerLink`,`/modules/dropdown`],[`sui-table`,``,`suiCelled`,``,`suiDefinition`,``],[`sui-label`,``,`suiColour`,`teal`],[`sui-label`,``,`suiColour`,`grey`]],template:function(a,s){a&1&&(rs$1(0,`doc-page`,0),Lh$1(1,q0,122,26,`div`,1)(2,Q0,439,0,`div`,1),Fu()),a&2&&(HD(),Bh$1(`docPageContent`,`definition`),HD(),Bh$1(`docPageContent`,`api`))},dependencies:[Yt,wr$1,vr$1,Ri,Oi,fi,U$1,Ys$1,we,li,ai,Sr,vr,xr,br,yr,Er,Cr,_r,Dr,wr,Tr,Mr,Ir],encapsulation:2,changeDetection:1})}}return n})();var Pr=`<button type="button" sui-button (click)="isStandardModalVisible = true">Show Modal</button>

<sui-modal
    suiHeaderText="Select a Photo"
    [(visible)]="isStandardModalVisible">
    <div suiModalContent suiImage>
      <div sui-image suiSize="medium">
        <img src="assets/images/laura.jpg" alt="Profile photo">
      </div>
      <div suiModalDescription>
        <div sui-header>We've auto-chosen a profile image for you.</div>
        <p>We've grabbed the following image from the <a href="https://www.gravatar.com"
        target="_blank">gravatar</a> image
      associated with your registered e-mail address.</p>
      <p>Is it okay to use this photo?</p>
    </div>
  </div>
  <div suiModalActions>
    <button type="button" sui-button suiEmphasis="secondary" suiColour="black" (click)="isStandardModalVisible = false">
      Nope
    </button>
    <button type="button" sui-button suiEmphasis="positive" suiIcon suiLabeled="right labeled" (click)="isStandardModalVisible = false">
      Yep, that's me
      <i sui-icon suiIconType="checkmark"></i>
    </button>
  </div>
</sui-modal>
`;var Ar=`isStandardModalVisible = false;
`;var Fr=`<button type="button" sui-button (click)="isBasicModalVisible = true">Show Modal</button>

<sui-modal
  suiBasic
  suiHeaderIcon="archive"
  suiHeaderText="Archive Old Messages"
  [(visible)]="isBasicModalVisible">
  <div suiModalContent>
    <p>Your inbox is getting full, would you like us to enable automatic archiving of old messages?</p>
  </div>
  <div suiModalActions>
    <button type="button" sui-button suiBasic suiInverted suiColour="red" (click)="isBasicModalVisible = false">
      <i sui-icon suiIconType="remove"></i>
      No
    </button>
    <button type="button" sui-button suiInverted suiColour="green" (click)="isBasicModalVisible = false">
      <i sui-icon suiIconType="checkmark"></i>
      Yes
    </button>
  </div>
</sui-modal>
`;var Vr=`isBasicModalVisible = false;
`;var Br=`<button type="button" sui-button (click)="isFullScreenModalVisible = true">Show Modal</button>

<sui-modal
  suiFullScreen
  suiHeaderText="Update Your Settings"
  [(visible)]="isFullScreenModalVisible">
  <div suiModalContent>
    <div sui-form>
      <h4 sui-header suiDividing>Give us your feedback</h4>
      <div suiFormField>
        <label>Feedback</label>
        <textarea></textarea>
      </div>
      <div suiFormField>
        <sui-checkbox [checked]="true">It's okay to contact me.</sui-checkbox>
      </div>
    </div>
  </div>
  <div suiModalActions>
    <button type="button" sui-button (click)="isFullScreenModalVisible = false">
      Cancel
    </button>
    <button type="button" sui-button suiEmphasis="positive" (click)="isFullScreenModalVisible = false">
      Send
    </button>
  </div>
</sui-modal>
`;var Or=`isFullScreenModalVisible = false;
`;var Lr=`<button type="button" sui-button (click)="isSizeModalVisible = true">Show Modal</button>

<sui-modal
  suiSize="mini"
  suiHeaderText="Delete Your Account"
  [(visible)]="isSizeModalVisible">
  <div suiModalContent>
    <p>Are you sure you want to delete your account</p>
  </div>
  <div suiModalActions>
    <button type="button" sui-button suiColour="red" (click)="isSizeModalVisible = false">
      No
    </button>
    <button type="button" sui-button suiIcon suiLabeled="right labeled" suiEmphasis="positive" (click)="isSizeModalVisible = false">
      Yes
      <i sui-icon suiIconType="checkmark"></i>
    </button>
  </div>
</sui-modal>
`;var Hr=`isSizeModalVisible = false;
`;var Rr=`<button type="button" sui-button (click)="isScrollingModalVisible = true">Show Modal</button>

<sui-modal
  suiHeaderText="Profile Picture"
  suiScroll="full"
  [(visible)]="isScrollingModalVisible">
  <div suiModalContent suiScrollable suiImage>
    <div sui-image suiSize="medium">
      <img src="/assets/images/wireframes/image.png"/>
    </div>
    <div suiModalDescription>
      <div sui-header>Modal Header</div>
      <p>This is an example of expanded content that will cause the modal's dimmer to scroll</p>

      <img sui-image src="/assets/images/wireframes/paragraph.png"/>
      @for (d of dummyList; track d) {
        <div sui-divider></div>
        <img sui-image src="/assets/images/wireframes/paragraph.png"/>
      }
    </div>
  </div>
  <div suiModalActions>
    <button type="button" class="black deny" sui-button suiEmphasis="secondary" (click)="isScrollingModalVisible = false">
      Close
    </button>
  </div>
</sui-modal>
`;var Wr=`isScrollingModalVisible = false;

readonly dummyList = Array.from({ length: 10 }, (_, index) => index);
`;var zr=`<button type="button" sui-button (click)="isClosableModalVisible = true">Show Modal</button>

<sui-modal
  suiClosable="false"
  suiHeaderText="Delete Your Account"
  [(visible)]="isClosableModalVisible">
  <div suiModalContent>
    <p>Are you sure you want to delete your account</p>
  </div>
  <div suiModalActions>
    <button type="button" sui-button suiColour="red" (click)="isClosableModalVisible = false">
      No
    </button>
    <button type="button" sui-button suiIcon suiLabeled="right labeled" suiEmphasis="positive" (click)="isClosableModalVisible = false">
      Yes
      <i sui-icon suiIconType="checkmark"></i>
    </button>
  </div>
</sui-modal>
`;var Nr=`isClosableModalVisible = false;
`;var jr=`<button type="button" sui-button (click)="isMaskClosableModalVisible = true">Show Modal</button>

<sui-modal
  suiMaskClosable="false"
  suiHeaderText="Delete Your Account"
  [(visible)]="isMaskClosableModalVisible">
  <div suiModalContent>
    <p>Are you sure you want to delete your account</p>
  </div>
  <div suiModalActions>
    <button type="button" sui-button suiColour="red" (click)="isMaskClosableModalVisible = false">
      No
    </button>
    <button type="button" sui-button suiIcon suiLabeled="right labeled" suiEmphasis="positive" (click)="isMaskClosableModalVisible = false">
      Yes
      <i sui-icon suiIconType="checkmark"></i>
    </button>
  </div>
</sui-modal>
`;var Ur=`isMaskClosableModalVisible = false;
`;var $r=(()=>{class n{static ɵfac=function(a){return new(a||n)};static ɵcmp=wI({type:n,selectors:[[`ng-component`]],exportAs:[`cdkVisuallyHidden`],decls:0,vars:0,template:function(a,s){},styles:[`.cdk-visually-hidden {
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  width: 1px;
  white-space: nowrap;
  outline: 0;
  -webkit-appearance: none;
  -moz-appearance: none;
  left: 0;
}
[dir=rtl] .cdk-visually-hidden {
  left: auto;
  right: 0;
}
`],encapsulation:2})}return n})();var hh=(()=>{class n{_platform=g(K);isDisabled(o){return o.hasAttribute(`disabled`)}isVisible(o){return gh(o)&&getComputedStyle(o).visibility===`visible`}isTabbable(o){if(!this._platform.isBrowser)return!1;let a=fh(_h(o));if(a&&(Yr(a)===-1||!this.isVisible(a)))return!1;let s=o.nodeName.toLowerCase(),u=Yr(o);return o.hasAttribute(`contenteditable`)?u!==-1:s===`iframe`||s===`object`||this._platform.WEBKIT&&this._platform.IOS&&!Eh(o)?!1:s===`audio`?o.hasAttribute(`controls`)?u!==-1:!1:s===`video`?u===-1?!1:u!==null?!0:this._platform.FIREFOX||o.hasAttribute(`controls`):o.tabIndex>=0}isFocusable(o,a){return Ch(o)&&!this.isDisabled(o)&&(a?.ignoreInert||!o.closest?.(`[inert]`))&&(a?.ignoreVisibility||this.isVisible(o))}static ɵfac=function(a){return new(a||n)};static ɵprov=qe({token:n,factory:n.ɵfac})}return n})();function fh(n){try{return n.frameElement}catch(l){return null}}function gh(n){return!!(n.offsetWidth||n.offsetHeight||typeof n.getClientRects==`function`&&n.getClientRects().length)}function Sh(n){let l=n.nodeName.toLowerCase();return l===`input`||l===`select`||l===`button`||l===`textarea`}function vh(n){return bh(n)&&n.type==`hidden`}function xh(n){return yh(n)&&n.hasAttribute(`href`)}function bh(n){return n.nodeName.toLowerCase()==`input`}function yh(n){return n.nodeName.toLowerCase()==`a`}function Gr(n){if(!n.hasAttribute(`tabindex`)||n.tabIndex===void 0)return!1;let l=n.getAttribute(`tabindex`);return!!(l&&!isNaN(parseInt(l,10)))}function Yr(n){if(!Gr(n))return null;let l=parseInt(n.getAttribute(`tabindex`)||``,10);return isNaN(l)?-1:l}function Eh(n){let l=n.nodeName.toLowerCase(),o=l===`input`&&n.type;return o===`text`||o===`password`||l===`select`||l===`textarea`}function Ch(n){return vh(n)?!1:Sh(n)||xh(n)||n.hasAttribute(`contenteditable`)||Gr(n)}function _h(n){return n.ownerDocument&&n.ownerDocument.defaultView||window}var bi=class{_element;_checker;_ngZone;_document;_injector;_startAnchor=null;_endAnchor=null;_hasAttached=!1;startAnchorListener=()=>{!this.focusLastTabbableElement()&&this._checker.isFocusable(this._element)&&this._element.focus()};endAnchorListener=()=>{!this.focusFirstTabbableElement()&&this._checker.isFocusable(this._element)&&this._element.focus()};get enabled(){return this._enabled}set enabled(l){this._enabled=l,this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(l,this._startAnchor),this._toggleAnchorTabIndex(l,this._endAnchor))}_enabled=!0;constructor(l,o,a,s,u=!1,p){this._element=l,this._checker=o,this._ngZone=a,this._document=s,this._injector=p,u||this.attachAnchors()}destroy(){let l=this._startAnchor,o=this._endAnchor;l&&(l.removeEventListener(`focus`,this.startAnchorListener),l.remove()),o&&(o.removeEventListener(`focus`,this.endAnchorListener),o.remove()),this._startAnchor=this._endAnchor=null,this._hasAttached=!1}attachAnchors(){return this._hasAttached?!0:(this._ngZone.runOutsideAngular(()=>{this._startAnchor||(this._startAnchor=this._createAnchor(),this._startAnchor.addEventListener(`focus`,this.startAnchorListener)),this._endAnchor||(this._endAnchor=this._createAnchor(),this._endAnchor.addEventListener(`focus`,this.endAnchorListener))}),this._element.parentNode&&(this._element.parentNode.insertBefore(this._startAnchor,this._element),this._element.parentNode.insertBefore(this._endAnchor,this._element.nextSibling),this._hasAttached=!0),this._hasAttached)}focusInitialElementWhenReady(l){return new Promise(o=>{this._executeOnStable(()=>o(this.focusInitialElement(l)))})}focusFirstTabbableElementWhenReady(l){return new Promise(o=>{this._executeOnStable(()=>o(this.focusFirstTabbableElement(l)))})}focusLastTabbableElementWhenReady(l){return new Promise(o=>{this._executeOnStable(()=>o(this.focusLastTabbableElement(l)))})}_getRegionBoundary(l){let o=this._element.querySelectorAll(`[cdk-focus-region-${l}], [cdkFocusRegion${l}], [cdk-focus-${l}]`);return l==`start`?o.length?o[0]:this._getFirstTabbableElement(this._element):o.length?o[o.length-1]:this._getLastTabbableElement(this._element)}focusInitialElement(l){let o=this._element.querySelector(`[cdk-focus-initial], [cdkFocusInitial]`);if(o){if(!this._checker.isFocusable(o)){let a=this._getFirstTabbableElement(o);return a?.focus(l),!!a}return o.focus(l),!0}return this.focusFirstTabbableElement(l)}focusFirstTabbableElement(l){let o=this._getRegionBoundary(`start`);return o&&o.focus(l),!!o}focusLastTabbableElement(l){let o=this._getRegionBoundary(`end`);return o&&o.focus(l),!!o}hasAttached(){return this._hasAttached}_getFirstTabbableElement(l){if(this._checker.isFocusable(l)&&this._checker.isTabbable(l))return l;let o=l.children;for(let a=0;a<o.length;a++){let s=o[a].nodeType===this._document.ELEMENT_NODE?this._getFirstTabbableElement(o[a]):null;if(s)return s}return null}_getLastTabbableElement(l){if(this._checker.isFocusable(l)&&this._checker.isTabbable(l))return l;let o=l.children;for(let a=o.length-1;a>=0;a--){let s=o[a].nodeType===this._document.ELEMENT_NODE?this._getLastTabbableElement(o[a]):null;if(s)return s}return null}_createAnchor(){let l=this._document.createElement(`div`);return this._toggleAnchorTabIndex(this._enabled,l),l.classList.add(`cdk-visually-hidden`),l.classList.add(`cdk-focus-trap-anchor`),l.setAttribute(`aria-hidden`,`true`),l}_toggleAnchorTabIndex(l,o){l?o.setAttribute(`tabindex`,`0`):o.removeAttribute(`tabindex`)}toggleAnchors(l){this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(l,this._startAnchor),this._toggleAnchorTabIndex(l,this._endAnchor))}_executeOnStable(l){ID(l,{injector:this._injector})}};var yi=(()=>{class n{_checker=g(hh);_ngZone=g(U);_document=g(Y);_injector=g(se);constructor(){g(et).load($r)}create(o,a=!1){return new bi(o,this._checker,this._ngZone,this._document,a,this._injector)}static ɵfac=function(a){return new(a||n)};static ɵprov=qe({token:n,factory:n.ɵfac})}return n})();var Et=(()=>{class n{get classes(){return`actions`}static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵdir=Ve({type:n,selectors:[[``,`suiModalActions`,``]],hostVars:2,hostBindings:function(a,s){a&2&&wC(s.classes)},exportAs:[`suiModalActions`]})}}return n})();var Ct=(()=>{class n extends Un$1{constructor(){super(...arguments),this.suiImage=!1,this.suiScrollable=!1}get classes(){return[J.getPropClass(this.suiScrollable,`scrolling`),J.getPropClass(this.suiImage,`image`),`content`].join(` `)}static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵdir=Ve({type:n,selectors:[[``,`suiModalContent`,``]],inputs:{suiImage:`suiImage`,suiScrollable:`suiScrollable`},exportAs:[`suiModalContent`],features:[uo$1]})}}return KT([ve$1()],n.prototype,`suiImage`,void 0),KT([ve$1()],n.prototype,`suiScrollable`,void 0),n})();var Ei=(()=>{class n{get classes(){return`description`}static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵdir=Ve({type:n,selectors:[[``,`suiModalDescription`,``]],hostVars:2,hostBindings:function(a,s){a&2&&wC(s.classes)},exportAs:[`suiModalDescription`]})}}return n})();var Dh=(()=>{class n{constructor(){this.document=g(Y),this.entries=[],this.bodyClasses=[`dimmable`,`blurring`,`dimmed`],this.ownedClasses=/* @__PURE__ */ new Set,this.nextId=0}allocateId(){return`sui-modal-`+ ++this.nextId}open(o,a,s,u){let p=this.entries.at(-1);p&&(p.trap.enabled=!1);let g={dialog:o,trap:a,opener:this.document.activeElement,blurring:s};this.entries.push(g),this.syncBodyClasses(u),queueMicrotask(()=>{this.entries.at(-1)===g&&!o.contains(this.document.activeElement)&&this.focus(g)})}isTop(o){return this.entries.at(-1)?.dialog===o}setBlurring(o,a,s){let u=this.entries.find(p=>p.dialog===o);u&&u.blurring!==a&&(u.blurring=a,this.syncBodyClasses(s))}close(o,a){let s=this.entries.findIndex(g=>g.dialog===o);if(s<0)return;let u=s===this.entries.length-1,[p]=this.entries.splice(s,1);p.trap.destroy();for(let g of this.entries)o.contains(g.opener)&&(g.opener=p.opener);if(this.syncBodyClasses(a),u){let g=this.entries.at(-1);g&&(g.trap.enabled=!0),p.opener?.isConnected&&(!g||g.dialog.contains(p.opener))?p.opener.focus():g&&this.focus(g)}}focus(o){o.trap.focusInitialElement()||o.dialog.focus()}syncBodyClasses(o){let a=this.document.body;if(this.entries.some(s=>s.blurring))for(let s of this.bodyClasses)a.classList.contains(s)||(o.addClass(a,s),this.ownedClasses.add(s));else{for(let s of this.ownedClasses)o.removeClass(a,s);this.ownedClasses.clear()}}static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵprov=x({token:n,factory:n.ɵfac,providedIn:`root`})}}return n})();var rt=(()=>{class n{constructor(){this.document=g(Y),this.renderer=g(yn),this.viewRef=g(ur$1),this.trapFactory=g(yi),this.stack=g(Dh),this.suiHeaderText=null,this.suiHeaderIcon=null,this.suiSize=null,this.suiScroll=`none`,this.suiBasic=!1,this.suiClosable=!0,this.suiCentered=!0,this.suiBlurring=!1,this.suiFullScreen=!1,this.suiMaskClosable=!0,this.visibleChange=new tt,this.headerId=this.stack.allocateId(),this.initialized=!1,this.dialog=null,this.contentView=null,this.keyListener=null,this._visible=!1,this._modalDomRef=null,this.clickListener=null}get visible(){return this._visible}set visible(o){o!==this._visible&&(this._visible=o,this.syncVisibility(),this.visibleChange.emit(o))}get classes(){return[`ui`,this.suiSize,J.getPropClass(this.suiBasic,`basic`),J.getPropClass(this.suiFullScreen,`fullscreen`),this.scrollClass,`modal`,`transition`,`visible`,`active`].join(` `)}get scrollClass(){return this.suiScroll===`full`?`long`:this.suiScroll===`medium`?`longer`:``}ngOnInit(){this.initialized=!0,this.syncVisibility()}ngOnChanges(){this.dialog&&this.stack.setBlurring(this.dialog,this.suiBlurring,this.renderer)}ngOnDestroy(){this.close(),this.clickListener?.(),this._modalDomRef&&this.renderer.removeChild(this.document.body,this._modalDomRef),this.contentView&&!this.contentView.destroyed&&this.contentView.destroy()}showModal(){this.visible=!0}hideModal(){this.visible=!1}syncVisibility(){if(!this.initialized)return;if(!this.visible){this.close();return}let o=this._modalDomRef??this.generateDomElement(),a=this.dialog;this.renderer.setAttribute(o,`style`,`display: flex !important;`),this.renderer.addClass(o,`visible`),this.renderer.addClass(o,`active`),this.stack.open(a,this.trapFactory.create(a),this.suiBlurring,this.renderer),this.keyListener=this.renderer.listen(`document`,`keydown`,s=>{s.key===`Escape`&&!s.defaultPrevented&&this.suiClosable&&this.stack.isTop(a)&&(s.preventDefault(),this.hideModal())})}close(){this.keyListener?.(),this.keyListener=null,this._modalDomRef&&this.dialog&&(this.renderer.removeAttribute(this._modalDomRef,`style`),this.renderer.removeClass(this._modalDomRef,`visible`),this.renderer.removeClass(this._modalDomRef,`active`),this.stack.close(this.dialog,this.renderer))}generateDomElement(){let o=this.renderer.createElement(`div`),a=`ui dimmer modals page`+(this.suiCentered?``:` top aligned`)+` transition`;this.renderer.setAttribute(o,`class`,a);let s=this.viewRef.createEmbeddedView(this.contentTemplate);this.contentView=s,s.detectChanges();for(let u of s.rootNodes)this.renderer.appendChild(o,u);return this.dialog=o.firstElementChild,this._modalDomRef=o,this.clickListener=this.renderer.listen(o,`click`,u=>{u.target===o&&this.suiMaskClosable&&this.stack.isTop(this.dialog)&&this.hideModal()}),this.renderer.appendChild(this.document.body,o),o}static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=(function(){let o=[`contentTemplate`],a=[`*`];function s(ae,Pe){if(ae&1){let Z=eC();rs$1(0,`i`,4),Wh(`click`,function(){Ld$1(Z);let W=tC(3);return kd$1(W.visible=!1)}),Fu()}}function u(ae,Pe){if(ae&1&&$I(0,s,1,0,`i`,3),ae&2){let Z=tC(2);GI(Z.suiBasic?-1:0)}}function p(ae,Pe){if(ae&1&&Hh(0,`i`,6),ae&2){let Z=tC(3);Bh$1(`suiIconType`,Z.suiHeaderIcon)}}function g(ae,Pe){if(ae&1&&(rs$1(0,`div`,5),$I(1,p,1,1,`i`,6),RC(2),Fu()),ae&2){let Z=tC(2);po$1(`ui`,!!Z.suiHeaderIcon)(`icon`,!!Z.suiHeaderIcon)(`header`,!0),Bh$1(`id`,Z.headerId),HD(),GI(Z.suiHeaderIcon?1:-1),HD(),Hu(` `,Z.suiHeaderText,` `)}}function L(ae,Pe){if(ae&1&&(rs$1(0,`div`,1),$I(1,u,1,1),$I(2,g,3,9,`div`,2),oC(3),Fu()),ae&2){let Z=tC();Bh$1(`ngClass`,Z.classes),Vh$1(`aria-labelledby`,Z.suiHeaderText||Z.suiHeaderIcon?Z.headerId:null),HD(),GI(Z.suiClosable?1:-1),HD(),GI(Z.suiHeaderText||Z.suiHeaderIcon?2:-1)}}return wI({type:n,selectors:[[`sui-modal`]],viewQuery:function(Pe,Z){if(Pe&1&&Qh(o,7),Pe&2){let mt;sC(mt=aC())&&(Z.contentTemplate=mt.first)}},inputs:{suiHeaderText:`suiHeaderText`,suiHeaderIcon:`suiHeaderIcon`,suiSize:`suiSize`,suiScroll:`suiScroll`,suiBasic:`suiBasic`,suiClosable:`suiClosable`,suiCentered:`suiCentered`,suiBlurring:`suiBlurring`,suiFullScreen:`suiFullScreen`,suiMaskClosable:`suiMaskClosable`,visible:`visible`},outputs:{visibleChange:`visibleChange`},features:[Zc],ngContentSelectors:a,decls:2,vars:0,consts:[[`contentTemplate`,``],[`role`,`dialog`,`aria-modal`,`true`,`tabindex`,`-1`,2,`display`,`block !important`,3,`ngClass`],[3,`id`,`ui`,`icon`,`header`],[`sui-icon`,``,`suiIconType`,`close`],[`sui-icon`,``,`suiIconType`,`close`,3,`click`],[3,`id`],[`sui-icon`,``,3,`suiIconType`]],template:function(Pe,Z){Pe&1&&(rC(),Lh$1(0,L,4,4,`ng-template`,null,0,ZC))},dependencies:[rl$1,Ow,we],encapsulation:2})})()}}return KT([ve$1()],n.prototype,`suiBasic`,void 0),KT([ve$1()],n.prototype,`suiClosable`,void 0),KT([ve$1()],n.prototype,`suiCentered`,void 0),KT([ve$1()],n.prototype,`suiBlurring`,void 0),KT([ve$1()],n.prototype,`suiFullScreen`,void 0),KT([ve$1()],n.prototype,`suiMaskClosable`,void 0),n})();var Xr=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵmod=Cn({type:n})}static{this.ɵinj=bt({imports:[rl$1,rt]})}}return n})();function Th(n,l){n&1&&Hh(0,`div`,10)(1,`img`,7)}var lt=class{constructor(){this.isStandardModalVisible=!1,this.isBasicModalVisible=!1,this.isFullScreenModalVisible=!1,this.isSizeModalVisible=!1,this.isScrollingModalVisible=!1,this.isClosableModalVisible=!1,this.isMaskClosableModalVisible=!1,this.dummyList=Array(10).fill(0).map((l,o)=>o)}};var Kr=(()=>{class n extends lt{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-modal-standard-example`]],standalone:!1,features:[uo$1],decls:22,vars:1,consts:[[`type`,`button`,`sui-button`,``,3,`click`],[`suiHeaderText`,`Select a Photo`,3,`visibleChange`,`visible`],[`suiModalContent`,``,`suiImage`,``],[`sui-image`,``,`suiSize`,`medium`],[`src`,`assets/images/laura.jpg`,`alt`,`Profile photo`],[`suiModalDescription`,``],[`sui-header`,``],[`href`,`https://www.gravatar.com`,`target`,`_blank`],[`suiModalActions`,``],[`type`,`button`,`sui-button`,``,`suiEmphasis`,`secondary`,`suiColour`,`black`,3,`click`],[`type`,`button`,`sui-button`,``,`suiEmphasis`,`positive`,`suiIcon`,``,`suiLabeled`,`right labeled`,3,`click`],[`sui-icon`,``,`suiIconType`,`checkmark`]],template:function(a,s){a&1&&(rs$1(0,`button`,0),Wh(`click`,function(){return s.isStandardModalVisible=!0}),RC(1,`Show Modal`),Fu(),rs$1(2,`sui-modal`,1),hg$1(`visibleChange`,function(p){return FC(s.isStandardModalVisible,p)||(s.isStandardModalVisible=p),p}),rs$1(3,`div`,2)(4,`div`,3),Hh(5,`img`,4),Fu(),rs$1(6,`div`,5)(7,`div`,6),RC(8,`We've auto-chosen a profile image for you.`),Fu(),rs$1(9,`p`),RC(10,`We've grabbed the following image from the `),rs$1(11,`a`,7),RC(12,`gravatar`),Fu(),RC(13,` image associated with your registered e-mail address.`),Fu(),rs$1(14,`p`),RC(15,`Is it okay to use this photo?`),Fu()()(),rs$1(16,`div`,8)(17,`button`,9),Wh(`click`,function(){return s.isStandardModalVisible=!1}),RC(18,` Nope `),Fu(),rs$1(19,`button`,10),Wh(`click`,function(){return s.isStandardModalVisible=!1}),RC(20,` Yep, that's me `),Hh(21,`i`,11),Fu()()()),a&2&&(HD(2),pg$1(`visible`,s.isStandardModalVisible))},dependencies:[Ys$1,Ii,we,z,rt,Et,Ct,Ei],encapsulation:2,changeDetection:1})}}return n})();var Zr=(()=>{class n extends lt{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-modal-basic-example`]],standalone:!1,features:[uo$1],decls:13,vars:1,consts:[[`type`,`button`,`sui-button`,``,3,`click`],[`suiBasic`,``,`suiHeaderIcon`,`archive`,`suiHeaderText`,`Archive Old Messages`,3,`visibleChange`,`visible`],[`suiModalContent`,``],[`suiModalActions`,``],[`type`,`button`,`sui-button`,``,`suiBasic`,``,`suiInverted`,``,`suiColour`,`red`,3,`click`],[`sui-icon`,``,`suiIconType`,`remove`],[`type`,`button`,`sui-button`,``,`suiInverted`,``,`suiColour`,`green`,3,`click`],[`sui-icon`,``,`suiIconType`,`checkmark`]],template:function(a,s){a&1&&(rs$1(0,`button`,0),Wh(`click`,function(){return s.isBasicModalVisible=!0}),RC(1,`Show Modal`),Fu(),rs$1(2,`sui-modal`,1),hg$1(`visibleChange`,function(p){return FC(s.isBasicModalVisible,p)||(s.isBasicModalVisible=p),p}),rs$1(3,`div`,2)(4,`p`),RC(5,`Your inbox is getting full, would you like us to enable automatic archiving of old messages?`),Fu()(),rs$1(6,`div`,3)(7,`button`,4),Wh(`click`,function(){return s.isBasicModalVisible=!1}),Hh(8,`i`,5),RC(9,` No `),Fu(),rs$1(10,`button`,6),Wh(`click`,function(){return s.isBasicModalVisible=!1}),Hh(11,`i`,7),RC(12,` Yes `),Fu()()()),a&2&&(HD(2),pg$1(`visible`,s.isBasicModalVisible))},dependencies:[Ii,we,rt,Et,Ct],encapsulation:2,changeDetection:1})}}return n})();var qr=(()=>{class n extends lt{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-modal-full-screen-example`]],standalone:!1,features:[uo$1],decls:19,vars:2,consts:[[`type`,`button`,`sui-button`,``,3,`click`],[`suiFullScreen`,``,`suiHeaderText`,`Update Your Settings`,3,`visibleChange`,`visible`],[`suiModalContent`,``],[`sui-form`,``],[`sui-header`,``,`suiDividing`,``],[`suiFormField`,``],[3,`checked`],[`suiModalActions`,``],[`type`,`button`,`sui-button`,``,`suiEmphasis`,`positive`,3,`click`]],template:function(a,s){a&1&&(rs$1(0,`button`,0),Wh(`click`,function(){return s.isFullScreenModalVisible=!0}),RC(1,`Show Modal`),Fu(),rs$1(2,`sui-modal`,1),hg$1(`visibleChange`,function(p){return FC(s.isFullScreenModalVisible,p)||(s.isFullScreenModalVisible=p),p}),rs$1(3,`div`,2)(4,`div`,3)(5,`h4`,4),RC(6,`Give us your feedback`),Fu(),rs$1(7,`div`,5)(8,`label`),RC(9,`Feedback`),Fu(),Hh(10,`textarea`),Fu(),rs$1(11,`div`,5)(12,`sui-checkbox`,6),RC(13,`It's okay to contact me.`),Fu()()()(),rs$1(14,`div`,7)(15,`button`,0),Wh(`click`,function(){return s.isFullScreenModalVisible=!1}),RC(16,` Cancel `),Fu(),rs$1(17,`button`,8),Wh(`click`,function(){return s.isFullScreenModalVisible=!1}),RC(18,` Send `),Fu()()()),a&2&&(HD(2),pg$1(`visible`,s.isFullScreenModalVisible),HD(10),Bh$1(`checked`,!0))},dependencies:[Ni,wi$1,Ys$1,Ii,rt,Et,Ct,Z$1],encapsulation:2,changeDetection:1})}}return n})();var Qr=(()=>{class n extends lt{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-modal-size-example`]],standalone:!1,features:[uo$1],decls:12,vars:1,consts:[[`type`,`button`,`sui-button`,``,3,`click`],[`suiSize`,`mini`,`suiHeaderText`,`Delete Your Account`,3,`visibleChange`,`visible`],[`suiModalContent`,``],[`suiModalActions`,``],[`type`,`button`,`sui-button`,``,`suiColour`,`red`,3,`click`],[`type`,`button`,`sui-button`,``,`suiIcon`,``,`suiLabeled`,`right labeled`,`suiEmphasis`,`positive`,3,`click`],[`sui-icon`,``,`suiIconType`,`checkmark`]],template:function(a,s){a&1&&(rs$1(0,`button`,0),Wh(`click`,function(){return s.isSizeModalVisible=!0}),RC(1,`Show Modal`),Fu(),rs$1(2,`sui-modal`,1),hg$1(`visibleChange`,function(p){return FC(s.isSizeModalVisible,p)||(s.isSizeModalVisible=p),p}),rs$1(3,`div`,2)(4,`p`),RC(5,`Are you sure you want to delete your account`),Fu()(),rs$1(6,`div`,3)(7,`button`,4),Wh(`click`,function(){return s.isSizeModalVisible=!1}),RC(8,` No `),Fu(),rs$1(9,`button`,5),Wh(`click`,function(){return s.isSizeModalVisible=!1}),RC(10,` Yes `),Hh(11,`i`,6),Fu()()()),a&2&&(HD(2),pg$1(`visible`,s.isSizeModalVisible))},dependencies:[Ii,we,rt,Et,Ct],encapsulation:2,changeDetection:1})}}return n})();var el=(()=>{class n extends lt{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-modal-scrolling-example`]],standalone:!1,features:[uo$1],decls:17,vars:1,consts:[[`type`,`button`,`sui-button`,``,3,`click`],[`suiHeaderText`,`Profile Picture`,`suiScroll`,`full`,3,`visibleChange`,`visible`],[`suiModalContent`,``,`suiScrollable`,``,`suiImage`,``],[`sui-image`,``,`suiSize`,`medium`],[`src`,`/assets/images/wireframes/image.png`],[`suiModalDescription`,``],[`sui-header`,``],[`sui-image`,``,`src`,`/assets/images/wireframes/paragraph.png`],[`suiModalActions`,``],[`type`,`button`,`sui-button`,``,`suiEmphasis`,`secondary`,1,`black`,`deny`,3,`click`],[`sui-divider`,``]],template:function(a,s){a&1&&(rs$1(0,`button`,0),Wh(`click`,function(){return s.isScrollingModalVisible=!0}),RC(1,`Show Modal`),Fu(),rs$1(2,`sui-modal`,1),hg$1(`visibleChange`,function(p){return FC(s.isScrollingModalVisible,p)||(s.isScrollingModalVisible=p),p}),rs$1(3,`div`,2)(4,`div`,3),Hh(5,`img`,4),Fu(),rs$1(6,`div`,5)(7,`div`,6),RC(8,`Modal Header`),Fu(),rs$1(9,`p`),RC(10,`This is an example of expanded content that will cause the modal's dimmer to scroll`),Fu(),Hh(11,`img`,7),qI(12,Th,2,0,null,null,WI),Fu()(),rs$1(14,`div`,8)(15,`button`,9),Wh(`click`,function(){return s.isScrollingModalVisible=!1}),RC(16,` Close `),Fu()()()),a&2&&(HD(2),pg$1(`visible`,s.isScrollingModalVisible),HD(10),ZI(s.dummyList))},dependencies:[Ys$1,Ii,_i$1,z,rt,Et,Ct,Ei],encapsulation:2,changeDetection:1})}}return n})();var tl=(()=>{class n extends lt{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-modal-closable-example`]],standalone:!1,features:[uo$1],decls:12,vars:1,consts:[[`type`,`button`,`sui-button`,``,3,`click`],[`suiClosable`,`false`,`suiHeaderText`,`Delete Your Account`,3,`visibleChange`,`visible`],[`suiModalContent`,``],[`suiModalActions`,``],[`type`,`button`,`sui-button`,``,`suiColour`,`red`,3,`click`],[`type`,`button`,`sui-button`,``,`suiIcon`,``,`suiLabeled`,`right labeled`,`suiEmphasis`,`positive`,3,`click`],[`sui-icon`,``,`suiIconType`,`checkmark`]],template:function(a,s){a&1&&(rs$1(0,`button`,0),Wh(`click`,function(){return s.isClosableModalVisible=!0}),RC(1,`Show Modal`),Fu(),rs$1(2,`sui-modal`,1),hg$1(`visibleChange`,function(p){return FC(s.isClosableModalVisible,p)||(s.isClosableModalVisible=p),p}),rs$1(3,`div`,2)(4,`p`),RC(5,`Are you sure you want to delete your account`),Fu()(),rs$1(6,`div`,3)(7,`button`,4),Wh(`click`,function(){return s.isClosableModalVisible=!1}),RC(8,` No `),Fu(),rs$1(9,`button`,5),Wh(`click`,function(){return s.isClosableModalVisible=!1}),RC(10,` Yes `),Hh(11,`i`,6),Fu()()()),a&2&&(HD(2),pg$1(`visible`,s.isClosableModalVisible))},dependencies:[Ii,we,rt,Et,Ct],encapsulation:2,changeDetection:1})}}return n})();var il=(()=>{class n extends lt{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-modal-mask-closable-example`]],standalone:!1,features:[uo$1],decls:12,vars:1,consts:[[`type`,`button`,`sui-button`,``,3,`click`],[`suiMaskClosable`,`false`,`suiHeaderText`,`Delete Your Account`,3,`visibleChange`,`visible`],[`suiModalContent`,``],[`suiModalActions`,``],[`type`,`button`,`sui-button`,``,`suiColour`,`red`,3,`click`],[`type`,`button`,`sui-button`,``,`suiIcon`,``,`suiLabeled`,`right labeled`,`suiEmphasis`,`positive`,3,`click`],[`sui-icon`,``,`suiIconType`,`checkmark`]],template:function(a,s){a&1&&(rs$1(0,`button`,0),Wh(`click`,function(){return s.isMaskClosableModalVisible=!0}),RC(1,`Show Modal`),Fu(),rs$1(2,`sui-modal`,1),hg$1(`visibleChange`,function(p){return FC(s.isMaskClosableModalVisible,p)||(s.isMaskClosableModalVisible=p),p}),rs$1(3,`div`,2)(4,`p`),RC(5,`Are you sure you want to delete your account`),Fu()(),rs$1(6,`div`,3)(7,`button`,4),Wh(`click`,function(){return s.isMaskClosableModalVisible=!1}),RC(8,` No `),Fu(),rs$1(9,`button`,5),Wh(`click`,function(){return s.isMaskClosableModalVisible=!1}),RC(10,` Yes `),Hh(11,`i`,6),Fu()()()),a&2&&(HD(2),pg$1(`visible`,s.isMaskClosableModalVisible))},dependencies:[Ii,we,rt,Et,Ct],encapsulation:2,changeDetection:1})}}return n})();function Ih(n,l){n&1&&Hh(0,`doc-modal-standard-example`)}function kh(n,l){n&1&&Hh(0,`doc-modal-basic-example`)}function Ph(n,l){n&1&&Hh(0,`doc-modal-full-screen-example`)}function Ah(n,l){n&1&&Hh(0,`doc-modal-size-example`)}function Fh(n,l){n&1&&Hh(0,`doc-modal-scrolling-example`)}function Vh(n,l){n&1&&Hh(0,`doc-modal-closable-example`)}function Bh(n,l){n&1&&Hh(0,`doc-modal-mask-closable-example`)}function Oh(n,l){if(n&1&&(rs$1(0,`div`)(1,`h2`,2),RC(2,`States`),Fu(),rs$1(3,`doc-code-sample`,3)(4,`h3`,4),RC(5,`Modal`),Fu(),rs$1(6,`p`),RC(7,`A standard modal`),Fu(),Lh$1(8,Ih,1,0,`ng-template`,5),Fu(),rs$1(9,`doc-code-sample`,3)(10,`h3`,4),RC(11,`Basic`),Fu(),rs$1(12,`p`),RC(13,`A modal can reduce its complexity`),Fu(),Lh$1(14,kh,1,0,`ng-template`,5),Fu(),rs$1(15,`h2`,2),RC(16,`Variations`),Fu(),rs$1(17,`doc-code-sample`,3)(18,`h3`,4),RC(19,`Full Screen`),Fu(),rs$1(20,`p`),RC(21,`A modal can use the entire size of the screen`),Fu(),Lh$1(22,Ph,1,0,`ng-template`,5),Fu(),rs$1(23,`doc-code-sample`,3)(24,`h3`,4),RC(25,`Size`),Fu(),rs$1(26,`p`),RC(27,`A modal can vary in size`),Fu(),Lh$1(28,Ah,1,0,`ng-template`,5),Fu(),rs$1(29,`doc-code-sample`,3)(30,`h3`,4),RC(31,`Scrolling Content`),Fu(),rs$1(32,`p`),RC(33,`A modal can use the entire size of the screen.`),Fu(),Lh$1(34,Fh,1,0,`ng-template`,5),Fu(),rs$1(35,`doc-code-sample`,3)(36,`h3`,4),RC(37,`Closable`),Fu(),rs$1(38,`p`),RC(39,`By default, a modal is rendered with a close icon in the top right corner. The modal can be rendered without the close button`),Fu(),Lh$1(40,Vh,1,0,`ng-template`,5),Fu(),rs$1(41,`doc-code-sample`,3)(42,`h3`,4),RC(43,`Mask Closable`),Fu(),rs$1(44,`p`),RC(45,`By default, a modal can be closed by clicking on the background. If that isn't the desired behaviour, that is configurable`),Fu(),Lh$1(46,Bh,1,0,`ng-template`,5),Fu()()),n&2){let o=tC();HD(3),Bh$1(`templateCode`,o.snippetStandard)(`componentCode`,o.snippetStandardTs),HD(6),Bh$1(`templateCode`,o.snippetBasic)(`componentCode`,o.snippetBasicTs),HD(8),Bh$1(`templateCode`,o.snippetFullScreen)(`componentCode`,o.snippetFullScreenTs),HD(6),Bh$1(`templateCode`,o.snippetSize)(`componentCode`,o.snippetSizeTs),HD(6),Bh$1(`templateCode`,o.snippetScrolling)(`componentCode`,o.snippetScrollingTs),HD(6),Bh$1(`templateCode`,o.snippetClosable)(`componentCode`,o.snippetClosableTs),HD(6),Bh$1(`templateCode`,o.snippetMaskClosable)(`componentCode`,o.snippetMaskClosableTs)}}function Lh(n,l){n&1&&(rs$1(0,`div`)(1,`h2`,2),RC(2,`sui-modal`),Fu(),rs$1(3,`h4`,4),RC(4,`Properties`),Fu(),rs$1(5,`table`,6)(6,`thead`)(7,`tr`)(8,`th`),RC(9,`Property`),Fu(),rs$1(10,`th`),RC(11,`Description`),Fu(),rs$1(12,`th`),RC(13,`Type`),Fu(),rs$1(14,`th`),RC(15,`Default`),Fu()()(),rs$1(16,`tbody`)(17,`tr`)(18,`td`),RC(19,`suiHeaderText`),Fu(),rs$1(20,`td`),RC(21,`The modal header`),Fu(),rs$1(22,`td`)(23,`div`,7),RC(24,` string `),Fu()(),rs$1(25,`td`)(26,`div`,8),RC(27,` null `),Fu()()(),rs$1(28,`tr`)(29,`td`),RC(30,`suiHeaderIcon`),Fu(),rs$1(31,`td`),RC(32,`The modal header icon type`),Fu(),rs$1(33,`td`)(34,`div`,7),RC(35,` string `),Fu()(),rs$1(36,`td`)(37,`div`,8),RC(38,` null `),Fu()()(),rs$1(39,`tr`)(40,`td`),RC(41,`suiSize`),Fu(),rs$1(42,`td`),RC(43,` Set the modal's size. Allowed values could be `),rs$1(44,`span`,9),RC(45,`mini`),Fu(),RC(46,` | `),rs$1(47,`span`,9),RC(48,`tiny`),Fu(),RC(49,` | `),rs$1(50,`span`,9),RC(51,`small`),Fu(),RC(52,` | `),rs$1(53,`span`,9),RC(54,`large`),Fu(),RC(55,` | `),rs$1(56,`span`,9),RC(57,`null`),Fu()(),rs$1(58,`td`)(59,`div`,7),RC(60,` string `),Fu()(),rs$1(61,`td`)(62,`div`,8),RC(63,` null `),Fu()()(),rs$1(64,`tr`)(65,`td`),RC(66,`suiScroll`),Fu(),rs$1(67,`td`),RC(68,` Determines if the modal is scrollable. Allowed values could be `),rs$1(69,`span`,9),RC(70,`full`),Fu(),RC(71,` | `),rs$1(72,`span`,9),RC(73,`medium`),Fu(),RC(74,` | `),rs$1(75,`span`,9),RC(76,`none`),Fu()(),rs$1(77,`td`)(78,`div`,7),RC(79,` string `),Fu()(),rs$1(80,`td`)(81,`div`,8),RC(82,` none `),Fu()()(),rs$1(83,`tr`)(84,`td`),RC(85,`suiBasic`),Fu(),rs$1(86,`td`),RC(87,`Determines if the modal is rendered as basic`),Fu(),rs$1(88,`td`)(89,`div`,7),RC(90,` boolean `),Fu()(),rs$1(91,`td`)(92,`div`,8),RC(93,` false `),Fu()()(),rs$1(94,`tr`)(95,`td`),RC(96,`suiClosable`),Fu(),rs$1(97,`td`),RC(98,`Determines if the close icon is rendered on the modal`),Fu(),rs$1(99,`td`)(100,`div`,7),RC(101,` boolean `),Fu()(),rs$1(102,`td`)(103,`div`,8),RC(104,` true `),Fu()()(),rs$1(105,`tr`)(106,`td`),RC(107,`suiCentered`),Fu(),rs$1(108,`td`),RC(109,`Determines if the modal is rendered vertically centered`),Fu(),rs$1(110,`td`)(111,`div`,7),RC(112,` boolean `),Fu()(),rs$1(113,`td`)(114,`div`,8),RC(115,` true `),Fu()()(),rs$1(116,`tr`)(117,`td`),RC(118,`suiBlurring`),Fu(),rs$1(119,`td`),RC(120,`Determines if the modal uses a dimmer background`),Fu(),rs$1(121,`td`)(122,`div`,7),RC(123,` boolean `),Fu()(),rs$1(124,`td`)(125,`div`,8),RC(126,` false `),Fu()()(),rs$1(127,`tr`)(128,`td`),RC(129,`suiFullScreen`),Fu(),rs$1(130,`td`),RC(131,`Determines if the modal is rendered to fill the screen horizontally`),Fu(),rs$1(132,`td`)(133,`div`,7),RC(134,` boolean `),Fu()(),rs$1(135,`td`)(136,`div`,8),RC(137,` false `),Fu()()(),rs$1(138,`tr`)(139,`td`),RC(140,`suiMaskClosable`),Fu(),rs$1(141,`td`),RC(142,`Determines if the modal is dismissable by clicking on the background`),Fu(),rs$1(143,`td`)(144,`div`,7),RC(145,` boolean `),Fu()(),rs$1(146,`td`)(147,`div`,8),RC(148,` true `),Fu()()(),rs$1(149,`tr`)(150,`td`),RC(151,`visible`),Fu(),rs$1(152,`td`),RC(153,`Determines if the modal is visible or not`),Fu(),rs$1(154,`td`)(155,`div`,7),RC(156,` boolean `),Fu()(),rs$1(157,`td`)(158,`div`,8),RC(159,` false `),Fu()()()()(),rs$1(160,`h4`,4),RC(161,`Events`),Fu(),rs$1(162,`table`,6)(163,`thead`)(164,`tr`)(165,`th`),RC(166,`Property`),Fu(),rs$1(167,`th`),RC(168,`Description`),Fu(),rs$1(169,`th`),RC(170,`Type`),Fu()()(),rs$1(171,`tbody`)(172,`tr`)(173,`td`),RC(174,`visibleChange`),Fu(),rs$1(175,`td`),RC(176,`Fired when a the modal's visibility changes `),Fu(),rs$1(177,`td`)(178,`div`,7),RC(179,` boolean `),Fu()()()()(),rs$1(180,`h2`,2),RC(181,`suiModalContent`),Fu(),rs$1(182,`h4`,4),RC(183,`Properties`),Fu(),rs$1(184,`table`,6)(185,`thead`)(186,`tr`)(187,`th`),RC(188,`Property`),Fu(),rs$1(189,`th`),RC(190,`Description`),Fu(),rs$1(191,`th`),RC(192,`Type`),Fu(),rs$1(193,`th`),RC(194,`Default`),Fu()()(),rs$1(195,`tbody`)(196,`tr`)(197,`td`),RC(198,`suiImage`),Fu(),rs$1(199,`td`),RC(200,`Determines if the content can contain an image `),Fu(),rs$1(201,`td`)(202,`div`,7),RC(203,` boolean `),Fu()(),rs$1(204,`td`)(205,`div`,8),RC(206,` false `),Fu()()(),rs$1(207,`tr`)(208,`td`),RC(209,`suiScrollable`),Fu(),rs$1(210,`td`),RC(211,`Determines if the content is scrollable or not `),Fu(),rs$1(212,`td`)(213,`div`,7),RC(214,` boolean `),Fu()(),rs$1(215,`td`)(216,`div`,8),RC(217,` false `),Fu()()()()(),rs$1(218,`h2`,2),RC(219,`suiModalActions`),Fu(),rs$1(220,`h4`,4),RC(221,`Properties`),Fu(),rs$1(222,`table`,6)(223,`thead`)(224,`tr`)(225,`th`),RC(226,`Property`),Fu(),rs$1(227,`th`),RC(228,`Description`),Fu(),rs$1(229,`th`),RC(230,`Type`),Fu(),rs$1(231,`th`),RC(232,`Default`),Fu()()(),Hh(233,`tbody`),rs$1(234,`tfoot`,10)(235,`tr`)(236,`th`,11)(237,`div`,12),RC(238,`No properties for this directive`),Fu()()()()(),rs$1(239,`h2`,2),RC(240,`suiModalDescription`),Fu(),rs$1(241,`h4`,4),RC(242,`Properties`),Fu(),rs$1(243,`table`,6)(244,`thead`)(245,`tr`)(246,`th`),RC(247,`Property`),Fu(),rs$1(248,`th`),RC(249,`Description`),Fu(),rs$1(250,`th`),RC(251,`Type`),Fu(),rs$1(252,`th`),RC(253,`Default`),Fu()()(),Hh(254,`tbody`),rs$1(255,`tfoot`,10)(256,`tr`)(257,`th`,11)(258,`div`,12),RC(259,`No properties for this directive`),Fu()()()()()())}var nl=(()=>{class n{constructor(o){this.snippetStandard=Pr,this.snippetStandardTs=Ar,this.snippetBasic=Fr,this.snippetBasicTs=Vr,this.snippetFullScreen=Br,this.snippetFullScreenTs=Or,this.snippetSize=Lr,this.snippetSizeTs=Hr,this.snippetScrolling=Rr,this.snippetScrollingTs=Wr,this.snippetClosable=zr,this.snippetClosableTs=Nr,this.snippetMaskClosable=jr,this.snippetMaskClosableTs=Ur,o.setTitle(`Modal | Ngx Semantic`)}static{this.ɵfac=function(a){return new(a||n)(Ce(tV))}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-modal`]],standalone:!1,decls:3,vars:2,consts:[[`header`,`Modal`,`subHeader`,`Modals display content that temporarily blocks interactions with the main view of a site.`],[4,`docPageContent`],[`sui-header`,``,`suiDividing`,``],[3,`templateCode`,`componentCode`],[`sui-header`,``],[`docDemo`,``],[`sui-table`,``,`suiCelled`,``,`suiDefinition`,``],[`sui-label`,``,`suiColour`,`teal`],[`sui-label`,``,`suiColour`,`grey`],[`sui-label`,``],[1,`full-width`],[`colspan`,`4`],[2,`text-align`,`center`]],template:function(a,s){a&1&&(rs$1(0,`doc-page`,0),Lh$1(1,Oh,47,14,`div`,1)(2,Lh,260,0,`div`,1),Fu()),a&2&&(HD(),Bh$1(`docPageContent`,`definition`),HD(),Bh$1(`docPageContent`,`api`))},dependencies:[wr$1,vr$1,Ri,Oi,fi,U$1,Ys$1,Kr,Zr,qr,Qr,el,tl,il],encapsulation:2,changeDetection:1})}}return n})();var ol=`<sui-dropdown>
  <div class="text">File</div>
  <i sui-icon suiIconType="dropdown"></i>
  <div suiDropdownMenu>
    <div suiDropdownMenuItem>New</div>
    <div suiDropdownMenuItem>
      <span class="description">ctrl + o</span>
      Open...
    </div>
    <div suiDropdownMenuItem>
      <span class="description">ctrl + s</span>
      Save as...
    </div>
    <div suiDropdownMenuItem>
      <span class="description">ctrl + r</span>
      Rename
    </div>
    <div suiDropdownMenuItem>Make a copy</div>
    <div suiDropdownMenuItem>
      <i sui-icon suiIconType="folder"></i>
      Move to folder
    </div>
    <div suiDropdownMenuItem>
      <i sui-icon suiIconType="trash"></i>
      Move to trash
    </div>
    <div suiDropdownMenuDivider></div>
    <div suiDropdownMenuItem>Download As...</div>
    <div suiDropdownMenuItem>
      <i sui-icon suiIconType="dropdown"></i>
      Publish To Web
      <div suiDropdownMenu>
        <div suiDropdownMenuItem>Google Docs</div>
        <div suiDropdownMenuItem>Google Drive</div>
        <div suiDropdownMenuItem>Dropbox</div>
        <div suiDropdownMenuItem>Adobe Creative Cloud</div>
        <div suiDropdownMenuItem>Private FTP</div>
        <div suiDropdownMenuItem>Another Service...</div>
      </div>
    </div>
    <div suiDropdownMenuItem>E-mail Collaborators</div>
  </div>
</sui-dropdown>
`;var al=`<span>
  Show me posts by
  <sui-dropdown suiInline>
    <div class="text">
      <img sui-image suiAvatar src="/assets/images/jenny.jpg" alt="Jenny Hess">
      Jenny Hess
    </div>
    <i sui-icon suiIconType="dropdown"></i>
    <div suiDropdownMenu>
      <div suiDropdownMenuItem>
        <img sui-image suiAvatar src="/assets/images/jenny.jpg" alt="Jenny Hess">
        Jenny Hess
      </div>
      <div suiDropdownMenuItem>
        <img sui-image suiAvatar src="/assets/images/elliot.jpg" alt="Elliot Fu">
        Elliot Fu
      </div>
      <div suiDropdownMenuItem>
        <img sui-image suiAvatar src="/assets/images/stevie.jpg" alt="Stevie Feliciano">
        Stevie Feliciano
      </div>
      <div suiDropdownMenuItem>
        <img sui-image suiAvatar src="/assets/images/matt.jpg" alt="Matt">
        Matt
      </div>
      <div suiDropdownMenuItem>
        <img sui-image suiAvatar src="/assets/images/justen.jpg" alt="Justen Kitsune">
        Justen Kitsune
      </div>
    </div>
  </sui-dropdown>
</span>
`;var sl=`<sui-dropdown suiPointing
              class="link item">
  <span class="text">Home</span>
  <i sui-icon suiIconType="dropdown"></i>
  <div suiDropdownMenu>
    <div suiDropdownMenuItem>Shopping</div>
    <div suiDropdownMenuItem>Categories</div>
    <div suiDropdownMenuItem>Order</div>
  </div>
</sui-dropdown>

<sui-dropdown suiPointing
              suiPointingDirection="top left"
              class="button">
  <span class="text">Top Left</span>
  <i sui-icon suiIconType="dropdown"></i>
  <div suiDropdownMenu>
    <div suiDropdownMenuItem>New</div>
    <div suiDropdownMenuItem>Open...</div>
    <div suiDropdownMenuItem>Save as...</div>
  </div>
</sui-dropdown>

<sui-dropdown suiPointing
              suiPointingDirection="top right"
              class="button">
  <span class="text">Top Right</span>
  <i sui-icon suiIconType="dropdown"></i>
  <div suiDropdownMenu>
    <div suiDropdownMenuItem>New</div>
    <div suiDropdownMenuItem>Open...</div>
    <div suiDropdownMenuItem>Save as...</div>
  </div>
</sui-dropdown>

<sui-dropdown suiPointing
              suiPointingDirection="left"
              class="button">
  <span class="text">Left</span>
  <i sui-icon suiIconType="dropdown"></i>
  <div suiDropdownMenu>
    <div suiDropdownMenuItem>New</div>
    <div suiDropdownMenuItem>Open...</div>
    <div suiDropdownMenuItem>Save as...</div>
  </div>
</sui-dropdown>

<sui-dropdown suiPointing
              suiPointingDirection="right"
              class="button">
  <span class="text">Right</span>
  <i sui-icon suiIconType="dropdown"></i>
  <div suiDropdownMenu>
    <div suiDropdownMenuItem>New</div>
    <div suiDropdownMenuItem>Open...</div>
    <div suiDropdownMenuItem>Save as...</div>
  </div>
</sui-dropdown>
`;var rl=`<sui-dropdown suiFloating
              class="labeled icon button">
  <i sui-icon suiIconType="filter"></i>
  <span class="text">Filter Posts</span>
  <div suiDropdownMenu>
    <div suiDropdownMenuItem>Edit Post</div>
    <div suiDropdownMenuItem>Remove Post</div>
    <div suiDropdownMenuItem>Hide Post</div>
  </div>
</sui-dropdown>
`;var ll=`<sui-dropdown suiSimple>
  Dropdown
  <i sui-icon suiIconType="dropdown"></i>
  <div suiDropdownMenu>
    <div suiDropdownMenuItem>Choice 1</div>
    <div suiDropdownMenuItem>Choice 2</div>
    <div suiDropdownMenuItem>Choice 3</div>
  </div>
</sui-dropdown>
`;var dl=`<sui-dropdown>
  <span class="text">Filter</span>
  <i sui-icon suiIconType="dropdown"></i>
  <div suiDropdownMenu>
    <div suiDropdownMenuHeader>Filter by tag</div>
    <div suiDropdownMenuItem>Important</div>
    <div suiDropdownMenuItem>Announcement</div>
    <div suiDropdownMenuItem>Discussion</div>
  </div>
</sui-dropdown>
`;var ml=`<sui-dropdown>
  <span class="text">Filter</span>
  <i sui-icon suiIconType="dropdown"></i>
  <div suiDropdownMenu>
    <div suiDropdownMenuItem>Important</div>
    <div suiDropdownMenuDivider></div>
    <div suiDropdownMenuItem>Announcement</div>
    <div suiDropdownMenuDivider></div>
    <div suiDropdownMenuItem>Discussion</div>
  </div>
</sui-dropdown>
`;var pl=`<sui-dropdown>
  <span class="text">Filter</span>
  <i sui-icon suiIconType="dropdown"></i>
  <div suiDropdownMenu>
    <div suiDropdownMenuHeader>
      <i sui-icon suiIconType="tags"></i>
      Filter by tag
    </div>
    <div suiDropdownMenuItem>Important</div>
    <div suiDropdownMenuItem>Announcement</div>
    <div suiDropdownMenuItem>Discussion</div>
  </div>
</sui-dropdown>
`;var ul=`<sui-dropdown>
  <span class="text">Filter Tags</span>
  <i sui-icon suiIconType="dropdown"></i>
  <div suiDropdownMenu
       style="min-width: 15rem">
    <div suiDropdownMenuHeader>Filter by tag</div>
    <div suiDropdownMenuItem>
      <span class="description">2 new</span>
      Important
    </div>
    <div suiDropdownMenuItem>
      <span class="description">10 new</span>
      Hopper
    </div>
    <div suiDropdownMenuItem>
      <span class="description">5 new</span>
      Discussion
    </div>
  </div>
</sui-dropdown>
`;var cl=`<sui-dropdown>
  <span class="text">Filter</span>
  <i sui-icon suiIconType="dropdown"></i>
  <div suiDropdownMenu>
    <div suiDropdownMenuHeader>Filter by tag</div>
    <div suiDropdownMenuItem>
      <div sui-label suiColour="red" suiEmpty suiCircular></div>
      Important
    </div>
    <div suiDropdownMenuItem>
      <div sui-label suiColour="blue" suiEmpty suiCircular></div>
      Announcement
    </div>
    <div suiDropdownMenuItem>
      <div sui-label suiColour="black" suiEmpty suiCircular></div>
      Discussion
    </div>
  </div>
</sui-dropdown>
`;var hl=`<sui-dropdown>
  <span class="text">Login</span>
  <i sui-icon suiIconType="dropdown"></i>
  <div suiDropdownMenu>
    <div sui-message suiState="error">
      <div suiMessageHeader>Error</div>
      <p>You must log-in to see all categories</p>
    </div>
  </div>
</sui-dropdown>
`;var fl=`<sui-dropdown suiFluid
              class="selection">
  <span class="text">Select Type</span>
  <i sui-icon suiIconType="dropdown"></i>
  <div suiDropdownMenu>
    <div suiDropdownMenuItem>
      <span class="right floated">
        <i sui-icon suiIconType="exclamation"></i>
      </span>
      Important
    </div>
    <div suiDropdownMenuItem>
      <span class="right floated">
        <i sui-icon suiIconType="bullhorn"></i>
      </span>
      Announcement
    </div>
    <div suiDropdownMenuItem>
      <span class="right floated">
        <i sui-icon suiIconType="comments"></i>
      </span>
      Discussion
    </div>
  </div>
</sui-dropdown>
`;var gl=`<sui-dropdown>
  <span class="text">Filter</span>
  <i sui-icon suiIconType="dropdown"></i>
  <div suiDropdownMenu>
    <div class="ui icon search input"
         (click)="$event.stopPropagation()">
      <i sui-icon suiIconType="search"></i>
      <input type="text"
             placeholder="Search issues...">
    </div>
    <div suiDropdownMenuDivider></div>
    <div suiDropdownMenuHeader>Filter by tag</div>
    <div suiDropdownMenuItem>Important</div>
    <div suiDropdownMenuItem>Announcement</div>
    <div suiDropdownMenuItem>Discussion</div>
  </div>
</sui-dropdown>
`;var Sl=`<sui-dropdown>
  <span class="text">Add User</span>
  <i sui-icon suiIconType="dropdown"></i>
  <div suiDropdownMenu>
    <div suiDropdownMenuHeader>People You Might Know</div>
    <div suiDropdownMenuItem>
      <img sui-image suiAvatar src="/assets/images/jenny.jpg" alt="Jenny Hess">
      Jenny Hess
    </div>
    <div suiDropdownMenuItem>
      <img sui-image suiAvatar src="/assets/images/elliot.jpg" alt="Elliot Fu">
      Elliot Fu
    </div>
    <div suiDropdownMenuItem>
      <img sui-image suiAvatar src="/assets/images/stevie.jpg" alt="Stevie Feliciano">
      Stevie Feliciano
    </div>
    <div suiDropdownMenuDivider></div>
    <div suiDropdownMenuHeader>Your Friends' Friends</div>
    <div suiDropdownMenuItem>
      <img sui-image suiAvatar src="/assets/images/matt.jpg" alt="Matt">
      Matt
    </div>
    <div suiDropdownMenuItem>
      <img sui-image suiAvatar src="/assets/images/justen.jpg" alt="Justen Kitsune">
      Justen Kitsune
    </div>
  </div>
</sui-dropdown>
`;var vl=`<sui-dropdown suiLoading>
  <span class="text">Dropdown</span>
  <i sui-icon suiIconType="dropdown"></i>
  <div suiDropdownMenu>
    <div suiDropdownMenuItem>Choice 1</div>
    <div suiDropdownMenuItem>Choice 2</div>
    <div suiDropdownMenuItem>Choice 3</div>
  </div>
</sui-dropdown>
`;var xl=`<sui-dropdown suiError
              class="selection">
  <span class="text">Dropdown</span>
  <i sui-icon suiIconType="dropdown"></i>
  <div suiDropdownMenu>
    <div suiDropdownMenuItem>Choice 1</div>
    <div suiDropdownMenuItem>Choice 2</div>
    <div suiDropdownMenuItem>Choice 3</div>
  </div>
</sui-dropdown>
`;var bl=`<sui-dropdown disabled>
  <span class="text">Disabled Dropdown</span>
  <i sui-icon suiIconType="dropdown"></i>
  <div suiDropdownMenu>
    <div suiDropdownMenuItem>Choice 1</div>
    <div suiDropdownMenuItem>Choice 2</div>
    <div suiDropdownMenuItem>Choice 3</div>
  </div>
</sui-dropdown>

<sui-dropdown>
  <span class="text">Disabled Item</span>
  <i sui-icon suiIconType="dropdown"></i>
  <div suiDropdownMenu>
    <div suiDropdownMenuItem>Choice 1</div>
    <div suiDropdownMenuItem disabled>Disabled</div>
    <div suiDropdownMenuItem>Choice 3</div>
  </div>
</sui-dropdown>
`;var yl=`<sui-dropdown>
  <span class="text">Select choice</span>
  <i sui-icon suiIconType="dropdown"></i>
  <div suiDropdownMenu suiScrolling>
    <div suiDropdownMenuItem>Choice 1</div>
    <div suiDropdownMenuItem>Choice 2</div>
    <div suiDropdownMenuItem>Choice 3</div>
    <div suiDropdownMenuItem>Choice 4</div>
    <div suiDropdownMenuItem>Choice 5</div>
    <div suiDropdownMenuItem>Choice 6</div>
    <div suiDropdownMenuItem>Choice 7</div>
    <div suiDropdownMenuItem>Choice 8</div>
    <div suiDropdownMenuItem>Choice 9</div>
    <div suiDropdownMenuItem>Choice 10</div>
    <div suiDropdownMenuItem>Choice 11</div>
    <div suiDropdownMenuItem>Choice 12</div>
    <div suiDropdownMenuItem>Choice 13</div>
    <div suiDropdownMenuItem>Choice 14</div>
    <div suiDropdownMenuItem>Choice 15</div>
  </div>
</sui-dropdown>
`;var El=`<sui-dropdown suiCompact
              class="selection">
  <span class="text">Compact</span>
  <i sui-icon suiIconType="dropdown"></i>
  <div suiDropdownMenu>
    <div suiDropdownMenuItem>A</div>
    <div suiDropdownMenuItem>B</div>
    <div suiDropdownMenuItem>C</div>
  </div>
</sui-dropdown>
`;var Cl=`<sui-dropdown suiFluid
              class="selection">
  <span class="text">All Sections</span>
  <i sui-icon suiIconType="dropdown"></i>
  <div suiDropdownMenu>
    <div suiDropdownMenuItem>Choice 1</div>
    <div suiDropdownMenuItem>Choice 2</div>
    <div suiDropdownMenuItem>Choice 3</div>
  </div>
</sui-dropdown>
`;var _l=`<sui-dropdown>
  <span class="text">Menu</span>
  <i sui-icon suiIconType="dropdown"></i>
  <div suiDropdownMenu>
    <div suiDropdownMenuItem>
      <i sui-icon suiIconType="dropdown"></i>
      Right
      <div suiDropdownMenu>
        <div suiDropdownMenuItem>1</div>
        <div suiDropdownMenuItem>2</div>
        <div suiDropdownMenuItem>3</div>
      </div>
    </div>
    <div suiDropdownMenuItem suiDirection="left">
      <i sui-icon suiIconType="dropdown"></i>
      Left
      <div suiDropdownMenu suiDirection="left">
        <div suiDropdownMenuItem>1</div>
        <div suiDropdownMenuItem>2</div>
        <div suiDropdownMenuItem>3</div>
      </div>
    </div>
  </div>
</sui-dropdown>

<sui-dropdown>
  <span class="text">Left Menu</span>
  <i sui-icon suiIconType="dropdown"></i>
  <div suiDropdownMenu suiDirection="left">
    <div suiDropdownMenuItem>1</div>
    <div suiDropdownMenuItem>2</div>
    <div suiDropdownMenuItem>3</div>
  </div>
</sui-dropdown>
`;var Dl=`<sui-dropdown>
  <span class="text">Filter Posts</span>
  <i sui-icon suiIconType="dropdown"></i>
  <div suiDropdownMenu>
    <div suiDropdownMenuItem>
      <i sui-icon suiIconType="dropdown"></i>
      Filter by tag
      <div suiDropdownMenu>
        <div suiDropdownMenuItem>Important</div>
        <div suiDropdownMenuItem>Announcement</div>
        <div suiDropdownMenuItem>Discussion</div>
      </div>
    </div>
    <div suiDropdownMenuItem>
      <i sui-icon suiIconType="dropdown"></i>
      Filter by date
      <div suiDropdownMenu>
        <div suiDropdownMenuItem>This Week</div>
        <div suiDropdownMenuItem>This Month</div>
        <div suiDropdownMenuItem>This Year</div>
      </div>
    </div>
  </div>
</sui-dropdown>
`;var wl=`<div sui-buttons suiColour="teal">
  <div sui-button>Save</div>
  <sui-dropdown suiFloating
                class="button icon">
    <i sui-icon suiIconType="dropdown"></i>
    <div suiDropdownMenu>
      <div suiDropdownMenuItem>
        <i sui-icon suiIconType="edit"></i>
        Edit Post
      </div>
      <div suiDropdownMenuItem>
        <i sui-icon suiIconType="delete"></i>
        Remove Post
      </div>
      <div suiDropdownMenuItem>
        <i sui-icon suiIconType="hide"></i>
        Hide Post
      </div>
    </div>
  </sui-dropdown>
</div>
`;var Tl=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dropdown-dropdown-example`]],standalone:!1,decls:48,vars:0,consts:[[1,`text`],[`sui-icon`,``,`suiIconType`,`dropdown`],[`suiDropdownMenu`,``],[`suiDropdownMenuItem`,``],[1,`description`],[`sui-icon`,``,`suiIconType`,`folder`],[`sui-icon`,``,`suiIconType`,`trash`],[`suiDropdownMenuDivider`,``]],template:function(a,s){a&1&&(rs$1(0,`sui-dropdown`)(1,`div`,0),RC(2,`File`),Fu(),Hh(3,`i`,1),rs$1(4,`div`,2)(5,`div`,3),RC(6,`New`),Fu(),rs$1(7,`div`,3)(8,`span`,4),RC(9,`ctrl + o`),Fu(),RC(10,` Open... `),Fu(),rs$1(11,`div`,3)(12,`span`,4),RC(13,`ctrl + s`),Fu(),RC(14,` Save as... `),Fu(),rs$1(15,`div`,3)(16,`span`,4),RC(17,`ctrl + r`),Fu(),RC(18,` Rename `),Fu(),rs$1(19,`div`,3),RC(20,`Make a copy`),Fu(),rs$1(21,`div`,3),Hh(22,`i`,5),RC(23,` Move to folder `),Fu(),rs$1(24,`div`,3),Hh(25,`i`,6),RC(26,` Move to trash `),Fu(),Hh(27,`div`,7),rs$1(28,`div`,3),RC(29,`Download As...`),Fu(),rs$1(30,`div`,3),Hh(31,`i`,1),RC(32,` Publish To Web `),rs$1(33,`div`,2)(34,`div`,3),RC(35,`Google Docs`),Fu(),rs$1(36,`div`,3),RC(37,`Google Drive`),Fu(),rs$1(38,`div`,3),RC(39,`Dropbox`),Fu(),rs$1(40,`div`,3),RC(41,`Adobe Creative Cloud`),Fu(),rs$1(42,`div`,3),RC(43,`Private FTP`),Fu(),rs$1(44,`div`,3),RC(45,`Another Service...`),Fu()()(),rs$1(46,`div`,3),RC(47,`E-mail Collaborators`),Fu()()())},dependencies:[qe$1,me,ze$1,$e$1,we],encapsulation:2,changeDetection:1})}}return n})();var Ml=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dropdown-inline-example`]],standalone:!1,decls:23,vars:0,consts:[[`suiInline`,``],[1,`text`],[`sui-image`,``,`suiAvatar`,``,`src`,`/assets/images/jenny.jpg`,`alt`,`Jenny Hess`],[`sui-icon`,``,`suiIconType`,`dropdown`],[`suiDropdownMenu`,``],[`suiDropdownMenuItem`,``],[`sui-image`,``,`suiAvatar`,``,`src`,`/assets/images/elliot.jpg`,`alt`,`Elliot Fu`],[`sui-image`,``,`suiAvatar`,``,`src`,`/assets/images/stevie.jpg`,`alt`,`Stevie Feliciano`],[`sui-image`,``,`suiAvatar`,``,`src`,`/assets/images/matt.jpg`,`alt`,`Matt`],[`sui-image`,``,`suiAvatar`,``,`src`,`/assets/images/justen.jpg`,`alt`,`Justen Kitsune`]],template:function(a,s){a&1&&(rs$1(0,`span`),RC(1,` Show me posts by `),rs$1(2,`sui-dropdown`,0)(3,`div`,1),Hh(4,`img`,2),RC(5,` Jenny Hess `),Fu(),Hh(6,`i`,3),rs$1(7,`div`,4)(8,`div`,5),Hh(9,`img`,2),RC(10,` Jenny Hess `),Fu(),rs$1(11,`div`,5),Hh(12,`img`,6),RC(13,` Elliot Fu `),Fu(),rs$1(14,`div`,5),Hh(15,`img`,7),RC(16,` Stevie Feliciano `),Fu(),rs$1(17,`div`,5),Hh(18,`img`,8),RC(19,` Matt `),Fu(),rs$1(20,`div`,5),Hh(21,`img`,9),RC(22,` Justen Kitsune `),Fu()()()())},dependencies:[qe$1,me,ze$1,we,z],encapsulation:2,changeDetection:1})}}return n})();var Il=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dropdown-pointing-example`]],standalone:!1,decls:55,vars:0,consts:[[`suiPointing`,``,1,`link`,`item`],[1,`text`],[`sui-icon`,``,`suiIconType`,`dropdown`],[`suiDropdownMenu`,``],[`suiDropdownMenuItem`,``],[`suiPointing`,``,`suiPointingDirection`,`top left`,1,`button`],[`suiPointing`,``,`suiPointingDirection`,`top right`,1,`button`],[`suiPointing`,``,`suiPointingDirection`,`left`,1,`button`],[`suiPointing`,``,`suiPointingDirection`,`right`,1,`button`]],template:function(a,s){a&1&&(rs$1(0,`sui-dropdown`,0)(1,`span`,1),RC(2,`Home`),Fu(),Hh(3,`i`,2),rs$1(4,`div`,3)(5,`div`,4),RC(6,`Shopping`),Fu(),rs$1(7,`div`,4),RC(8,`Categories`),Fu(),rs$1(9,`div`,4),RC(10,`Order`),Fu()()(),rs$1(11,`sui-dropdown`,5)(12,`span`,1),RC(13,`Top Left`),Fu(),Hh(14,`i`,2),rs$1(15,`div`,3)(16,`div`,4),RC(17,`New`),Fu(),rs$1(18,`div`,4),RC(19,`Open...`),Fu(),rs$1(20,`div`,4),RC(21,`Save as...`),Fu()()(),rs$1(22,`sui-dropdown`,6)(23,`span`,1),RC(24,`Top Right`),Fu(),Hh(25,`i`,2),rs$1(26,`div`,3)(27,`div`,4),RC(28,`New`),Fu(),rs$1(29,`div`,4),RC(30,`Open...`),Fu(),rs$1(31,`div`,4),RC(32,`Save as...`),Fu()()(),rs$1(33,`sui-dropdown`,7)(34,`span`,1),RC(35,`Left`),Fu(),Hh(36,`i`,2),rs$1(37,`div`,3)(38,`div`,4),RC(39,`New`),Fu(),rs$1(40,`div`,4),RC(41,`Open...`),Fu(),rs$1(42,`div`,4),RC(43,`Save as...`),Fu()()(),rs$1(44,`sui-dropdown`,8)(45,`span`,1),RC(46,`Right`),Fu(),Hh(47,`i`,2),rs$1(48,`div`,3)(49,`div`,4),RC(50,`New`),Fu(),rs$1(51,`div`,4),RC(52,`Open...`),Fu(),rs$1(53,`div`,4),RC(54,`Save as...`),Fu()()())},dependencies:[qe$1,me,ze$1,we],encapsulation:2,changeDetection:1})}}return n})();var kl=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dropdown-floating-example`]],standalone:!1,decls:11,vars:0,consts:[[`suiFloating`,``,1,`labeled`,`icon`,`button`],[`sui-icon`,``,`suiIconType`,`filter`],[1,`text`],[`suiDropdownMenu`,``],[`suiDropdownMenuItem`,``]],template:function(a,s){a&1&&(rs$1(0,`sui-dropdown`,0),Hh(1,`i`,1),rs$1(2,`span`,2),RC(3,`Filter Posts`),Fu(),rs$1(4,`div`,3)(5,`div`,4),RC(6,`Edit Post`),Fu(),rs$1(7,`div`,4),RC(8,`Remove Post`),Fu(),rs$1(9,`div`,4),RC(10,`Hide Post`),Fu()()())},dependencies:[qe$1,me,ze$1,we],encapsulation:2,changeDetection:1})}}return n})();var Pl=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dropdown-simple-example`]],standalone:!1,decls:10,vars:0,consts:[[`suiSimple`,``],[`sui-icon`,``,`suiIconType`,`dropdown`],[`suiDropdownMenu`,``],[`suiDropdownMenuItem`,``]],template:function(a,s){a&1&&(rs$1(0,`sui-dropdown`,0),RC(1,` Dropdown `),Hh(2,`i`,1),rs$1(3,`div`,2)(4,`div`,3),RC(5,`Choice 1`),Fu(),rs$1(6,`div`,3),RC(7,`Choice 2`),Fu(),rs$1(8,`div`,3),RC(9,`Choice 3`),Fu()()())},dependencies:[qe$1,me,ze$1,we],encapsulation:2,changeDetection:1})}}return n})();var Al=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dropdown-header-example`]],standalone:!1,decls:13,vars:0,consts:[[1,`text`],[`sui-icon`,``,`suiIconType`,`dropdown`],[`suiDropdownMenu`,``],[`suiDropdownMenuHeader`,``],[`suiDropdownMenuItem`,``]],template:function(a,s){a&1&&(rs$1(0,`sui-dropdown`)(1,`span`,0),RC(2,`Filter`),Fu(),Hh(3,`i`,1),rs$1(4,`div`,2)(5,`div`,3),RC(6,`Filter by tag`),Fu(),rs$1(7,`div`,4),RC(8,`Important`),Fu(),rs$1(9,`div`,4),RC(10,`Announcement`),Fu(),rs$1(11,`div`,4),RC(12,`Discussion`),Fu()()())},dependencies:[qe$1,me,ze$1,Ue,we],encapsulation:2,changeDetection:1})}}return n})();var Fl=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dropdown-divider-example`]],standalone:!1,decls:13,vars:0,consts:[[1,`text`],[`sui-icon`,``,`suiIconType`,`dropdown`],[`suiDropdownMenu`,``],[`suiDropdownMenuItem`,``],[`suiDropdownMenuDivider`,``]],template:function(a,s){a&1&&(rs$1(0,`sui-dropdown`)(1,`span`,0),RC(2,`Filter`),Fu(),Hh(3,`i`,1),rs$1(4,`div`,2)(5,`div`,3),RC(6,`Important`),Fu(),Hh(7,`div`,4),rs$1(8,`div`,3),RC(9,`Announcement`),Fu(),Hh(10,`div`,4),rs$1(11,`div`,3),RC(12,`Discussion`),Fu()()())},dependencies:[qe$1,me,ze$1,$e$1,we],encapsulation:2,changeDetection:1})}}return n})();var Vl=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dropdown-icon-example`]],standalone:!1,decls:14,vars:0,consts:[[1,`text`],[`sui-icon`,``,`suiIconType`,`dropdown`],[`suiDropdownMenu`,``],[`suiDropdownMenuHeader`,``],[`sui-icon`,``,`suiIconType`,`tags`],[`suiDropdownMenuItem`,``]],template:function(a,s){a&1&&(rs$1(0,`sui-dropdown`)(1,`span`,0),RC(2,`Filter`),Fu(),Hh(3,`i`,1),rs$1(4,`div`,2)(5,`div`,3),Hh(6,`i`,4),RC(7,` Filter by tag `),Fu(),rs$1(8,`div`,5),RC(9,`Important`),Fu(),rs$1(10,`div`,5),RC(11,`Announcement`),Fu(),rs$1(12,`div`,5),RC(13,`Discussion`),Fu()()())},dependencies:[qe$1,me,ze$1,Ue,we],encapsulation:2,changeDetection:1})}}return n})();var Bl=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dropdown-description-example`]],standalone:!1,decls:19,vars:0,consts:[[1,`text`],[`sui-icon`,``,`suiIconType`,`dropdown`],[`suiDropdownMenu`,``,2,`min-width`,`15rem`],[`suiDropdownMenuHeader`,``],[`suiDropdownMenuItem`,``],[1,`description`]],template:function(a,s){a&1&&(rs$1(0,`sui-dropdown`)(1,`span`,0),RC(2,`Filter Tags`),Fu(),Hh(3,`i`,1),rs$1(4,`div`,2)(5,`div`,3),RC(6,`Filter by tag`),Fu(),rs$1(7,`div`,4)(8,`span`,5),RC(9,`2 new`),Fu(),RC(10,` Important `),Fu(),rs$1(11,`div`,4)(12,`span`,5),RC(13,`10 new`),Fu(),RC(14,` Hopper `),Fu(),rs$1(15,`div`,4)(16,`span`,5),RC(17,`5 new`),Fu(),RC(18,` Discussion `),Fu()()())},dependencies:[qe$1,me,ze$1,Ue,we],encapsulation:2,changeDetection:1})}}return n})();var Ol=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dropdown-label-example`]],standalone:!1,decls:16,vars:0,consts:[[1,`text`],[`sui-icon`,``,`suiIconType`,`dropdown`],[`suiDropdownMenu`,``],[`suiDropdownMenuHeader`,``],[`suiDropdownMenuItem`,``],[`sui-label`,``,`suiColour`,`red`,`suiEmpty`,``,`suiCircular`,``],[`sui-label`,``,`suiColour`,`blue`,`suiEmpty`,``,`suiCircular`,``],[`sui-label`,``,`suiColour`,`black`,`suiEmpty`,``,`suiCircular`,``]],template:function(a,s){a&1&&(rs$1(0,`sui-dropdown`)(1,`span`,0),RC(2,`Filter`),Fu(),Hh(3,`i`,1),rs$1(4,`div`,2)(5,`div`,3),RC(6,`Filter by tag`),Fu(),rs$1(7,`div`,4),Hh(8,`div`,5),RC(9,` Important `),Fu(),rs$1(10,`div`,4),Hh(11,`div`,6),RC(12,` Announcement `),Fu(),rs$1(13,`div`,4),Hh(14,`div`,7),RC(15,` Discussion `),Fu()()())},dependencies:[fi,qe$1,me,ze$1,Ue,we],encapsulation:2,changeDetection:1})}}return n})();var Ll=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dropdown-message-example`]],standalone:!1,decls:10,vars:0,consts:[[1,`text`],[`sui-icon`,``,`suiIconType`,`dropdown`],[`suiDropdownMenu`,``],[`sui-message`,``,`suiState`,`error`],[`suiMessageHeader`,``]],template:function(a,s){a&1&&(rs$1(0,`sui-dropdown`)(1,`span`,0),RC(2,`Login`),Fu(),Hh(3,`i`,1),rs$1(4,`div`,2)(5,`div`,3)(6,`div`,4),RC(7,`Error`),Fu(),rs$1(8,`p`),RC(9,`You must log-in to see all categories`),Fu()()()())},dependencies:[qe$1,me,we,li,ri$1],encapsulation:2,changeDetection:1})}}return n})();var Hl=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dropdown-floated-example`]],standalone:!1,decls:17,vars:0,consts:[[`suiFluid`,``,1,`selection`],[1,`text`],[`sui-icon`,``,`suiIconType`,`dropdown`],[`suiDropdownMenu`,``],[`suiDropdownMenuItem`,``],[1,`right`,`floated`],[`sui-icon`,``,`suiIconType`,`exclamation`],[`sui-icon`,``,`suiIconType`,`bullhorn`],[`sui-icon`,``,`suiIconType`,`comments`]],template:function(a,s){a&1&&(rs$1(0,`sui-dropdown`,0)(1,`span`,1),RC(2,`Select Type`),Fu(),Hh(3,`i`,2),rs$1(4,`div`,3)(5,`div`,4)(6,`span`,5),Hh(7,`i`,6),Fu(),RC(8,` Important `),Fu(),rs$1(9,`div`,4)(10,`span`,5),Hh(11,`i`,7),Fu(),RC(12,` Announcement `),Fu(),rs$1(13,`div`,4)(14,`span`,5),Hh(15,`i`,8),Fu(),RC(16,` Discussion `),Fu()()())},dependencies:[qe$1,me,ze$1,we],encapsulation:2,changeDetection:1})}}return n})();var Rl=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dropdown-input-example`]],standalone:!1,decls:17,vars:0,consts:[[1,`text`],[`sui-icon`,``,`suiIconType`,`dropdown`],[`suiDropdownMenu`,``],[1,`ui`,`icon`,`search`,`input`,3,`click`],[`sui-icon`,``,`suiIconType`,`search`],[`type`,`text`,`placeholder`,`Search issues...`],[`suiDropdownMenuDivider`,``],[`suiDropdownMenuHeader`,``],[`suiDropdownMenuItem`,``]],template:function(a,s){a&1&&(rs$1(0,`sui-dropdown`)(1,`span`,0),RC(2,`Filter`),Fu(),Hh(3,`i`,1),rs$1(4,`div`,2)(5,`div`,3),Wh(`click`,function(p){return p.stopPropagation()}),Hh(6,`i`,4)(7,`input`,5),Fu(),Hh(8,`div`,6),rs$1(9,`div`,7),RC(10,`Filter by tag`),Fu(),rs$1(11,`div`,8),RC(12,`Important`),Fu(),rs$1(13,`div`,8),RC(14,`Announcement`),Fu(),rs$1(15,`div`,8),RC(16,`Discussion`),Fu()()())},dependencies:[qe$1,me,ze$1,Ue,$e$1,we],encapsulation:2,changeDetection:1})}}return n})();var Wl=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dropdown-image-example`]],standalone:!1,decls:25,vars:0,consts:[[1,`text`],[`sui-icon`,``,`suiIconType`,`dropdown`],[`suiDropdownMenu`,``],[`suiDropdownMenuHeader`,``],[`suiDropdownMenuItem`,``],[`sui-image`,``,`suiAvatar`,``,`src`,`/assets/images/jenny.jpg`,`alt`,`Jenny Hess`],[`sui-image`,``,`suiAvatar`,``,`src`,`/assets/images/elliot.jpg`,`alt`,`Elliot Fu`],[`sui-image`,``,`suiAvatar`,``,`src`,`/assets/images/stevie.jpg`,`alt`,`Stevie Feliciano`],[`suiDropdownMenuDivider`,``],[`sui-image`,``,`suiAvatar`,``,`src`,`/assets/images/matt.jpg`,`alt`,`Matt`],[`sui-image`,``,`suiAvatar`,``,`src`,`/assets/images/justen.jpg`,`alt`,`Justen Kitsune`]],template:function(a,s){a&1&&(rs$1(0,`sui-dropdown`)(1,`span`,0),RC(2,`Add User`),Fu(),Hh(3,`i`,1),rs$1(4,`div`,2)(5,`div`,3),RC(6,`People You Might Know`),Fu(),rs$1(7,`div`,4),Hh(8,`img`,5),RC(9,` Jenny Hess `),Fu(),rs$1(10,`div`,4),Hh(11,`img`,6),RC(12,` Elliot Fu `),Fu(),rs$1(13,`div`,4),Hh(14,`img`,7),RC(15,` Stevie Feliciano `),Fu(),Hh(16,`div`,8),rs$1(17,`div`,3),RC(18,`Your Friends' Friends`),Fu(),rs$1(19,`div`,4),Hh(20,`img`,9),RC(21,` Matt `),Fu(),rs$1(22,`div`,4),Hh(23,`img`,10),RC(24,` Justen Kitsune `),Fu()()())},dependencies:[qe$1,me,ze$1,Ue,$e$1,we,z],encapsulation:2,changeDetection:1})}}return n})();var zl=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dropdown-loading-example`]],standalone:!1,decls:11,vars:0,consts:[[`suiLoading`,``],[1,`text`],[`sui-icon`,``,`suiIconType`,`dropdown`],[`suiDropdownMenu`,``],[`suiDropdownMenuItem`,``]],template:function(a,s){a&1&&(rs$1(0,`sui-dropdown`,0)(1,`span`,1),RC(2,`Dropdown`),Fu(),Hh(3,`i`,2),rs$1(4,`div`,3)(5,`div`,4),RC(6,`Choice 1`),Fu(),rs$1(7,`div`,4),RC(8,`Choice 2`),Fu(),rs$1(9,`div`,4),RC(10,`Choice 3`),Fu()()())},dependencies:[qe$1,me,ze$1,we],encapsulation:2,changeDetection:1})}}return n})();var Nl=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dropdown-error-example`]],standalone:!1,decls:11,vars:0,consts:[[`suiError`,``,1,`selection`],[1,`text`],[`sui-icon`,``,`suiIconType`,`dropdown`],[`suiDropdownMenu`,``],[`suiDropdownMenuItem`,``]],template:function(a,s){a&1&&(rs$1(0,`sui-dropdown`,0)(1,`span`,1),RC(2,`Dropdown`),Fu(),Hh(3,`i`,2),rs$1(4,`div`,3)(5,`div`,4),RC(6,`Choice 1`),Fu(),rs$1(7,`div`,4),RC(8,`Choice 2`),Fu(),rs$1(9,`div`,4),RC(10,`Choice 3`),Fu()()())},dependencies:[qe$1,me,ze$1,we],encapsulation:2,changeDetection:1})}}return n})();var jl=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dropdown-disabled-example`]],standalone:!1,decls:22,vars:0,consts:[[`disabled`,``],[1,`text`],[`sui-icon`,``,`suiIconType`,`dropdown`],[`suiDropdownMenu`,``],[`suiDropdownMenuItem`,``],[`suiDropdownMenuItem`,``,`disabled`,``]],template:function(a,s){a&1&&(rs$1(0,`sui-dropdown`,0)(1,`span`,1),RC(2,`Disabled Dropdown`),Fu(),Hh(3,`i`,2),rs$1(4,`div`,3)(5,`div`,4),RC(6,`Choice 1`),Fu(),rs$1(7,`div`,4),RC(8,`Choice 2`),Fu(),rs$1(9,`div`,4),RC(10,`Choice 3`),Fu()()(),rs$1(11,`sui-dropdown`)(12,`span`,1),RC(13,`Disabled Item`),Fu(),Hh(14,`i`,2),rs$1(15,`div`,3)(16,`div`,4),RC(17,`Choice 1`),Fu(),rs$1(18,`div`,5),RC(19,`Disabled`),Fu(),rs$1(20,`div`,4),RC(21,`Choice 3`),Fu()()())},dependencies:[qe$1,me,ze$1,we],encapsulation:2,changeDetection:1})}}return n})();var Ul=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dropdown-scrolling-example`]],standalone:!1,decls:35,vars:0,consts:[[1,`text`],[`sui-icon`,``,`suiIconType`,`dropdown`],[`suiDropdownMenu`,``,`suiScrolling`,``],[`suiDropdownMenuItem`,``]],template:function(a,s){a&1&&(rs$1(0,`sui-dropdown`)(1,`span`,0),RC(2,`Select choice`),Fu(),Hh(3,`i`,1),rs$1(4,`div`,2)(5,`div`,3),RC(6,`Choice 1`),Fu(),rs$1(7,`div`,3),RC(8,`Choice 2`),Fu(),rs$1(9,`div`,3),RC(10,`Choice 3`),Fu(),rs$1(11,`div`,3),RC(12,`Choice 4`),Fu(),rs$1(13,`div`,3),RC(14,`Choice 5`),Fu(),rs$1(15,`div`,3),RC(16,`Choice 6`),Fu(),rs$1(17,`div`,3),RC(18,`Choice 7`),Fu(),rs$1(19,`div`,3),RC(20,`Choice 8`),Fu(),rs$1(21,`div`,3),RC(22,`Choice 9`),Fu(),rs$1(23,`div`,3),RC(24,`Choice 10`),Fu(),rs$1(25,`div`,3),RC(26,`Choice 11`),Fu(),rs$1(27,`div`,3),RC(28,`Choice 12`),Fu(),rs$1(29,`div`,3),RC(30,`Choice 13`),Fu(),rs$1(31,`div`,3),RC(32,`Choice 14`),Fu(),rs$1(33,`div`,3),RC(34,`Choice 15`),Fu()()())},dependencies:[qe$1,me,ze$1,we],encapsulation:2,changeDetection:1})}}return n})();var $l=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dropdown-compact-example`]],standalone:!1,decls:11,vars:0,consts:[[`suiCompact`,``,1,`selection`],[1,`text`],[`sui-icon`,``,`suiIconType`,`dropdown`],[`suiDropdownMenu`,``],[`suiDropdownMenuItem`,``]],template:function(a,s){a&1&&(rs$1(0,`sui-dropdown`,0)(1,`span`,1),RC(2,`Compact`),Fu(),Hh(3,`i`,2),rs$1(4,`div`,3)(5,`div`,4),RC(6,`A`),Fu(),rs$1(7,`div`,4),RC(8,`B`),Fu(),rs$1(9,`div`,4),RC(10,`C`),Fu()()())},dependencies:[qe$1,me,ze$1,we],encapsulation:2,changeDetection:1})}}return n})();var Yl=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dropdown-fluid-example`]],standalone:!1,decls:11,vars:0,consts:[[`suiFluid`,``,1,`selection`],[1,`text`],[`sui-icon`,``,`suiIconType`,`dropdown`],[`suiDropdownMenu`,``],[`suiDropdownMenuItem`,``]],template:function(a,s){a&1&&(rs$1(0,`sui-dropdown`,0)(1,`span`,1),RC(2,`All Sections`),Fu(),Hh(3,`i`,2),rs$1(4,`div`,3)(5,`div`,4),RC(6,`Choice 1`),Fu(),rs$1(7,`div`,4),RC(8,`Choice 2`),Fu(),rs$1(9,`div`,4),RC(10,`Choice 3`),Fu()()())},dependencies:[qe$1,me,ze$1,we],encapsulation:2,changeDetection:1})}}return n})();var Gl=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dropdown-menu-direction-example`]],standalone:!1,decls:36,vars:0,consts:[[1,`text`],[`sui-icon`,``,`suiIconType`,`dropdown`],[`suiDropdownMenu`,``],[`suiDropdownMenuItem`,``],[`suiDropdownMenuItem`,``,`suiDirection`,`left`],[`suiDropdownMenu`,``,`suiDirection`,`left`]],template:function(a,s){a&1&&(rs$1(0,`sui-dropdown`)(1,`span`,0),RC(2,`Menu`),Fu(),Hh(3,`i`,1),rs$1(4,`div`,2)(5,`div`,3),Hh(6,`i`,1),RC(7,` Right `),rs$1(8,`div`,2)(9,`div`,3),RC(10,`1`),Fu(),rs$1(11,`div`,3),RC(12,`2`),Fu(),rs$1(13,`div`,3),RC(14,`3`),Fu()()(),rs$1(15,`div`,4),Hh(16,`i`,1),RC(17,` Left `),rs$1(18,`div`,5)(19,`div`,3),RC(20,`1`),Fu(),rs$1(21,`div`,3),RC(22,`2`),Fu(),rs$1(23,`div`,3),RC(24,`3`),Fu()()()()(),rs$1(25,`sui-dropdown`)(26,`span`,0),RC(27,`Left Menu`),Fu(),Hh(28,`i`,1),rs$1(29,`div`,5)(30,`div`,3),RC(31,`1`),Fu(),rs$1(32,`div`,3),RC(33,`2`),Fu(),rs$1(34,`div`,3),RC(35,`3`),Fu()()())},dependencies:[qe$1,me,ze$1,we],encapsulation:2,changeDetection:1})}}return n})();var Xl=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dropdown-multiple-levels-example`]],standalone:!1,decls:25,vars:0,consts:[[1,`text`],[`sui-icon`,``,`suiIconType`,`dropdown`],[`suiDropdownMenu`,``],[`suiDropdownMenuItem`,``]],template:function(a,s){a&1&&(rs$1(0,`sui-dropdown`)(1,`span`,0),RC(2,`Filter Posts`),Fu(),Hh(3,`i`,1),rs$1(4,`div`,2)(5,`div`,3),Hh(6,`i`,1),RC(7,` Filter by tag `),rs$1(8,`div`,2)(9,`div`,3),RC(10,`Important`),Fu(),rs$1(11,`div`,3),RC(12,`Announcement`),Fu(),rs$1(13,`div`,3),RC(14,`Discussion`),Fu()()(),rs$1(15,`div`,3),Hh(16,`i`,1),RC(17,` Filter by date `),rs$1(18,`div`,2)(19,`div`,3),RC(20,`This Week`),Fu(),rs$1(21,`div`,3),RC(22,`This Month`),Fu(),rs$1(23,`div`,3),RC(24,`This Year`),Fu()()()()())},dependencies:[qe$1,me,ze$1,we],encapsulation:2,changeDetection:1})}}return n})();var Jl=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dropdown-button-group-example`]],standalone:!1,decls:15,vars:0,consts:[[`sui-buttons`,``,`suiColour`,`teal`],[`sui-button`,``],[`suiFloating`,``,1,`button`,`icon`],[`sui-icon`,``,`suiIconType`,`dropdown`],[`suiDropdownMenu`,``],[`suiDropdownMenuItem`,``],[`sui-icon`,``,`suiIconType`,`edit`],[`sui-icon`,``,`suiIconType`,`delete`],[`sui-icon`,``,`suiIconType`,`hide`]],template:function(a,s){a&1&&(rs$1(0,`div`,0)(1,`div`,1),RC(2,`Save`),Fu(),rs$1(3,`sui-dropdown`,2),Hh(4,`i`,3),rs$1(5,`div`,4)(6,`div`,5),Hh(7,`i`,6),RC(8,` Edit Post `),Fu(),rs$1(9,`div`,5),Hh(10,`i`,7),RC(11,` Remove Post `),Fu(),rs$1(12,`div`,5),Hh(13,`i`,8),RC(14,` Hide Post `),Fu()()()())},dependencies:[Ii,Di$1,qe$1,me,ze$1,we],encapsulation:2,changeDetection:1})}}return n})();function df(n,l){n&1&&Hh(0,`doc-dropdown-dropdown-example`)}function mf(n,l){n&1&&Hh(0,`doc-dropdown-inline-example`)}function pf(n,l){n&1&&Hh(0,`doc-dropdown-pointing-example`)}function uf(n,l){n&1&&Hh(0,`doc-dropdown-floating-example`)}function cf(n,l){n&1&&Hh(0,`doc-dropdown-simple-example`)}function hf(n,l){n&1&&Hh(0,`doc-dropdown-header-example`)}function ff(n,l){n&1&&Hh(0,`doc-dropdown-divider-example`)}function gf(n,l){n&1&&Hh(0,`doc-dropdown-icon-example`)}function Sf(n,l){n&1&&Hh(0,`doc-dropdown-description-example`)}function vf(n,l){n&1&&Hh(0,`doc-dropdown-label-example`)}function xf(n,l){n&1&&Hh(0,`doc-dropdown-message-example`)}function bf(n,l){n&1&&Hh(0,`doc-dropdown-floated-example`)}function yf(n,l){n&1&&Hh(0,`doc-dropdown-input-example`)}function Ef(n,l){n&1&&Hh(0,`doc-dropdown-image-example`)}function Cf(n,l){n&1&&Hh(0,`doc-dropdown-loading-example`)}function _f(n,l){n&1&&Hh(0,`doc-dropdown-error-example`)}function Df(n,l){n&1&&Hh(0,`doc-dropdown-disabled-example`)}function wf(n,l){n&1&&Hh(0,`doc-dropdown-scrolling-example`)}function Tf(n,l){n&1&&Hh(0,`doc-dropdown-compact-example`)}function Mf(n,l){n&1&&Hh(0,`doc-dropdown-fluid-example`)}function If(n,l){n&1&&Hh(0,`doc-dropdown-menu-direction-example`)}function kf(n,l){n&1&&Hh(0,`doc-dropdown-multiple-levels-example`)}function Pf(n,l){n&1&&Hh(0,`doc-dropdown-button-group-example`)}function Af(n,l){if(n&1&&(rs$1(0,`div`)(1,`h2`,2),RC(2,`Types`),Fu(),rs$1(3,`doc-code-sample`,3)(4,`h3`,4),RC(5,`Dropdown`),Fu(),rs$1(6,`p`),RC(7,`A dropdown.`),Fu(),rs$1(8,`div`,5),Hh(9,`i`,6),rs$1(10,`div`,7)(11,`p`),RC(12,`A dropdown opens its menu when clicked. To pick a value in a form, use the selection dropdown provided by `),rs$1(13,`a`,8),RC(14,`sui-select`),Fu(),RC(15,` instead.`),Fu()()(),Lh$1(16,df,1,0,`ng-template`,9),Fu(),rs$1(17,`doc-code-sample`,3)(18,`h3`,4),RC(19,`Inline`),Fu(),rs$1(20,`p`),RC(21,`A dropdown can be formatted to appear inline in other content.`),Fu(),Lh$1(22,mf,1,0,`ng-template`,9),Fu(),rs$1(23,`doc-code-sample`,3)(24,`h3`,4),RC(25,`Pointing`),Fu(),rs$1(26,`p`),RC(27,`A dropdown can be formatted so that its menu is pointing.`),Fu(),rs$1(28,`div`,5),Hh(29,`i`,6),rs$1(30,`div`,7)(31,`p`),RC(32,`Set `),rs$1(33,`span`,10),RC(34,`suiPointing`),Fu(),RC(35,` to enable the pointing arrow, and optionally `),rs$1(36,`span`,10),RC(37,`suiPointingDirection`),Fu(),RC(38,` to choose where the arrow sits.`),Fu()()(),Lh$1(39,pf,1,0,`ng-template`,9),Fu(),rs$1(40,`doc-code-sample`,3)(41,`h3`,4),RC(42,`Floating`),Fu(),rs$1(43,`p`),RC(44,`A dropdown menu can appear to be floating below an element.`),Fu(),Lh$1(45,uf,1,0,`ng-template`,9),Fu(),rs$1(46,`doc-code-sample`,3)(47,`h3`,4),RC(48,`Simple`),Fu(),rs$1(49,`p`),RC(50,`A simple dropdown can open on hover using only CSS.`),Fu(),Lh$1(51,cf,1,0,`ng-template`,9),Fu(),rs$1(52,`h2`,2),RC(53,`Content`),Fu(),rs$1(54,`doc-code-sample`,3)(55,`h3`,4),RC(56,`Header`),Fu(),rs$1(57,`p`),RC(58,`A dropdown menu can contain a header.`),Fu(),Lh$1(59,hf,1,0,`ng-template`,9),Fu(),rs$1(60,`doc-code-sample`,3)(61,`h3`,4),RC(62,`Divider`),Fu(),rs$1(63,`p`),RC(64,`A dropdown menu can contain dividers to separate related content.`),Fu(),Lh$1(65,ff,1,0,`ng-template`,9),Fu(),rs$1(66,`doc-code-sample`,3)(67,`h3`,4),RC(68,`Icon`),Fu(),rs$1(69,`p`),RC(70,`A dropdown menu can contain an `),rs$1(71,`a`,11),RC(72,`icon`),Fu(),RC(73,`.`),Fu(),Lh$1(74,gf,1,0,`ng-template`,9),Fu(),rs$1(75,`doc-code-sample`,3)(76,`h3`,4),RC(77,`Description`),Fu(),rs$1(78,`p`),RC(79,`A dropdown menu can contain a description.`),Fu(),rs$1(80,`div`,5),Hh(81,`i`,6),rs$1(82,`div`,7)(83,`p`),RC(84,`Using a description may require setting a minimum width on the menu to prevent content overlap.`),Fu()()(),Lh$1(85,Sf,1,0,`ng-template`,9),Fu(),rs$1(86,`doc-code-sample`,3)(87,`h3`,4),RC(88,`Label`),Fu(),rs$1(89,`p`),RC(90,`A dropdown menu can contain a `),rs$1(91,`a`,12),RC(92,`label`),Fu(),RC(93,`.`),Fu(),Lh$1(94,vf,1,0,`ng-template`,9),Fu(),rs$1(95,`doc-code-sample`,3)(96,`h3`,4),RC(97,`Message`),Fu(),rs$1(98,`p`),RC(99,`A dropdown menu can contain a `),rs$1(100,`a`,13),RC(101,`message`),Fu(),RC(102,`.`),Fu(),Lh$1(103,xf,1,0,`ng-template`,9),Fu(),rs$1(104,`doc-code-sample`,3)(105,`h3`,4),RC(106,`Floated Content`),Fu(),rs$1(107,`p`),RC(108,`A dropdown menu can contain floated content.`),Fu(),rs$1(109,`div`,5),Hh(110,`i`,6),rs$1(111,`div`,7)(112,`p`),RC(113,`Floated content may stack to two lines without manually setting a width or using a fluid dropdown.`),Fu()()(),Lh$1(114,bf,1,0,`ng-template`,9),Fu(),rs$1(115,`doc-code-sample`,3)(116,`h3`,4),RC(117,`Input`),Fu(),rs$1(118,`p`),RC(119,`A dropdown menu can contain an `),rs$1(120,`a`,14),RC(121,`input`),Fu(),RC(122,`.`),Fu(),rs$1(123,`div`,5),Hh(124,`i`,6),rs$1(125,`div`,7)(126,`p`),RC(127,`Stop click propagation on the input so that typing or clicking it does not close the menu.`),Fu()()(),Lh$1(128,yf,1,0,`ng-template`,9),Fu(),rs$1(129,`doc-code-sample`,3)(130,`h3`,4),RC(131,`Image`),Fu(),rs$1(132,`p`),RC(133,`A dropdown menu can contain an `),rs$1(134,`a`,15),RC(135,`image`),Fu(),RC(136,`.`),Fu(),Lh$1(137,Ef,1,0,`ng-template`,9),Fu(),rs$1(138,`h2`,2),RC(139,`States`),Fu(),rs$1(140,`doc-code-sample`,3)(141,`h3`,4),RC(142,`Loading`),Fu(),rs$1(143,`p`),RC(144,`A dropdown can show that it is currently loading data.`),Fu(),Lh$1(145,Cf,1,0,`ng-template`,9),Fu(),rs$1(146,`doc-code-sample`,3)(147,`h3`,4),RC(148,`Error`),Fu(),rs$1(149,`p`),RC(150,`An errored dropdown can alert a user to a problem.`),Fu(),Lh$1(151,_f,1,0,`ng-template`,9),Fu(),rs$1(152,`doc-code-sample`,3)(153,`h3`,4),RC(154,`Disabled`),Fu(),rs$1(155,`p`),RC(156,`A disabled dropdown menu or item does not allow user interaction.`),Fu(),Lh$1(157,Df,1,0,`ng-template`,9),Fu(),rs$1(158,`h2`,2),RC(159,`Variations`),Fu(),rs$1(160,`doc-code-sample`,3)(161,`h3`,4),RC(162,`Scrolling`),Fu(),rs$1(163,`p`),RC(164,`A dropdown can have its menu scroll.`),Fu(),rs$1(165,`div`,5),Hh(166,`i`,6),rs$1(167,`div`,7)(168,`p`),RC(169,`Scrolling dropdowns are incompatible with the usage of sub menus.`),Fu()()(),Lh$1(170,wf,1,0,`ng-template`,9),Fu(),rs$1(171,`doc-code-sample`,3)(172,`h3`,4),RC(173,`Compact`),Fu(),rs$1(174,`p`),RC(175,`A compact dropdown has no minimum width.`),Fu(),Lh$1(176,Tf,1,0,`ng-template`,9),Fu(),rs$1(177,`doc-code-sample`,3)(178,`h3`,4),RC(179,`Fluid`),Fu(),rs$1(180,`p`),RC(181,`A dropdown can take the full width of its parent.`),Fu(),Lh$1(182,Mf,1,0,`ng-template`,9),Fu(),rs$1(183,`doc-code-sample`,3)(184,`h3`,4),RC(185,`Menu Direction`),Fu(),rs$1(186,`p`),RC(187,`A dropdown menu or sub-menu can specify the direction it should open.`),Fu(),rs$1(188,`div`,5),Hh(189,`i`,6),rs$1(190,`div`,7)(191,`p`),RC(192,`Specifying `),rs$1(193,`span`,10),RC(194,`left`),Fu(),RC(195,` on a menu makes all child menus open in the same direction implicitly. To have the dropdown icon appear on the left side of a child item, set `),rs$1(196,`span`,10),RC(197,`suiDirection`),Fu(),RC(198,` on the item as well.`),Fu()()(),Lh$1(199,If,1,0,`ng-template`,9),Fu(),rs$1(200,`h2`,2),RC(201,`Menus`),Fu(),rs$1(202,`doc-code-sample`,3)(203,`h3`,4),RC(204,`Multiple Levels`),Fu(),rs$1(205,`p`),RC(206,`A dropdown menu can contain multiple levels.`),Fu(),rs$1(207,`div`,5),Hh(208,`i`,6),rs$1(209,`div`,7)(210,`p`),RC(211,`Nest a `),rs$1(212,`span`,10),RC(213,`suiDropdownMenu`),Fu(),RC(214,` inside a `),rs$1(215,`span`,10),RC(216,`suiDropdownMenuItem`),Fu(),RC(217,`. The sub menu opens when the item is hovered.`),Fu()()(),Lh$1(218,kf,1,0,`ng-template`,9),Fu(),rs$1(219,`h2`,2),RC(220,`Coupling`),Fu(),rs$1(221,`doc-code-sample`,3)(222,`h3`,4),RC(223,`Button Group`),Fu(),rs$1(224,`p`),RC(225,`A dropdown can be attached to a `),rs$1(226,`a`,16),RC(227,`button group`),Fu(),RC(228,`.`),Fu(),Lh$1(229,Pf,1,0,`ng-template`,9),Fu()()),n&2){let o=tC();HD(3),Bh$1(`templateCode`,o.snippetDropdown),HD(14),Bh$1(`templateCode`,o.snippetInline),HD(6),Bh$1(`templateCode`,o.snippetPointing),HD(17),Bh$1(`templateCode`,o.snippetFloating),HD(6),Bh$1(`templateCode`,o.snippetSimple),HD(8),Bh$1(`templateCode`,o.snippetHeader),HD(6),Bh$1(`templateCode`,o.snippetDivider),HD(6),Bh$1(`templateCode`,o.snippetIcon),HD(9),Bh$1(`templateCode`,o.snippetDescription),HD(11),Bh$1(`templateCode`,o.snippetLabel),HD(9),Bh$1(`templateCode`,o.snippetMessage),HD(9),Bh$1(`templateCode`,o.snippetFloated),HD(11),Bh$1(`templateCode`,o.snippetInput),HD(14),Bh$1(`templateCode`,o.snippetImage),HD(11),Bh$1(`templateCode`,o.snippetLoading),HD(6),Bh$1(`templateCode`,o.snippetError),HD(6),Bh$1(`templateCode`,o.snippetDisabled),HD(8),Bh$1(`templateCode`,o.snippetScrolling),HD(11),Bh$1(`templateCode`,o.snippetCompact),HD(6),Bh$1(`templateCode`,o.snippetFluid),HD(6),Bh$1(`templateCode`,o.snippetMenuDirection),HD(19),Bh$1(`templateCode`,o.snippetMultipleLevels),HD(19),Bh$1(`templateCode`,o.snippetButtonGroup)}}function Ff(n,l){n&1&&(rs$1(0,`div`)(1,`div`,5),Hh(2,`i`,6),rs$1(3,`div`,7)(4,`p`),RC(5,` Import `),rs$1(6,`span`,10),RC(7,`SuiDropdownModule`),Fu(),RC(8,` from `),rs$1(9,`span`,10),RC(10,`ngx-semantic/modules/dropdown`),Fu(),RC(11,` to use the component and every directive below. Looking for the selection dropdown? See `),rs$1(12,`a`,8),RC(13,`Select`),Fu(),RC(14,`. `),Fu()()(),rs$1(15,`h2`,2),RC(16,`sui-dropdown`),Fu(),rs$1(17,`p`),RC(18,`Selector: `),rs$1(19,`span`,10),RC(20,`sui-dropdown, [sui-dropdown]`),Fu(),RC(21,`. Clicking the dropdown toggles its `),rs$1(22,`span`,10),RC(23,`suiDropdownMenu`),Fu(),RC(24,`. The dropdown is focusable and does nothing when disabled.`),Fu(),rs$1(25,`h4`,4),RC(26,`Properties`),Fu(),rs$1(27,`table`,17)(28,`thead`)(29,`tr`)(30,`th`),RC(31,`Property`),Fu(),rs$1(32,`th`),RC(33,`Description`),Fu(),rs$1(34,`th`),RC(35,`Type`),Fu(),rs$1(36,`th`),RC(37,`Default`),Fu()()(),rs$1(38,`tbody`)(39,`tr`)(40,`td`),RC(41,`suiPointing`),Fu(),rs$1(42,`td`),RC(43,`When true, renders the dropdown menu with a pointing arrow.`),Fu(),rs$1(44,`td`)(45,`div`,18),RC(46,` boolean `),Fu()(),rs$1(47,`td`)(48,`div`,19),RC(49,` false `),Fu()()(),rs$1(50,`tr`)(51,`td`),RC(52,`suiPointingDirection`),Fu(),rs$1(53,`td`),RC(54,`Sets where the pointing arrow sits. Use together with `),rs$1(55,`span`,10),RC(56,`suiPointing`),Fu(),RC(57,`. Allowed values are `),rs$1(58,`span`,10),RC(59,`top left`),Fu(),RC(60,` | `),rs$1(61,`span`,10),RC(62,`top right`),Fu(),RC(63,` | `),rs$1(64,`span`,10),RC(65,`left`),Fu(),RC(66,` | `),rs$1(67,`span`,10),RC(68,`right`),Fu(),RC(69,` | `),rs$1(70,`span`,10),RC(71,`bottom left`),Fu(),RC(72,` | `),rs$1(73,`span`,10),RC(74,`bottom right`),Fu(),RC(75,` | `),rs$1(76,`span`,10),RC(77,`null`),Fu()(),rs$1(78,`td`)(79,`div`,18),RC(80,` string `),Fu()(),rs$1(81,`td`)(82,`div`,19),RC(83,` null `),Fu()()(),rs$1(84,`tr`)(85,`td`),RC(86,`suiFluid`),Fu(),rs$1(87,`td`),RC(88,`When true, the dropdown takes the full width of its parent.`),Fu(),rs$1(89,`td`)(90,`div`,18),RC(91,` boolean `),Fu()(),rs$1(92,`td`)(93,`div`,19),RC(94,` false `),Fu()()(),rs$1(95,`tr`)(96,`td`),RC(97,`suiInline`),Fu(),rs$1(98,`td`),RC(99,`When true, the dropdown appears inline with surrounding content.`),Fu(),rs$1(100,`td`)(101,`div`,18),RC(102,` boolean `),Fu()(),rs$1(103,`td`)(104,`div`,19),RC(105,` false `),Fu()()(),rs$1(106,`tr`)(107,`td`),RC(108,`suiLoading`),Fu(),rs$1(109,`td`),RC(110,`When true, shows that the dropdown is loading data.`),Fu(),rs$1(111,`td`)(112,`div`,18),RC(113,` boolean `),Fu()(),rs$1(114,`td`)(115,`div`,19),RC(116,` false `),Fu()()(),rs$1(117,`tr`)(118,`td`),RC(119,`suiError`),Fu(),rs$1(120,`td`),RC(121,`When true, renders the dropdown in an error state.`),Fu(),rs$1(122,`td`)(123,`div`,18),RC(124,` boolean `),Fu()(),rs$1(125,`td`)(126,`div`,19),RC(127,` false `),Fu()()(),rs$1(128,`tr`)(129,`td`),RC(130,`disabled`),Fu(),rs$1(131,`td`),RC(132,`When true, the dropdown cannot be opened.`),Fu(),rs$1(133,`td`)(134,`div`,18),RC(135,` boolean `),Fu()(),rs$1(136,`td`)(137,`div`,19),RC(138,` false `),Fu()()(),rs$1(139,`tr`)(140,`td`),RC(141,`suiScrolling`),Fu(),rs$1(142,`td`),RC(143,`When true, applies the scrolling style to the dropdown. You can also set `),rs$1(144,`span`,10),RC(145,`suiScrolling`),Fu(),RC(146,` on the menu.`),Fu(),rs$1(147,`td`)(148,`div`,18),RC(149,` boolean `),Fu()(),rs$1(150,`td`)(151,`div`,19),RC(152,` false `),Fu()()(),rs$1(153,`tr`)(154,`td`),RC(155,`suiCompact`),Fu(),rs$1(156,`td`),RC(157,`When true, removes the minimum width of the dropdown.`),Fu(),rs$1(158,`td`)(159,`div`,18),RC(160,` boolean `),Fu()(),rs$1(161,`td`)(162,`div`,19),RC(163,` false `),Fu()()(),rs$1(164,`tr`)(165,`td`),RC(166,`suiFloating`),Fu(),rs$1(167,`td`),RC(168,`When true, the menu appears to float below the element.`),Fu(),rs$1(169,`td`)(170,`div`,18),RC(171,` boolean `),Fu()(),rs$1(172,`td`)(173,`div`,19),RC(174,` false `),Fu()()(),rs$1(175,`tr`)(176,`td`),RC(177,`suiSimple`),Fu(),rs$1(178,`td`),RC(179,`When true, the dropdown opens on hover using CSS only.`),Fu(),rs$1(180,`td`)(181,`div`,18),RC(182,` boolean `),Fu()(),rs$1(183,`td`)(184,`div`,19),RC(185,` false `),Fu()()()()(),rs$1(186,`h2`,2),RC(187,`suiDropdownMenu`),Fu(),rs$1(188,`p`),RC(189,`Selector: `),rs$1(190,`span`,10),RC(191,`[suiDropdownMenu]`),Fu(),RC(192,`. The menu of a dropdown or of a dropdown menu item (sub menu).`),Fu(),rs$1(193,`h4`,4),RC(194,`Properties`),Fu(),rs$1(195,`table`,17)(196,`thead`)(197,`tr`)(198,`th`),RC(199,`Property`),Fu(),rs$1(200,`th`),RC(201,`Description`),Fu(),rs$1(202,`th`),RC(203,`Type`),Fu(),rs$1(204,`th`),RC(205,`Default`),Fu()()(),rs$1(206,`tbody`)(207,`tr`)(208,`td`),RC(209,`suiDirection`),Fu(),rs$1(210,`td`),RC(211,`Sets the direction the menu opens. Allowed values are `),rs$1(212,`span`,10),RC(213,`left`),Fu(),RC(214,` | `),rs$1(215,`span`,10),RC(216,`right`),Fu(),RC(217,` | `),rs$1(218,`span`,10),RC(219,`null`),Fu()(),rs$1(220,`td`)(221,`div`,18),RC(222,` string `),Fu()(),rs$1(223,`td`)(224,`div`,19),RC(225,` null `),Fu()()(),rs$1(226,`tr`)(227,`td`),RC(228,`suiScrolling`),Fu(),rs$1(229,`td`),RC(230,`When true, the menu scrolls when it has many items.`),Fu(),rs$1(231,`td`)(232,`div`,18),RC(233,` boolean `),Fu()(),rs$1(234,`td`)(235,`div`,19),RC(236,` false `),Fu()()(),rs$1(237,`tr`)(238,`td`),RC(239,`suiIsOpen`),Fu(),rs$1(240,`td`),RC(241,`Sets whether the menu is open. This is managed by the parent dropdown or menu item but can be bound to if needed.`),Fu(),rs$1(242,`td`)(243,`div`,18),RC(244,` boolean `),Fu()(),rs$1(245,`td`)(246,`div`,19),RC(247,` false `),Fu()()()()(),rs$1(248,`h2`,2),RC(249,`suiDropdownMenuItem`),Fu(),rs$1(250,`p`),RC(251,`Selector: `),rs$1(252,`span`,10),RC(253,`[suiDropdownMenuItem]`),Fu(),RC(254,`. An item in a dropdown menu. If it contains a `),rs$1(255,`span`,10),RC(256,`suiDropdownMenu`),Fu(),RC(257,`, that sub menu opens while the item is hovered.`),Fu(),rs$1(258,`h4`,4),RC(259,`Properties`),Fu(),rs$1(260,`table`,17)(261,`thead`)(262,`tr`)(263,`th`),RC(264,`Property`),Fu(),rs$1(265,`th`),RC(266,`Description`),Fu(),rs$1(267,`th`),RC(268,`Type`),Fu(),rs$1(269,`th`),RC(270,`Default`),Fu()()(),rs$1(271,`tbody`)(272,`tr`)(273,`td`),RC(274,`suiDirection`),Fu(),rs$1(275,`td`),RC(276,`Sets the side the item’s sub menu icon appears on. Allowed values are `),rs$1(277,`span`,10),RC(278,`left`),Fu(),RC(279,` | `),rs$1(280,`span`,10),RC(281,`right`),Fu(),RC(282,` | `),rs$1(283,`span`,10),RC(284,`null`),Fu()(),rs$1(285,`td`)(286,`div`,18),RC(287,` string `),Fu()(),rs$1(288,`td`)(289,`div`,19),RC(290,` null `),Fu()()(),rs$1(291,`tr`)(292,`td`),RC(293,`disabled`),Fu(),rs$1(294,`td`),RC(295,`When true, the item does not allow user interaction.`),Fu(),rs$1(296,`td`)(297,`div`,18),RC(298,` boolean `),Fu()(),rs$1(299,`td`)(300,`div`,19),RC(301,` false `),Fu()()()()(),rs$1(302,`h2`,2),RC(303,`suiDropdownMenuHeader`),Fu(),rs$1(304,`p`),RC(305,`Selector: `),rs$1(306,`span`,10),RC(307,`[suiDropdownMenuHeader]`),Fu(),RC(308,`. A header that groups the items below it.`),Fu(),rs$1(309,`h4`,4),RC(310,`Properties`),Fu(),rs$1(311,`table`,17)(312,`thead`)(313,`tr`)(314,`th`),RC(315,`Property`),Fu(),rs$1(316,`th`),RC(317,`Description`),Fu(),rs$1(318,`th`),RC(319,`Type`),Fu(),rs$1(320,`th`),RC(321,`Default`),Fu()()(),Hh(322,`tbody`),rs$1(323,`tfoot`,20)(324,`tr`)(325,`th`,21)(326,`div`,22),RC(327,`No properties for this directive`),Fu()()()()(),rs$1(328,`h2`,2),RC(329,`suiDropdownMenuDivider`),Fu(),rs$1(330,`p`),RC(331,`Selector: `),rs$1(332,`span`,10),RC(333,`[suiDropdownMenuDivider]`),Fu(),RC(334,`. A divider that separates related items.`),Fu(),rs$1(335,`h4`,4),RC(336,`Properties`),Fu(),rs$1(337,`table`,17)(338,`thead`)(339,`tr`)(340,`th`),RC(341,`Property`),Fu(),rs$1(342,`th`),RC(343,`Description`),Fu(),rs$1(344,`th`),RC(345,`Type`),Fu(),rs$1(346,`th`),RC(347,`Default`),Fu()()(),Hh(348,`tbody`),rs$1(349,`tfoot`,20)(350,`tr`)(351,`th`,21)(352,`div`,22),RC(353,`No properties for this directive`),Fu()()()()()())}var Kl=(()=>{class n{constructor(o){this.snippetDropdown=ol,this.snippetInline=al,this.snippetPointing=sl,this.snippetFloating=rl,this.snippetSimple=ll,this.snippetHeader=dl,this.snippetDivider=ml,this.snippetIcon=pl,this.snippetDescription=ul,this.snippetLabel=cl,this.snippetMessage=hl,this.snippetFloated=fl,this.snippetInput=gl,this.snippetImage=Sl,this.snippetLoading=vl,this.snippetError=xl,this.snippetDisabled=bl,this.snippetScrolling=yl,this.snippetCompact=El,this.snippetFluid=Cl,this.snippetMenuDirection=_l,this.snippetMultipleLevels=Dl,this.snippetButtonGroup=wl,o.setTitle(`Dropdown | Ngx Semantic`)}static{this.ɵfac=function(a){return new(a||n)(Ce(tV))}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-dropdown`]],standalone:!1,decls:3,vars:2,consts:[[`header`,`Dropdown`,`subHeader`,`A dropdown allows a user to select a value from a series of options`],[4,`docPageContent`],[`sui-header`,``,`suiDividing`,``],[3,`templateCode`],[`sui-header`,``],[`sui-message`,``,`suiIcon`,``],[`sui-icon`,``,`suiIconType`,`info circle`],[`suiMessageContent`,``],[`routerLink`,`/modules/select`],[`docDemo`,``],[`sui-label`,``],[`routerLink`,`/elements/icon`],[`routerLink`,`/elements/label`],[`routerLink`,`/collections/messages`],[`routerLink`,`/elements/input`],[`routerLink`,`/elements/image`],[`routerLink`,`/elements/button`],[`sui-table`,``,`suiCelled`,``,`suiDefinition`,``],[`sui-label`,``,`suiColour`,`teal`],[`sui-label`,``,`suiColour`,`grey`],[1,`full-width`],[`colspan`,`4`],[2,`text-align`,`center`]],template:function(a,s){a&1&&(rs$1(0,`doc-page`,0),Lh$1(1,Af,230,23,`div`,1)(2,Ff,354,0,`div`,1),Fu()),a&2&&(HD(),Bh$1(`docPageContent`,`definition`),HD(),Bh$1(`docPageContent`,`api`))},dependencies:[Yt,wr$1,vr$1,Ri,Oi,fi,U$1,Ys$1,we,li,ai,Tl,Ml,Il,kl,Pl,Al,Fl,Vl,Bl,Ol,Ll,Hl,Rl,Wl,zl,Nl,jl,Ul,$l,Yl,Gl,Xl,Jl],encapsulation:2,changeDetection:1})}}return n})();var Zl=`<div sui-buttons
     suiSize="small">
  <button sui-button (click)="shape.flipLeft()"><i sui-icon suiIconType="left long arrow"></i> Left</button>
  <button sui-button (click)="shape.flipUp()"><i sui-icon suiIconType="up long arrow"></i> Up</button>
  <button sui-button (click)="shape.flipDown()"><i sui-icon suiIconType="down long arrow"></i> Down</button>
  <button sui-button (click)="shape.flipRight()"><i sui-icon suiIconType="right long arrow"></i> Right</button>
  <button sui-button (click)="shape.flipOver()">Over</button>
  <button sui-button (click)="shape.flipBack()">Back</button>
</div>
<div sui-divider suiHidden></div>
<sui-shape #shape="suiShape">
  <sui-shape-side>
    <div sui-segment>
      <img sui-image
           src="https://semantic-ui.com/images/avatar/large/steve.jpg">
      <h4 sui-header>
        Steve
        <div suiSubHeader>Steve is a creative professional</div>
      </h4>
    </div>
  </sui-shape-side>
  <sui-shape-side>
    <div sui-segment>
      <img sui-image
           src="https://semantic-ui.com/images/avatar/large/elliot.jpg">
      <h4 sui-header>
        Elliot
        <div suiSubHeader>Elliot is a sound engineer</div>
      </h4>
    </div>
  </sui-shape-side>
  <sui-shape-side>
    <div sui-segment>
      <img sui-image
           src="https://semantic-ui.com/images/avatar/large/stevie.jpg">
      <h4 sui-header>
        Stevie
        <div suiSubHeader>Stevie is a writer</div>
      </h4>
    </div>
  </sui-shape-side>
</sui-shape>
`;var ql=`<div sui-buttons
     suiSize="small">
  <button sui-button (click)="shape.flipLeft()"><i sui-icon suiIconType="left long arrow"></i> Left</button>
  <button sui-button (click)="shape.flipUp()"><i sui-icon suiIconType="up long arrow"></i> Up</button>
  <button sui-button (click)="shape.flipDown()"><i sui-icon suiIconType="down long arrow"></i> Down</button>
  <button sui-button (click)="shape.flipRight()"><i sui-icon suiIconType="right long arrow"></i> Right</button>
  <button sui-button (click)="shape.flipOver()">Over</button>
  <button sui-button (click)="shape.flipBack()">Back</button>
</div>
<div sui-divider suiHidden></div>
<sui-shape #shape="suiShape"
           suiCube>
  <sui-shape-side>
    <div class="content">
      <div class="center">1</div>
    </div>
  </sui-shape-side>
  <sui-shape-side>
    <div class="content">
      <div class="center">2</div>
    </div>
  </sui-shape-side>
  <sui-shape-side>
    <div class="content">
      <div class="center">3</div>
    </div>
  </sui-shape-side>
  <sui-shape-side>
    <div class="content">
      <div class="center">4</div>
    </div>
  </sui-shape-side>
  <sui-shape-side>
    <div class="content">
      <div class="center">5</div>
    </div>
  </sui-shape-side>
  <sui-shape-side>
    <div class="content">
      <div class="center">6</div>
    </div>
  </sui-shape-side>
</sui-shape>
`;var Ql=`<div sui-buttons
     suiSize="small">
  <button sui-button (click)="shape.flipLeft()"><i sui-icon suiIconType="left long arrow"></i> Left</button>
  <button sui-button (click)="shape.flipUp()"><i sui-icon suiIconType="up long arrow"></i> Up</button>
  <button sui-button (click)="shape.flipDown()"><i sui-icon suiIconType="down long arrow"></i> Down</button>
  <button sui-button (click)="shape.flipRight()"><i sui-icon suiIconType="right long arrow"></i> Right</button>
  <button sui-button (click)="shape.flipOver()">Over</button>
  <button sui-button (click)="shape.flipBack()">Back</button>
</div>
<div sui-divider suiHidden></div>
<sui-shape #shape="suiShape"
           suiText>
  <sui-shape-side>
    <h2 sui-header>Hello there!</h2>
  </sui-shape-side>
  <sui-shape-side>
    <h2 sui-header>Flip me</h2>
  </sui-shape-side>
  <sui-shape-side>
    <h2 sui-header>Shapes can hold text</h2>
  </sui-shape-side>
  <sui-shape-side>
    <h2 sui-header>Have a nice day</h2>
  </sui-shape-side>
</sui-shape>
`;var ed=`<div sui-buttons
     suiSize="small">
  <button sui-button (click)="shape.setNextSide('.first'); shape.flipUp()">First</button>
  <button sui-button (click)="shape.setNextSide('.second'); shape.flipUp()">Second</button>
  <button sui-button (click)="shape.setNextSide('.third'); shape.flipUp()">Third</button>
</div>
<div sui-divider suiHidden></div>
<sui-shape #shape="suiShape"
           suiText>
  <sui-shape-side class="first">
    <h2 sui-header>First side</h2>
  </sui-shape-side>
  <sui-shape-side class="second">
    <h2 sui-header>Second side</h2>
  </sui-shape-side>
  <sui-shape-side class="third">
    <h2 sui-header>Third side</h2>
  </sui-shape-side>
</sui-shape>
`;var td=`<button sui-button
        suiSize="small"
        (click)="shape.flipRight()">Flip Right</button>
<div sui-divider suiHidden></div>
<sui-shape #shape="suiShape"
           suiText
           suiWidth="next"
           [suiDuration]="1500">
  <sui-shape-side>
    <h2 sui-header>Short</h2>
  </sui-shape-side>
  <sui-shape-side>
    <h2 sui-header>A much longer side of text</h2>
  </sui-shape-side>
</sui-shape>
`;var kt=(()=>{class n{constructor(){this.element=g(Ie),this.styleActive=!1,this.styleHidden=!1,this.styleAnimating=!1,this.inlineStyles={},this.sideClass=!0}get nativeElement(){return this.element.nativeElement}clearInlineStyles(){this.inlineStyles={}}static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=(function(){return wI({type:n,selectors:[[`sui-shape-side`]],hostVars:10,hostBindings:function(s,u){s&2&&(IC(u.inlineStyles),po$1(`active`,u.styleActive)(`hidden`,u.styleHidden)(`animating`,u.styleAnimating)(`side`,u.sideClass))},exportAs:[`suiShapeSide`],ngContentSelectors:[`*`],decls:1,vars:0,template:function(s,u){s&1&&(rC(),oC(0))},encapsulation:2,changeDetection:1})})()}}return n})();function Ye(n){let l=n.getBoundingClientRect(),o=getComputedStyle(n);return l.height+parseFloat(o.marginTop)+parseFloat(o.marginBottom)}function ve(n){let l=n.getBoundingClientRect(),o=getComputedStyle(n);return l.width+parseFloat(o.marginLeft)+parseFloat(o.marginRight)}function Rf(){let n=document.createElement(`div`),l={transition:`transitionend`,OTransition:`oTransitionEnd`,MozTransition:`transitionend`,WebkitTransition:`webkitTransitionEnd`};for(let o of Object.keys(l))if(n.style[o]!==void 0)return l[o];return`transitionend`}var Pt=(()=>{class n{constructor(){this.cdr=g(Ng),this.zone=g(U),this.suiDuration=null,this.suiWidth=`initial`,this.suiHeight=`initial`,this.suiJitter=0,this.suiAllowRepeats=!1,this.suiCube=!1,this.suiText=!1,this.suiBeforeChange=new tt,this.suiOnChange=new tt,this.animating=!1,this.shapeInlineStyle={},this.sidesInlineStyle={},this.transitionEnd=Rf(),this.activeSide=null,this.nextSide=null,this.manualNextIndex=null,this.queue=[],this.sidesChangeSub=null}ngAfterContentInit(){this.ensureFirstSideActive(),this.setDefaultSide(),this.applyDurationToSides(),this.sidesChangeSub=this.sideList.changes.subscribe(()=>{this.ensureFirstSideActive(),this.setDefaultSide(),this.applyDurationToSides(),this.cdr.markForCheck()})}ngOnDestroy(){this.sidesChangeSub?.unsubscribe()}flipUp(){this.runFlip(`flip up`,()=>{this.setStageSize(),this.stageAbove(),this.animate(this.getTransformUp())})}flipDown(){this.runFlip(`flip down`,()=>{this.setStageSize(),this.stageBelow(),this.animate(this.getTransformDown())})}flipLeft(){this.runFlip(`flip left`,()=>{this.setStageSize(),this.stageLeft(),this.animate(this.getTransformLeft())})}flipRight(){this.runFlip(`flip right`,()=>{this.setStageSize(),this.stageRight(),this.animate(this.getTransformRight())})}flipOver(){this.runFlip(`flip over`,()=>{this.setStageSize(),this.stageBehind(),this.animate(this.getTransformOver())})}flipBack(){this.runFlip(`flip back`,()=>{this.setStageSize(),this.stageBehind(),this.animate(this.getTransformBack())})}setNextSide(o){let a=this.sideList.toArray(),s=a.filter(u=>u.nativeElement.matches(o));if(s.length===0){this.setDefaultSide();return}this.nextSide=s[0],this.manualNextIndex=a.indexOf(this.nextSide)}isAnimating(){return this.animating}reset(){this.animating=!1,this.shapeInlineStyle={},this.sidesInlineStyle={};for(let o of this.sideList.toArray())o.styleHidden=!1,o.styleAnimating=!1,o.clearInlineStyles();this.cdr.markForCheck()}repaint(){let o=this.sidesEl?.nativeElement;o&&o.offsetWidth}refresh(){this.setDefaultSide()}flip(o){switch(o){case`flip up`:this.flipUp();break;case`flip down`:this.flipDown();break;case`flip left`:this.flipLeft();break;case`flip right`:this.flipRight();break;case`flip over`:this.flipOver();break;case`flip back`:this.flipBack()}}runFlip(o,a){this.sideList.length<2||(this.setDefaultSide(),this.activeSide&&this.nextSide&&(this.isComplete()&&!this.animating&&!this.suiAllowRepeats||(this.animating?this.queue.push(o):a())))}isComplete(){return this.activeSide!==null&&this.nextSide!==null&&this.activeSide===this.nextSide}ensureFirstSideActive(){let o=this.sideList.toArray();o.length!==0&&(o.some(a=>a.styleActive)||(o[0].styleActive=!0))}setDefaultSide(){let o=this.sideList.toArray();if(o.length===0){this.activeSide=null,this.nextSide=null;return}let a=o.findIndex(s=>s.styleActive);if(this.activeSide=a>=0?o[a]:o[0],this.manualNextIndex!==null&&this.manualNextIndex>=0&&this.manualNextIndex<o.length)this.nextSide=o[this.manualNextIndex];else{let s=o.indexOf(this.activeSide);this.nextSide=s<o.length-1?o[s+1]:o[0]}}applyDurationToSides(){if(this.suiDuration===null||this.suiDuration===void 0)return;let o=`${this.suiDuration}ms`,a={transitionDuration:o,WebkitTransitionDuration:o,MozTransitionDuration:o,OTransitionDuration:o};this.sidesInlineStyle=w(w({},this.sidesInlineStyle),a);for(let s of this.sideList.toArray())s.inlineStyles=w(w({},s.inlineStyles),a)}setStageSize(){if(!this.activeSide||!this.nextSide)return;let o=this.shapeEl.nativeElement,a=this.suiWidth,s=this.suiHeight,u,p;a===`next`?u=ve(this.nextSide.nativeElement):a===`initial`?u=o.offsetWidth:u=a,s===`next`?p=Ye(this.nextSide.nativeElement):s===`initial`?p=o.offsetHeight:p=s,this.shapeInlineStyle=x$1(w({},this.shapeInlineStyle),{width:`${u+this.suiJitter}px`,height:`${p+this.suiJitter}px`})}animate(o){if(!this.activeSide||!this.nextSide)return;let a=this.activeSide,s=this.nextSide;this.suiBeforeChange.emit(s);let u=this.sidesEl.nativeElement,p=g=>{if(g.target!==u){u.addEventListener(this.transitionEnd,p,{once:!0});return}this.zone.run(()=>{this.finishAnimation()})};setTimeout(()=>{this.zone.run(()=>{this.animating=!0,u.addEventListener(this.transitionEnd,p,{once:!0}),this.sidesInlineStyle=w(w({},this.sidesInlineStyle),o),a.styleHidden=!0,this.cdr.markForCheck()})})}finishAnimation(){this.reset(),this.setActive(),this.processQueue(),this.cdr.markForCheck()}setActive(){let o=this.sideList.toArray();if(this.nextSide){for(let a of o)a.styleActive=!1;this.nextSide.styleActive=!0,this.suiOnChange.emit(this.nextSide),this.manualNextIndex=null,this.setDefaultSide()}}processQueue(){let o=this.queue.shift();o&&this.flip(o)}getTransformUp(){let o=this.activeSide.nativeElement,a=this.nextSide.nativeElement;return{transform:`translateY(${-(Ye(o)-Ye(a))/2}px) translateZ(${-Ye(o)/2}px) rotateX(-90deg)`}}getTransformDown(){let o=this.activeSide.nativeElement,a=this.nextSide.nativeElement;return{transform:`translateY(${-(Ye(o)-Ye(a))/2}px) translateZ(${-Ye(o)/2}px) rotateX(90deg)`}}getTransformLeft(){let o=this.activeSide.nativeElement,a=this.nextSide.nativeElement;return{transform:`translateX(${-(ve(o)-ve(a))/2}px) translateZ(${-ve(o)/2}px) rotateY(90deg)`}}getTransformRight(){let o=this.activeSide.nativeElement,a=this.nextSide.nativeElement;return{transform:`translateX(${-(ve(o)-ve(a))/2}px) translateZ(${-ve(o)/2}px) rotateY(-90deg)`}}getTransformOver(){let o=this.activeSide.nativeElement,a=this.nextSide.nativeElement;return{transform:`translateX(${-(ve(o)-ve(a))/2}px) rotateY(180deg)`}}getTransformBack(){let o=this.activeSide.nativeElement,a=this.nextSide.nativeElement;return{transform:`translateX(${-(ve(o)-ve(a))/2}px) rotateY(-180deg)`}}stageAbove(){let o=this.activeSide,a=this.nextSide,s=Ye(o.nativeElement),u=Ye(a.nativeElement),p=(s-u)/2,g=u/2,L=s/2;this.sidesInlineStyle=x$1(w({},this.sidesInlineStyle),{transform:`translateZ(-${g}px)`}),o.inlineStyles=x$1(w({},o.inlineStyles),{transform:`rotateY(0deg) translateZ(${g}px)`}),a.styleAnimating=!0,a.inlineStyles=x$1(w({},a.inlineStyles),{top:`${p}px`,transform:`rotateX(90deg) translateZ(${L}px)`})}stageBelow(){let o=this.activeSide,a=this.nextSide,s=Ye(o.nativeElement),u=Ye(a.nativeElement),p=(s-u)/2,g=u/2,L=s/2;this.sidesInlineStyle=x$1(w({},this.sidesInlineStyle),{transform:`translateZ(-${g}px)`}),o.inlineStyles=x$1(w({},o.inlineStyles),{transform:`rotateY(0deg) translateZ(${g}px)`}),a.styleAnimating=!0,a.inlineStyles=x$1(w({},a.inlineStyles),{top:`${p}px`,transform:`rotateX(-90deg) translateZ(${L}px)`})}stageLeft(){let o=this.activeSide,a=this.nextSide,s=ve(o.nativeElement),u=ve(a.nativeElement),p=(s-u)/2,g=u/2,L=s/2;this.sidesInlineStyle=x$1(w({},this.sidesInlineStyle),{transform:`translateZ(-${g}px)`}),o.inlineStyles=x$1(w({},o.inlineStyles),{transform:`rotateY(0deg) translateZ(${g}px)`}),a.styleAnimating=!0,a.inlineStyles=x$1(w({},a.inlineStyles),{left:`${p}px`,transform:`rotateY(-90deg) translateZ(${L}px)`})}stageRight(){let o=this.activeSide,a=this.nextSide,s=ve(o.nativeElement),u=ve(a.nativeElement),p=(s-u)/2,g=u/2,L=s/2;this.sidesInlineStyle=x$1(w({},this.sidesInlineStyle),{transform:`translateZ(-${g}px)`}),o.inlineStyles=x$1(w({},o.inlineStyles),{transform:`rotateY(0deg) translateZ(${g}px)`}),a.styleAnimating=!0,a.inlineStyles=x$1(w({},a.inlineStyles),{left:`${p}px`,transform:`rotateY(90deg) translateZ(${L}px)`})}stageBehind(){let o=this.activeSide,a=this.nextSide,p=(ve(o.nativeElement)-ve(a.nativeElement))/2;o.inlineStyles=x$1(w({},o.inlineStyles),{transform:`rotateY(0deg)`}),a.styleAnimating=!0,a.inlineStyles=x$1(w({},a.inlineStyles),{left:`${p}px`,transform:`rotateY(-180deg)`})}static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=(function(){let o=[`shapeEl`],a=[`sidesEl`];return wI({type:n,selectors:[[`sui-shape`]],contentQueries:function(p,g,L){if(p&1&&Yh(L,kt,4),p&2){let ae;sC(ae=aC())&&(g.sideList=ae)}},viewQuery:function(p,g){if(p&1&&Qh(o,7)(a,7),p&2){let L;sC(L=aC())&&(g.shapeEl=L.first),sC(L=aC())&&(g.sidesEl=L.first)}},inputs:{suiDuration:`suiDuration`,suiWidth:`suiWidth`,suiHeight:`suiHeight`,suiJitter:`suiJitter`,suiAllowRepeats:`suiAllowRepeats`,suiCube:`suiCube`,suiText:`suiText`},outputs:{suiBeforeChange:`suiBeforeChange`,suiOnChange:`suiOnChange`},exportAs:[`suiShape`],ngContentSelectors:[`*`],decls:5,vars:8,consts:[[`shapeEl`,``],[`sidesEl`,``],[1,`ui`,`shape`,3,`ngStyle`],[1,`sides`,3,`ngStyle`]],template:function(p,g){p&1&&(rC(),rs$1(0,`div`,2,0)(2,`div`,3,1),oC(4),Fu()()),p&2&&(po$1(`animating`,g.animating)(`cube`,g.suiCube)(`text`,g.suiText),Bh$1(`ngStyle`,g.shapeInlineStyle),HD(2),Bh$1(`ngStyle`,g.sidesInlineStyle))},dependencies:[rl$1,Rw],encapsulation:2,changeDetection:1})})()}}return KT([ve$1()],n.prototype,`suiAllowRepeats`,void 0),KT([ve$1()],n.prototype,`suiCube`,void 0),KT([ve$1()],n.prototype,`suiText`,void 0),n})();var id=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵmod=Cn({type:n})}static{this.ɵinj=bt({imports:[rl$1,Pt]})}}return n})();var nd=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-shape-shape-example`]],standalone:!1,decls:41,vars:0,consts:[[`shape`,`suiShape`],[`sui-buttons`,``,`suiSize`,`small`],[`sui-button`,``,3,`click`],[`sui-icon`,``,`suiIconType`,`left long arrow`],[`sui-icon`,``,`suiIconType`,`up long arrow`],[`sui-icon`,``,`suiIconType`,`down long arrow`],[`sui-icon`,``,`suiIconType`,`right long arrow`],[`sui-divider`,``,`suiHidden`,``],[`sui-segment`,``],[`sui-image`,``,`src`,`https://semantic-ui.com/images/avatar/large/steve.jpg`],[`sui-header`,``],[`suiSubHeader`,``],[`sui-image`,``,`src`,`https://semantic-ui.com/images/avatar/large/elliot.jpg`],[`sui-image`,``,`src`,`https://semantic-ui.com/images/avatar/large/stevie.jpg`]],template:function(a,s){if(a&1){let u=eC();rs$1(0,`div`,1)(1,`button`,2),Wh(`click`,function(){Ld$1(u);let g=cC(19);return kd$1(g.flipLeft())}),Hh(2,`i`,3),RC(3,` Left`),Fu(),rs$1(4,`button`,2),Wh(`click`,function(){Ld$1(u);let g=cC(19);return kd$1(g.flipUp())}),Hh(5,`i`,4),RC(6,` Up`),Fu(),rs$1(7,`button`,2),Wh(`click`,function(){Ld$1(u);let g=cC(19);return kd$1(g.flipDown())}),Hh(8,`i`,5),RC(9,` Down`),Fu(),rs$1(10,`button`,2),Wh(`click`,function(){Ld$1(u);let g=cC(19);return kd$1(g.flipRight())}),Hh(11,`i`,6),RC(12,` Right`),Fu(),rs$1(13,`button`,2),Wh(`click`,function(){Ld$1(u);let g=cC(19);return kd$1(g.flipOver())}),RC(14,`Over`),Fu(),rs$1(15,`button`,2),Wh(`click`,function(){Ld$1(u);let g=cC(19);return kd$1(g.flipBack())}),RC(16,`Back`),Fu()(),Hh(17,`div`,7),rs$1(18,`sui-shape`,null,0)(20,`sui-shape-side`)(21,`div`,8),Hh(22,`img`,9),rs$1(23,`h4`,10),RC(24,` Steve `),rs$1(25,`div`,11),RC(26,`Steve is a creative professional`),Fu()()()(),rs$1(27,`sui-shape-side`)(28,`div`,8),Hh(29,`img`,12),rs$1(30,`h4`,10),RC(31,` Elliot `),rs$1(32,`div`,11),RC(33,`Elliot is a sound engineer`),Fu()()()(),rs$1(34,`sui-shape-side`)(35,`div`,8),Hh(36,`img`,13),rs$1(37,`h4`,10),RC(38,` Stevie `),rs$1(39,`div`,11),RC(40,`Stevie is a writer`),Fu()()()()()}},dependencies:[Ys$1,Zs$1,Ii,Di$1,we,_i$1,z,ze,Pt,kt],encapsulation:2,changeDetection:1})}}return n})();var od=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-shape-cube-example`]],standalone:!1,decls:44,vars:0,consts:[[`shape`,`suiShape`],[`sui-buttons`,``,`suiSize`,`small`],[`sui-button`,``,3,`click`],[`sui-icon`,``,`suiIconType`,`left long arrow`],[`sui-icon`,``,`suiIconType`,`up long arrow`],[`sui-icon`,``,`suiIconType`,`down long arrow`],[`sui-icon`,``,`suiIconType`,`right long arrow`],[`sui-divider`,``,`suiHidden`,``],[`suiCube`,``],[1,`content`],[1,`center`]],template:function(a,s){if(a&1){let u=eC();rs$1(0,`div`,1)(1,`button`,2),Wh(`click`,function(){Ld$1(u);let g=cC(19);return kd$1(g.flipLeft())}),Hh(2,`i`,3),RC(3,` Left`),Fu(),rs$1(4,`button`,2),Wh(`click`,function(){Ld$1(u);let g=cC(19);return kd$1(g.flipUp())}),Hh(5,`i`,4),RC(6,` Up`),Fu(),rs$1(7,`button`,2),Wh(`click`,function(){Ld$1(u);let g=cC(19);return kd$1(g.flipDown())}),Hh(8,`i`,5),RC(9,` Down`),Fu(),rs$1(10,`button`,2),Wh(`click`,function(){Ld$1(u);let g=cC(19);return kd$1(g.flipRight())}),Hh(11,`i`,6),RC(12,` Right`),Fu(),rs$1(13,`button`,2),Wh(`click`,function(){Ld$1(u);let g=cC(19);return kd$1(g.flipOver())}),RC(14,`Over`),Fu(),rs$1(15,`button`,2),Wh(`click`,function(){Ld$1(u);let g=cC(19);return kd$1(g.flipBack())}),RC(16,`Back`),Fu()(),Hh(17,`div`,7),rs$1(18,`sui-shape`,8,0)(20,`sui-shape-side`)(21,`div`,9)(22,`div`,10),RC(23,`1`),Fu()()(),rs$1(24,`sui-shape-side`)(25,`div`,9)(26,`div`,10),RC(27,`2`),Fu()()(),rs$1(28,`sui-shape-side`)(29,`div`,9)(30,`div`,10),RC(31,`3`),Fu()()(),rs$1(32,`sui-shape-side`)(33,`div`,9)(34,`div`,10),RC(35,`4`),Fu()()(),rs$1(36,`sui-shape-side`)(37,`div`,9)(38,`div`,10),RC(39,`5`),Fu()()(),rs$1(40,`sui-shape-side`)(41,`div`,9)(42,`div`,10),RC(43,`6`),Fu()()()()}},dependencies:[Ii,Di$1,we,_i$1,Pt,kt],encapsulation:2,changeDetection:1})}}return n})();var ad=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-shape-text-example`]],standalone:!1,decls:32,vars:0,consts:[[`shape`,`suiShape`],[`sui-buttons`,``,`suiSize`,`small`],[`sui-button`,``,3,`click`],[`sui-icon`,``,`suiIconType`,`left long arrow`],[`sui-icon`,``,`suiIconType`,`up long arrow`],[`sui-icon`,``,`suiIconType`,`down long arrow`],[`sui-icon`,``,`suiIconType`,`right long arrow`],[`sui-divider`,``,`suiHidden`,``],[`suiText`,``],[`sui-header`,``]],template:function(a,s){if(a&1){let u=eC();rs$1(0,`div`,1)(1,`button`,2),Wh(`click`,function(){Ld$1(u);let g=cC(19);return kd$1(g.flipLeft())}),Hh(2,`i`,3),RC(3,` Left`),Fu(),rs$1(4,`button`,2),Wh(`click`,function(){Ld$1(u);let g=cC(19);return kd$1(g.flipUp())}),Hh(5,`i`,4),RC(6,` Up`),Fu(),rs$1(7,`button`,2),Wh(`click`,function(){Ld$1(u);let g=cC(19);return kd$1(g.flipDown())}),Hh(8,`i`,5),RC(9,` Down`),Fu(),rs$1(10,`button`,2),Wh(`click`,function(){Ld$1(u);let g=cC(19);return kd$1(g.flipRight())}),Hh(11,`i`,6),RC(12,` Right`),Fu(),rs$1(13,`button`,2),Wh(`click`,function(){Ld$1(u);let g=cC(19);return kd$1(g.flipOver())}),RC(14,`Over`),Fu(),rs$1(15,`button`,2),Wh(`click`,function(){Ld$1(u);let g=cC(19);return kd$1(g.flipBack())}),RC(16,`Back`),Fu()(),Hh(17,`div`,7),rs$1(18,`sui-shape`,8,0)(20,`sui-shape-side`)(21,`h2`,9),RC(22,`Hello there!`),Fu()(),rs$1(23,`sui-shape-side`)(24,`h2`,9),RC(25,`Flip me`),Fu()(),rs$1(26,`sui-shape-side`)(27,`h2`,9),RC(28,`Shapes can hold text`),Fu()(),rs$1(29,`sui-shape-side`)(30,`h2`,9),RC(31,`Have a nice day`),Fu()()()}},dependencies:[Ys$1,Ii,Di$1,we,_i$1,Pt,kt],encapsulation:2,changeDetection:1})}}return n})();var sd=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-shape-next-side-example`]],standalone:!1,decls:19,vars:0,consts:[[`shape`,`suiShape`],[`sui-buttons`,``,`suiSize`,`small`],[`sui-button`,``,3,`click`],[`sui-divider`,``,`suiHidden`,``],[`suiText`,``],[1,`first`],[`sui-header`,``],[1,`second`],[1,`third`]],template:function(a,s){if(a&1){let u=eC();rs$1(0,`div`,1)(1,`button`,2),Wh(`click`,function(){Ld$1(u);let g=cC(9);return g.setNextSide(`.first`),kd$1(g.flipUp())}),RC(2,`First`),Fu(),rs$1(3,`button`,2),Wh(`click`,function(){Ld$1(u);let g=cC(9);return g.setNextSide(`.second`),kd$1(g.flipUp())}),RC(4,`Second`),Fu(),rs$1(5,`button`,2),Wh(`click`,function(){Ld$1(u);let g=cC(9);return g.setNextSide(`.third`),kd$1(g.flipUp())}),RC(6,`Third`),Fu()(),Hh(7,`div`,3),rs$1(8,`sui-shape`,4,0)(10,`sui-shape-side`,5)(11,`h2`,6),RC(12,`First side`),Fu()(),rs$1(13,`sui-shape-side`,7)(14,`h2`,6),RC(15,`Second side`),Fu()(),rs$1(16,`sui-shape-side`,8)(17,`h2`,6),RC(18,`Third side`),Fu()()()}},dependencies:[Ys$1,Ii,Di$1,_i$1,Pt,kt],encapsulation:2,changeDetection:1})}}return n})();var rd=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-shape-settings-example`]],standalone:!1,decls:11,vars:1,consts:[[`shape`,`suiShape`],[`sui-button`,``,`suiSize`,`small`,3,`click`],[`sui-divider`,``,`suiHidden`,``],[`suiText`,``,`suiWidth`,`next`,3,`suiDuration`],[`sui-header`,``]],template:function(a,s){if(a&1){let u=eC();rs$1(0,`button`,1),Wh(`click`,function(){Ld$1(u);let g=cC(4);return kd$1(g.flipRight())}),RC(1,`Flip Right`),Fu(),Hh(2,`div`,2),rs$1(3,`sui-shape`,3,0)(5,`sui-shape-side`)(6,`h2`,4),RC(7,`Short`),Fu()(),rs$1(8,`sui-shape-side`)(9,`h2`,4),RC(10,`A much longer side of text`),Fu()()()}a&2&&(HD(3),Bh$1(`suiDuration`,1500))},dependencies:[Ys$1,Ii,_i$1,Pt,kt],encapsulation:2,changeDetection:1})}}return n})();function Nf(n,l){n&1&&(rs$1(0,`div`,7),Hh(1,`doc-shape-shape-example`),Fu())}function jf(n,l){n&1&&(rs$1(0,`div`,7),Hh(1,`doc-shape-cube-example`),Fu())}function Uf(n,l){n&1&&(rs$1(0,`div`,7),Hh(1,`doc-shape-text-example`),Fu())}function $f(n,l){n&1&&(rs$1(0,`div`,7),Hh(1,`doc-shape-next-side-example`),Fu())}function Yf(n,l){n&1&&(rs$1(0,`div`,7),Hh(1,`doc-shape-settings-example`),Fu())}function Gf(n,l){if(n&1&&(rs$1(0,`div`)(1,`h2`,2),RC(2,`Types`),Fu(),rs$1(3,`doc-code-sample`,3)(4,`h3`,4),RC(5,`Shape`),Fu(),rs$1(6,`p`),RC(7,`A shape can contain any content on each of its sides`),Fu(),rs$1(8,`div`,5),RC(9,` Get a reference to the shape with `),rs$1(10,`code`),RC(11,`#shape="suiShape"`),Fu(),RC(12,` to call its flip methods. `),Fu(),Lh$1(13,Nf,2,0,`ng-template`,6),Fu(),rs$1(14,`doc-code-sample`,3)(15,`h3`,4),RC(16,`Cube`),Fu(),rs$1(17,`p`),RC(18,`A shape can be the size of a cube`),Fu(),Lh$1(19,jf,2,0,`ng-template`,6),Fu(),rs$1(20,`doc-code-sample`,3)(21,`h3`,4),RC(22,`Text`),Fu(),rs$1(23,`p`),RC(24,`A shape can be formatted for text content`),Fu(),Lh$1(25,Uf,2,0,`ng-template`,6),Fu(),Hh(26,`br`),rs$1(27,`h2`,2),RC(28,`Content`),Fu(),rs$1(29,`doc-code-sample`,3)(30,`h3`,4),RC(31,`Side`),Fu(),rs$1(32,`p`),RC(33,`A shape displays one side at a time; you can choose the next side before flipping`),Fu(),rs$1(34,`div`,5)(35,`code`),RC(36,`setNextSide`),Fu(),RC(37,` takes a CSS selector that is matched against each side. `),Fu(),Lh$1(38,$f,2,0,`ng-template`,6),Fu(),Hh(39,`br`),rs$1(40,`h2`,2),RC(41,`Settings`),Fu(),rs$1(42,`doc-code-sample`,3)(43,`h3`,4),RC(44,`Duration and Size`),Fu(),rs$1(45,`p`),RC(46,`A shape can change its animation duration, and resize to fit the next side while animating`),Fu(),Lh$1(47,Yf,2,0,`ng-template`,6),Fu()()),n&2){let o=tC();HD(3),Bh$1(`templateCode`,o.snippetShape),HD(11),Bh$1(`templateCode`,o.snippetCube),HD(6),Bh$1(`templateCode`,o.snippetText),HD(9),Bh$1(`templateCode`,o.snippetNextSide),HD(13),Bh$1(`templateCode`,o.snippetSettings)}}function Xf(n,l){n&1&&(rs$1(0,`div`)(1,`h2`,2),RC(2,`sui-shape`),Fu(),rs$1(3,`h4`,4),RC(4,`Properties`),Fu(),rs$1(5,`table`,8)(6,`thead`)(7,`tr`)(8,`th`),RC(9,`Property`),Fu(),rs$1(10,`th`),RC(11,`Description`),Fu(),rs$1(12,`th`),RC(13,`Type`),Fu(),rs$1(14,`th`),RC(15,`Default`),Fu()()(),rs$1(16,`tbody`)(17,`tr`)(18,`td`),RC(19,` suiCube `),Fu(),rs$1(20,`td`),RC(21,` Format the shape as a cube `),Fu(),rs$1(22,`td`)(23,`div`,9),RC(24,` boolean `),Fu()(),rs$1(25,`td`)(26,`div`,10),RC(27,` false `),Fu()()(),rs$1(28,`tr`)(29,`td`),RC(30,` suiText `),Fu(),rs$1(31,`td`),RC(32,` Format the shape for text content `),Fu(),rs$1(33,`td`)(34,`div`,9),RC(35,` boolean `),Fu()(),rs$1(36,`td`)(37,`div`,10),RC(38,` false `),Fu()()(),rs$1(39,`tr`)(40,`td`),RC(41,` suiDuration `),Fu(),rs$1(42,`td`),RC(43,` Animation duration in milliseconds. Uses the Semantic UI CSS duration when not set `),Fu(),rs$1(44,`td`)(45,`div`,9),RC(46,` number `),Fu()(),rs$1(47,`td`)(48,`div`,10),RC(49,` null `),Fu()()(),rs$1(50,`tr`)(51,`td`),RC(52,` suiWidth `),Fu(),rs$1(53,`td`),RC(54,` Width of the shape while animating: the initial width, the next side's width or a pixel value. Allowed values are `),rs$1(55,`span`,11),RC(56,`'initial'`),Fu(),RC(57,` | `),rs$1(58,`span`,11),RC(59,`'next'`),Fu(),RC(60,` | `),rs$1(61,`span`,11),RC(62,`number`),Fu()(),rs$1(63,`td`)(64,`div`,9),RC(65,` string | number `),Fu()(),rs$1(66,`td`)(67,`div`,10),RC(68,` 'initial' `),Fu()()(),rs$1(69,`tr`)(70,`td`),RC(71,` suiHeight `),Fu(),rs$1(72,`td`),RC(73,` Height of the shape while animating: the initial height, the next side's height or a pixel value. Allowed values are `),rs$1(74,`span`,11),RC(75,`'initial'`),Fu(),RC(76,` | `),rs$1(77,`span`,11),RC(78,`'next'`),Fu(),RC(79,` | `),rs$1(80,`span`,11),RC(81,`number`),Fu()(),rs$1(82,`td`)(83,`div`,9),RC(84,` string | number `),Fu()(),rs$1(85,`td`)(86,`div`,10),RC(87,` 'initial' `),Fu()()(),rs$1(88,`tr`)(89,`td`),RC(90,` suiJitter `),Fu(),rs$1(91,`td`),RC(92,` Pixels added to the stage size to avoid rounding issues `),Fu(),rs$1(93,`td`)(94,`div`,9),RC(95,` number `),Fu()(),rs$1(96,`td`)(97,`div`,10),RC(98,` 0 `),Fu()()(),rs$1(99,`tr`)(100,`td`),RC(101,` suiAllowRepeats `),Fu(),rs$1(102,`td`),RC(103,` Allow flipping to the side that is already visible `),Fu(),rs$1(104,`td`)(105,`div`,9),RC(106,` boolean `),Fu()(),rs$1(107,`td`)(108,`div`,10),RC(109,` false `),Fu()()()()(),rs$1(110,`h4`,4),RC(111,`Events`),Fu(),rs$1(112,`table`,8)(113,`thead`)(114,`tr`)(115,`th`),RC(116,`Event`),Fu(),rs$1(117,`th`),RC(118,`Description`),Fu(),rs$1(119,`th`),RC(120,`Type`),Fu()()(),rs$1(121,`tbody`)(122,`tr`)(123,`td`),RC(124,` suiBeforeChange `),Fu(),rs$1(125,`td`),RC(126,` Emitted with the next side before the shape starts animating `),Fu(),rs$1(127,`td`)(128,`div`,9),RC(129,` EventEmitter<SuiShapeSideComponent> `),Fu()()(),rs$1(130,`tr`)(131,`td`),RC(132,` suiOnChange `),Fu(),rs$1(133,`td`),RC(134,` Emitted with the new active side once the animation completes `),Fu(),rs$1(135,`td`)(136,`div`,9),RC(137,` EventEmitter<SuiShapeSideComponent> `),Fu()()()()(),rs$1(138,`h4`,4),RC(139,`Methods`),Fu(),rs$1(140,`table`,8)(141,`thead`)(142,`tr`)(143,`th`),RC(144,`Method`),Fu(),rs$1(145,`th`),RC(146,`Description`),Fu()()(),rs$1(147,`tbody`)(148,`tr`)(149,`td`),RC(150,` flipUp() `),Fu(),rs$1(151,`td`),RC(152,` Flips the shape upward `),Fu()(),rs$1(153,`tr`)(154,`td`),RC(155,` flipDown() `),Fu(),rs$1(156,`td`),RC(157,` Flips the shape downward `),Fu()(),rs$1(158,`tr`)(159,`td`),RC(160,` flipLeft() `),Fu(),rs$1(161,`td`),RC(162,` Flips the shape to the left `),Fu()(),rs$1(163,`tr`)(164,`td`),RC(165,` flipRight() `),Fu(),rs$1(166,`td`),RC(167,` Flips the shape to the right `),Fu()(),rs$1(168,`tr`)(169,`td`),RC(170,` flipOver() `),Fu(),rs$1(171,`td`),RC(172,` Flips the shape over clock-wise `),Fu()(),rs$1(173,`tr`)(174,`td`),RC(175,` flipBack() `),Fu(),rs$1(176,`td`),RC(177,` Flips the shape back counter-clockwise `),Fu()(),rs$1(178,`tr`)(179,`td`),RC(180,` flip(behavior) `),Fu(),rs$1(181,`td`),RC(182,` Runs a named flip such as `),rs$1(183,`code`),RC(184,`'flip up'`),Fu()()(),rs$1(185,`tr`)(186,`td`),RC(187,` setNextSide(selector) `),Fu(),rs$1(188,`td`),RC(189,` Sets the side to show on the next flip `),Fu()(),rs$1(190,`tr`)(191,`td`),RC(192,` isAnimating() `),Fu(),rs$1(193,`td`),RC(194,` Returns whether the shape is animating `),Fu()(),rs$1(195,`tr`)(196,`td`),RC(197,` reset() `),Fu(),rs$1(198,`td`),RC(199,` Removes all inline animation styles `),Fu()(),rs$1(200,`tr`)(201,`td`),RC(202,` repaint() `),Fu(),rs$1(203,`td`),RC(204,` Forces the browser to repaint the shape `),Fu()(),rs$1(205,`tr`)(206,`td`),RC(207,` refresh() `),Fu(),rs$1(208,`td`),RC(209,` Re-reads the sides, e.g. after changing them `),Fu()()()()())}var ld=(()=>{class n{constructor(o){this.snippetShape=Zl,this.snippetCube=ql,this.snippetText=Ql,this.snippetNextSide=ed,this.snippetSettings=td,o.setTitle(`Shape | Ngx Semantic`)}static{this.ɵfac=function(a){return new(a||n)(Ce(tV))}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-shape`]],standalone:!1,decls:3,vars:2,consts:[[`header`,`Shape`,`subHeader`,`A shape is a three dimensional object displayed on a two dimensional plane`,`semanticUrl`,`https://semantic-ui.com/modules/shape.html`],[4,`docPageContent`],[`sui-header`,``,`suiDividing`,``],[3,`templateCode`],[`sui-header`,``],[`sui-message`,``,`suiState`,`info`],[`docDemo`,``],[1,`shape-demo`],[`sui-table`,``,`suiCelled`,``,`suiDefinition`,``],[`sui-label`,``,`suiColour`,`teal`],[`sui-label`,``,`suiColour`,`grey`],[`sui-label`,``]],template:function(a,s){a&1&&(rs$1(0,`doc-page`,0),Lh$1(1,Gf,48,5,`div`,1)(2,Xf,210,0,`div`,1),Fu()),a&2&&(HD(),Bh$1(`docPageContent`,`definition`),HD(),Bh$1(`docPageContent`,`api`))},dependencies:[wr$1,vr$1,Ri,Oi,fi,U$1,Ys$1,li,nd,od,ad,sd,rd],styles:[`[_nghost-%COMP%]     .shape-demo .ui.shape .side>.ui.segment{width:15rem;margin:0}`],changeDetection:1})}}return n})();var dd=`<div sui-menu
     suiAttached="top">
  <a suiMenuItem
     (click)="visible = !visible">
    <i sui-icon suiIconType="sidebar"></i>
    Menu
  </a>
</div>
<sui-sidebar-container suiPushable
                       class="ui bottom attached segment">
  <div sui-sidebar
       sui-menu
       suiInverted
       suiVertical
       suiIcon="labeled icon"
       suiSidebarWidth="thin"
       suiSidebarAnimation="overlay"
       [(visible)]="visible">
    <a suiMenuItem><i sui-icon suiIconType="home"></i> Home</a>
    <a suiMenuItem><i sui-icon suiIconType="block layout"></i> Topics</a>
    <a suiMenuItem><i sui-icon suiIconType="smile"></i> Friends</a>
  </div>
  <sui-sidebar-pusher>
    <div sui-segment
         suiBasic>
      <h3 sui-header>Application Content</h3>
      <doc-wireframe type="paragraph"></doc-wireframe>
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
  </sui-sidebar-pusher>
</sui-sidebar-container>
`;var md=`import { Component } from '@angular/core';
import { SuiSidebarAnimation, SuiSidebarPosition, SuiSidebarWidth } from 'ngx-semantic/modules/sidebar';

@Component({
  selector: 'app-sidebar-example',
  templateUrl: './sidebar-example.component.html'
})
export class SidebarExampleComponent {
  visible = false;
  direction: SuiSidebarPosition = 'left';
  animation: SuiSidebarAnimation = 'overlay';
  width: SuiSidebarWidth = null;

  show(direction: SuiSidebarPosition, animation: SuiSidebarAnimation = 'overlay'): void {
    this.direction = direction;
    this.animation = animation;
    this.visible = true;
  }

  get isVertical(): boolean {
    return this.direction === 'left' || this.direction === 'right';
  }
}
`;var pd=`<sui-sidebar-container suiPushable
                       class="ui bottom attached segment">
  <div sui-sidebar
       sui-menu
       suiInverted
       suiVertical
       suiSidebarWidth="thin"
       [visible]="true">
    <a suiMenuItem><i sui-icon suiIconType="home"></i> Home</a>
    <a suiMenuItem><i sui-icon suiIconType="block layout"></i> Topics</a>
    <a suiMenuItem><i sui-icon suiIconType="smile"></i> Friends</a>
  </div>
  <sui-sidebar-pusher>
    <div sui-segment
         suiBasic>
      <h3 sui-header>Application Content</h3>
      <doc-wireframe type="paragraph"></doc-wireframe>
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
  </sui-sidebar-pusher>
</sui-sidebar-container>
`;var ud=`<div sui-menu
     suiAttached="top">
  <a suiMenuItem
     (click)="visible = !visible">
    <i sui-icon suiIconType="sidebar"></i>
    Menu
  </a>
</div>
<sui-sidebar-container suiPushable
                       class="ui bottom attached segment">
  <div sui-sidebar
       sui-menu
       suiInverted
       suiVertical
       suiSidebarAnimation="overlay"
       [(visible)]="visible">
    <a suiMenuItem><i sui-icon suiIconType="home"></i> Home</a>
    <a suiMenuItem><i sui-icon suiIconType="block layout"></i> Topics</a>
    <a suiMenuItem><i sui-icon suiIconType="smile"></i> Friends</a>
  </div>
  <sui-sidebar-pusher
      suiDimmable>
    <div sui-segment
         suiBasic>
      <h3 sui-header>Application Content</h3>
      <doc-wireframe type="paragraph"></doc-wireframe>
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
  </sui-sidebar-pusher>
</sui-sidebar-container>
`;var cd=`import { Component } from '@angular/core';
import { SuiSidebarAnimation, SuiSidebarPosition, SuiSidebarWidth } from 'ngx-semantic/modules/sidebar';

@Component({
  selector: 'app-sidebar-example',
  templateUrl: './sidebar-example.component.html'
})
export class SidebarExampleComponent {
  visible = false;
  direction: SuiSidebarPosition = 'left';
  animation: SuiSidebarAnimation = 'overlay';
  width: SuiSidebarWidth = null;

  show(direction: SuiSidebarPosition, animation: SuiSidebarAnimation = 'overlay'): void {
    this.direction = direction;
    this.animation = animation;
    this.visible = true;
  }

  get isVertical(): boolean {
    return this.direction === 'left' || this.direction === 'right';
  }
}
`;var hd=`<div sui-buttons
     suiSize="small">
  <button sui-button (click)="show('left')">Left</button>
  <button sui-button (click)="show('right')">Right</button>
  <button sui-button (click)="show('top')">Top</button>
  <button sui-button (click)="show('bottom')">Bottom</button>
</div>
<div sui-divider suiHidden></div>
<sui-sidebar-container suiPushable
                       class="ui bottom attached segment">
  <div sui-sidebar
       sui-menu
       suiInverted
       [suiVertical]="isVertical"
       [suiSidebarPosition]="direction"
       suiSidebarAnimation="overlay"
       [(visible)]="visible">
    <a suiMenuItem><i sui-icon suiIconType="home"></i> Home</a>
    <a suiMenuItem><i sui-icon suiIconType="block layout"></i> Topics</a>
    <a suiMenuItem><i sui-icon suiIconType="smile"></i> Friends</a>
  </div>
  <sui-sidebar-pusher>
    <div sui-segment
         suiBasic>
      <h3 sui-header>Application Content</h3>
      <doc-wireframe type="paragraph"></doc-wireframe>
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
  </sui-sidebar-pusher>
</sui-sidebar-container>
`;var fd=`import { Component } from '@angular/core';
import { SuiSidebarAnimation, SuiSidebarPosition, SuiSidebarWidth } from 'ngx-semantic/modules/sidebar';

@Component({
  selector: 'app-sidebar-example',
  templateUrl: './sidebar-example.component.html'
})
export class SidebarExampleComponent {
  visible = false;
  direction: SuiSidebarPosition = 'left';
  animation: SuiSidebarAnimation = 'overlay';
  width: SuiSidebarWidth = null;

  show(direction: SuiSidebarPosition, animation: SuiSidebarAnimation = 'overlay'): void {
    this.direction = direction;
    this.animation = animation;
    this.visible = true;
  }

  get isVertical(): boolean {
    return this.direction === 'left' || this.direction === 'right';
  }
}
`;var gd=`<div sui-buttons
     suiSize="small">
  <button sui-button (click)="width = 'very thin'; visible = true">Very Thin</button>
  <button sui-button (click)="width = 'thin'; visible = true">Thin</button>
  <button sui-button (click)="width = null; visible = true">Default</button>
  <button sui-button (click)="width = 'wide'; visible = true">Wide</button>
  <button sui-button (click)="width = 'very wide'; visible = true">Very Wide</button>
</div>
<div sui-divider suiHidden></div>
<sui-sidebar-container suiPushable
                       class="ui bottom attached segment">
  <div sui-sidebar
       sui-menu
       suiInverted
       suiVertical
       [suiSidebarWidth]="width"
       suiSidebarAnimation="overlay"
       [(visible)]="visible">
    <a suiMenuItem><i sui-icon suiIconType="home"></i> Home</a>
    <a suiMenuItem><i sui-icon suiIconType="block layout"></i> Topics</a>
    <a suiMenuItem><i sui-icon suiIconType="smile"></i> Friends</a>
  </div>
  <sui-sidebar-pusher>
    <div sui-segment
         suiBasic>
      <h3 sui-header>Application Content</h3>
      <doc-wireframe type="paragraph"></doc-wireframe>
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
  </sui-sidebar-pusher>
</sui-sidebar-container>
`;var Sd=`import { Component } from '@angular/core';
import { SuiSidebarAnimation, SuiSidebarPosition, SuiSidebarWidth } from 'ngx-semantic/modules/sidebar';

@Component({
  selector: 'app-sidebar-example',
  templateUrl: './sidebar-example.component.html'
})
export class SidebarExampleComponent {
  visible = false;
  direction: SuiSidebarPosition = 'left';
  animation: SuiSidebarAnimation = 'overlay';
  width: SuiSidebarWidth = null;

  show(direction: SuiSidebarPosition, animation: SuiSidebarAnimation = 'overlay'): void {
    this.direction = direction;
    this.animation = animation;
    this.visible = true;
  }

  get isVertical(): boolean {
    return this.direction === 'left' || this.direction === 'right';
  }
}
`;var vd=`<div sui-buttons
     suiSize="small">
  <button sui-button (click)="show('left', 'overlay')">Overlay</button>
  <button sui-button (click)="show('left', 'push')">Push</button>
  <button sui-button (click)="show('left', 'scale down')">Scale Down</button>
  <button sui-button (click)="show('left', 'uncover')">Uncover</button>
  <button sui-button (click)="show('left', 'slide along')">Slide Along</button>
  <button sui-button (click)="show('left', 'slide out')">Slide Out</button>
</div>
<div sui-divider suiHidden></div>
<sui-sidebar-container suiPushable
                       class="ui bottom attached segment">
  <div sui-sidebar
       sui-menu
       suiInverted
       suiVertical
       suiSidebarWidth="thin"
       [suiSidebarAnimation]="animation"
       [(visible)]="visible">
    <a suiMenuItem><i sui-icon suiIconType="home"></i> Home</a>
    <a suiMenuItem><i sui-icon suiIconType="block layout"></i> Topics</a>
    <a suiMenuItem><i sui-icon suiIconType="smile"></i> Friends</a>
  </div>
  <sui-sidebar-pusher>
    <div sui-segment
         suiBasic>
      <h3 sui-header>Application Content</h3>
      <doc-wireframe type="paragraph"></doc-wireframe>
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
  </sui-sidebar-pusher>
</sui-sidebar-container>
`;var xd=`import { Component } from '@angular/core';
import { SuiSidebarAnimation, SuiSidebarPosition, SuiSidebarWidth } from 'ngx-semantic/modules/sidebar';

@Component({
  selector: 'app-sidebar-example',
  templateUrl: './sidebar-example.component.html'
})
export class SidebarExampleComponent {
  visible = false;
  direction: SuiSidebarPosition = 'left';
  animation: SuiSidebarAnimation = 'overlay';
  width: SuiSidebarWidth = null;

  show(direction: SuiSidebarPosition, animation: SuiSidebarAnimation = 'overlay'): void {
    this.direction = direction;
    this.animation = animation;
    this.visible = true;
  }

  get isVertical(): boolean {
    return this.direction === 'left' || this.direction === 'right';
  }
}
`;var bd=`<sui-sidebar-container>
  <div sui-sidebar
       sui-menu
       suiVertical
       suiInverted
       [(visible)]="visible">
    <a suiMenuItem>Item 1</a>
    <a suiMenuItem>Item 2</a>
  </div>
  <sui-sidebar-pusher>
    <button sui-button
            (click)="visible = !visible">Toggle Sidebar</button>
  </sui-sidebar-pusher>
</sui-sidebar-container>
`;var yd=`import { Component } from '@angular/core';
import { SuiSidebarAnimation, SuiSidebarPosition, SuiSidebarWidth } from 'ngx-semantic/modules/sidebar';

@Component({
  selector: 'app-sidebar-example',
  templateUrl: './sidebar-example.component.html'
})
export class SidebarExampleComponent {
  visible = false;
  direction: SuiSidebarPosition = 'left';
  animation: SuiSidebarAnimation = 'overlay';
  width: SuiSidebarWidth = null;

  show(direction: SuiSidebarPosition, animation: SuiSidebarAnimation = 'overlay'): void {
    this.direction = direction;
    this.animation = animation;
    this.visible = true;
  }

  get isVertical(): boolean {
    return this.direction === 'left' || this.direction === 'right';
  }
}
`;var dt=class{constructor(){this.visible=!1,this.direction=`left`,this.animation=`overlay`,this.width=null}show(l,o=`overlay`){this.direction=l,this.animation=o,this.visible=!0}get isVertical(){return this.direction===`left`||this.direction===`right`}};var Ed=(()=>{class n extends dt{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-sidebar-sidebar-example`]],standalone:!1,features:[uo$1],decls:21,vars:1,consts:[[`sui-menu`,``,`suiAttached`,`top`],[`suiMenuItem`,``,3,`click`],[`sui-icon`,``,`suiIconType`,`sidebar`],[`suiPushable`,``,1,`ui`,`bottom`,`attached`,`segment`],[`sui-sidebar`,``,`sui-menu`,``,`suiInverted`,``,`suiVertical`,``,`suiIcon`,`labeled icon`,`suiSidebarWidth`,`thin`,`suiSidebarAnimation`,`overlay`,3,`visibleChange`,`visible`],[`suiMenuItem`,``],[`sui-icon`,``,`suiIconType`,`home`],[`sui-icon`,``,`suiIconType`,`block layout`],[`sui-icon`,``,`suiIconType`,`smile`],[`sui-segment`,``,`suiBasic`,``],[`sui-header`,``],[`type`,`paragraph`]],template:function(a,s){a&1&&(rs$1(0,`div`,0)(1,`a`,1),Wh(`click`,function(){return s.visible=!s.visible}),Hh(2,`i`,2),RC(3,` Menu `),Fu()(),rs$1(4,`sui-sidebar-container`,3)(5,`div`,4),hg$1(`visibleChange`,function(p){return FC(s.visible,p)||(s.visible=p),p}),rs$1(6,`a`,5),Hh(7,`i`,6),RC(8,` Home`),Fu(),rs$1(9,`a`,5),Hh(10,`i`,7),RC(11,` Topics`),Fu(),rs$1(12,`a`,5),Hh(13,`i`,8),RC(14,` Friends`),Fu()(),rs$1(15,`sui-sidebar-pusher`)(16,`div`,9)(17,`h3`,10),RC(18,`Application Content`),Fu(),Hh(19,`doc-wireframe`,11)(20,`doc-wireframe`,11),Fu()()()),a&2&&(HD(5),pg$1(`visible`,s.visible))},dependencies:[Dr$1,Ys$1,we,ze,B$1,R,Z,Ft,Tt],encapsulation:2,changeDetection:1})}}return n})();var Cd=(()=>{class n extends dt{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-sidebar-visible-example`]],standalone:!1,features:[uo$1],decls:17,vars:1,consts:[[`suiPushable`,``,1,`ui`,`bottom`,`attached`,`segment`],[`sui-sidebar`,``,`sui-menu`,``,`suiInverted`,``,`suiVertical`,``,`suiSidebarWidth`,`thin`,3,`visible`],[`suiMenuItem`,``],[`sui-icon`,``,`suiIconType`,`home`],[`sui-icon`,``,`suiIconType`,`block layout`],[`sui-icon`,``,`suiIconType`,`smile`],[`sui-segment`,``,`suiBasic`,``],[`sui-header`,``],[`type`,`paragraph`]],template:function(a,s){a&1&&(rs$1(0,`sui-sidebar-container`,0)(1,`div`,1)(2,`a`,2),Hh(3,`i`,3),RC(4,` Home`),Fu(),rs$1(5,`a`,2),Hh(6,`i`,4),RC(7,` Topics`),Fu(),rs$1(8,`a`,2),Hh(9,`i`,5),RC(10,` Friends`),Fu()(),rs$1(11,`sui-sidebar-pusher`)(12,`div`,6)(13,`h3`,7),RC(14,`Application Content`),Fu(),Hh(15,`doc-wireframe`,8)(16,`doc-wireframe`,8),Fu()()()),a&2&&(HD(),Bh$1(`visible`,!0))},dependencies:[Dr$1,Ys$1,we,ze,B$1,R,Z,Ft,Tt],encapsulation:2,changeDetection:1})}}return n})();var _d=(()=>{class n extends dt{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-sidebar-dimmed-example`]],standalone:!1,features:[uo$1],decls:21,vars:1,consts:[[`sui-menu`,``,`suiAttached`,`top`],[`suiMenuItem`,``,3,`click`],[`sui-icon`,``,`suiIconType`,`sidebar`],[`suiPushable`,``,1,`ui`,`bottom`,`attached`,`segment`],[`sui-sidebar`,``,`sui-menu`,``,`suiInverted`,``,`suiVertical`,``,`suiSidebarAnimation`,`overlay`,3,`visibleChange`,`visible`],[`suiMenuItem`,``],[`sui-icon`,``,`suiIconType`,`home`],[`sui-icon`,``,`suiIconType`,`block layout`],[`sui-icon`,``,`suiIconType`,`smile`],[`suiDimmable`,``],[`sui-segment`,``,`suiBasic`,``],[`sui-header`,``],[`type`,`paragraph`]],template:function(a,s){a&1&&(rs$1(0,`div`,0)(1,`a`,1),Wh(`click`,function(){return s.visible=!s.visible}),Hh(2,`i`,2),RC(3,` Menu `),Fu()(),rs$1(4,`sui-sidebar-container`,3)(5,`div`,4),hg$1(`visibleChange`,function(p){return FC(s.visible,p)||(s.visible=p),p}),rs$1(6,`a`,5),Hh(7,`i`,6),RC(8,` Home`),Fu(),rs$1(9,`a`,5),Hh(10,`i`,7),RC(11,` Topics`),Fu(),rs$1(12,`a`,5),Hh(13,`i`,8),RC(14,` Friends`),Fu()(),rs$1(15,`sui-sidebar-pusher`,9)(16,`div`,10)(17,`h3`,11),RC(18,`Application Content`),Fu(),Hh(19,`doc-wireframe`,12)(20,`doc-wireframe`,12),Fu()()()),a&2&&(HD(5),pg$1(`visible`,s.visible))},dependencies:[Dr$1,Ys$1,we,ze,B$1,R,Z,Ft,Tt],encapsulation:2,changeDetection:1})}}return n})();var Dd=(()=>{class n extends dt{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-sidebar-direction-example`]],standalone:!1,features:[uo$1],decls:27,vars:3,consts:[[`sui-buttons`,``,`suiSize`,`small`],[`sui-button`,``,3,`click`],[`sui-divider`,``,`suiHidden`,``],[`suiPushable`,``,1,`ui`,`bottom`,`attached`,`segment`],[`sui-sidebar`,``,`sui-menu`,``,`suiInverted`,``,`suiSidebarAnimation`,`overlay`,3,`visibleChange`,`suiVertical`,`suiSidebarPosition`,`visible`],[`suiMenuItem`,``],[`sui-icon`,``,`suiIconType`,`home`],[`sui-icon`,``,`suiIconType`,`block layout`],[`sui-icon`,``,`suiIconType`,`smile`],[`sui-segment`,``,`suiBasic`,``],[`sui-header`,``],[`type`,`paragraph`]],template:function(a,s){a&1&&(rs$1(0,`div`,0)(1,`button`,1),Wh(`click`,function(){return s.show(`left`)}),RC(2,`Left`),Fu(),rs$1(3,`button`,1),Wh(`click`,function(){return s.show(`right`)}),RC(4,`Right`),Fu(),rs$1(5,`button`,1),Wh(`click`,function(){return s.show(`top`)}),RC(6,`Top`),Fu(),rs$1(7,`button`,1),Wh(`click`,function(){return s.show(`bottom`)}),RC(8,`Bottom`),Fu()(),Hh(9,`div`,2),rs$1(10,`sui-sidebar-container`,3)(11,`div`,4),hg$1(`visibleChange`,function(p){return FC(s.visible,p)||(s.visible=p),p}),rs$1(12,`a`,5),Hh(13,`i`,6),RC(14,` Home`),Fu(),rs$1(15,`a`,5),Hh(16,`i`,7),RC(17,` Topics`),Fu(),rs$1(18,`a`,5),Hh(19,`i`,8),RC(20,` Friends`),Fu()(),rs$1(21,`sui-sidebar-pusher`)(22,`div`,9)(23,`h3`,10),RC(24,`Application Content`),Fu(),Hh(25,`doc-wireframe`,11)(26,`doc-wireframe`,11),Fu()()()),a&2&&(HD(11),Bh$1(`suiVertical`,s.isVertical)(`suiSidebarPosition`,s.direction),pg$1(`visible`,s.visible))},dependencies:[Dr$1,Ys$1,Ii,Di$1,we,_i$1,ze,B$1,R,Z,Ft,Tt],encapsulation:2,changeDetection:1})}}return n})();var wd=(()=>{class n extends dt{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-sidebar-width-example`]],standalone:!1,features:[uo$1],decls:29,vars:2,consts:[[`sui-buttons`,``,`suiSize`,`small`],[`sui-button`,``,3,`click`],[`sui-divider`,``,`suiHidden`,``],[`suiPushable`,``,1,`ui`,`bottom`,`attached`,`segment`],[`sui-sidebar`,``,`sui-menu`,``,`suiInverted`,``,`suiVertical`,``,`suiSidebarAnimation`,`overlay`,3,`visibleChange`,`suiSidebarWidth`,`visible`],[`suiMenuItem`,``],[`sui-icon`,``,`suiIconType`,`home`],[`sui-icon`,``,`suiIconType`,`block layout`],[`sui-icon`,``,`suiIconType`,`smile`],[`sui-segment`,``,`suiBasic`,``],[`sui-header`,``],[`type`,`paragraph`]],template:function(a,s){a&1&&(rs$1(0,`div`,0)(1,`button`,1),Wh(`click`,function(){return s.width=`very thin`,s.visible=!0}),RC(2,`Very Thin`),Fu(),rs$1(3,`button`,1),Wh(`click`,function(){return s.width=`thin`,s.visible=!0}),RC(4,`Thin`),Fu(),rs$1(5,`button`,1),Wh(`click`,function(){return s.width=null,s.visible=!0}),RC(6,`Default`),Fu(),rs$1(7,`button`,1),Wh(`click`,function(){return s.width=`wide`,s.visible=!0}),RC(8,`Wide`),Fu(),rs$1(9,`button`,1),Wh(`click`,function(){return s.width=`very wide`,s.visible=!0}),RC(10,`Very Wide`),Fu()(),Hh(11,`div`,2),rs$1(12,`sui-sidebar-container`,3)(13,`div`,4),hg$1(`visibleChange`,function(p){return FC(s.visible,p)||(s.visible=p),p}),rs$1(14,`a`,5),Hh(15,`i`,6),RC(16,` Home`),Fu(),rs$1(17,`a`,5),Hh(18,`i`,7),RC(19,` Topics`),Fu(),rs$1(20,`a`,5),Hh(21,`i`,8),RC(22,` Friends`),Fu()(),rs$1(23,`sui-sidebar-pusher`)(24,`div`,9)(25,`h3`,10),RC(26,`Application Content`),Fu(),Hh(27,`doc-wireframe`,11)(28,`doc-wireframe`,11),Fu()()()),a&2&&(HD(13),Bh$1(`suiSidebarWidth`,s.width),pg$1(`visible`,s.visible))},dependencies:[Dr$1,Ys$1,Ii,Di$1,we,_i$1,ze,B$1,R,Z,Ft,Tt],encapsulation:2,changeDetection:1})}}return n})();var Td=(()=>{class n extends dt{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-sidebar-transitions-example`]],standalone:!1,features:[uo$1],decls:31,vars:2,consts:[[`sui-buttons`,``,`suiSize`,`small`],[`sui-button`,``,3,`click`],[`sui-divider`,``,`suiHidden`,``],[`suiPushable`,``,1,`ui`,`bottom`,`attached`,`segment`],[`sui-sidebar`,``,`sui-menu`,``,`suiInverted`,``,`suiVertical`,``,`suiSidebarWidth`,`thin`,3,`visibleChange`,`suiSidebarAnimation`,`visible`],[`suiMenuItem`,``],[`sui-icon`,``,`suiIconType`,`home`],[`sui-icon`,``,`suiIconType`,`block layout`],[`sui-icon`,``,`suiIconType`,`smile`],[`sui-segment`,``,`suiBasic`,``],[`sui-header`,``],[`type`,`paragraph`]],template:function(a,s){a&1&&(rs$1(0,`div`,0)(1,`button`,1),Wh(`click`,function(){return s.show(`left`,`overlay`)}),RC(2,`Overlay`),Fu(),rs$1(3,`button`,1),Wh(`click`,function(){return s.show(`left`,`push`)}),RC(4,`Push`),Fu(),rs$1(5,`button`,1),Wh(`click`,function(){return s.show(`left`,`scale down`)}),RC(6,`Scale Down`),Fu(),rs$1(7,`button`,1),Wh(`click`,function(){return s.show(`left`,`uncover`)}),RC(8,`Uncover`),Fu(),rs$1(9,`button`,1),Wh(`click`,function(){return s.show(`left`,`slide along`)}),RC(10,`Slide Along`),Fu(),rs$1(11,`button`,1),Wh(`click`,function(){return s.show(`left`,`slide out`)}),RC(12,`Slide Out`),Fu()(),Hh(13,`div`,2),rs$1(14,`sui-sidebar-container`,3)(15,`div`,4),hg$1(`visibleChange`,function(p){return FC(s.visible,p)||(s.visible=p),p}),rs$1(16,`a`,5),Hh(17,`i`,6),RC(18,` Home`),Fu(),rs$1(19,`a`,5),Hh(20,`i`,7),RC(21,` Topics`),Fu(),rs$1(22,`a`,5),Hh(23,`i`,8),RC(24,` Friends`),Fu()(),rs$1(25,`sui-sidebar-pusher`)(26,`div`,9)(27,`h3`,10),RC(28,`Application Content`),Fu(),Hh(29,`doc-wireframe`,11)(30,`doc-wireframe`,11),Fu()()()),a&2&&(HD(15),Bh$1(`suiSidebarAnimation`,s.animation),pg$1(`visible`,s.visible))},dependencies:[Dr$1,Ys$1,Ii,Di$1,we,_i$1,ze,B$1,R,Z,Ft,Tt],encapsulation:2,changeDetection:1})}}return n})();var Md=(()=>{class n extends dt{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-sidebar-page-example`]],standalone:!1,features:[uo$1],decls:9,vars:1,consts:[[`sui-sidebar`,``,`sui-menu`,``,`suiVertical`,``,`suiInverted`,``,3,`visibleChange`,`visible`],[`suiMenuItem`,``],[`sui-button`,``,3,`click`]],template:function(a,s){a&1&&(rs$1(0,`sui-sidebar-container`)(1,`div`,0),hg$1(`visibleChange`,function(p){return FC(s.visible,p)||(s.visible=p),p}),rs$1(2,`a`,1),RC(3,`Item 1`),Fu(),rs$1(4,`a`,1),RC(5,`Item 2`),Fu()(),rs$1(6,`sui-sidebar-pusher`)(7,`button`,2),Wh(`click`,function(){return s.visible=!s.visible}),RC(8,`Toggle Sidebar`),Fu()()()),a&2&&(HD(),pg$1(`visible`,s.visible))},dependencies:[Ii,B$1,R,Z,Ft,Tt],encapsulation:2,changeDetection:1})}}return n})();function d1(n,l){n&1&&(rs$1(0,`div`,9),Hh(1,`doc-sidebar-sidebar-example`),Fu())}function m1(n,l){n&1&&(rs$1(0,`div`,9),Hh(1,`doc-sidebar-visible-example`),Fu())}function p1(n,l){n&1&&(rs$1(0,`div`,9),Hh(1,`doc-sidebar-dimmed-example`),Fu())}function u1(n,l){n&1&&(rs$1(0,`div`,9),Hh(1,`doc-sidebar-direction-example`),Fu())}function c1(n,l){n&1&&(rs$1(0,`div`,9),Hh(1,`doc-sidebar-width-example`),Fu())}function h1(n,l){n&1&&(rs$1(0,`div`,9),Hh(1,`doc-sidebar-transitions-example`),Fu())}function f1(n,l){n&1&&(rs$1(0,`div`,9),Hh(1,`doc-sidebar-page-example`),Fu())}function g1(n,l){if(n&1&&(rs$1(0,`div`)(1,`h2`,2),RC(2,`Types`),Fu(),rs$1(3,`doc-code-sample`,3)(4,`h3`,4),RC(5,`Sidebar`),Fu(),rs$1(6,`p`),RC(7,`A sidebar, usually an inverted vertical menu`),Fu(),rs$1(8,`div`,5),RC(9,` Bind `),rs$1(10,`code`),RC(11,`[(visible)]`),Fu(),RC(12,` to show and hide the sidebar. When it is two-way bound, clicking the page content hides the sidebar. `),Fu(),Lh$1(13,d1,2,0,`ng-template`,6),Fu(),Hh(14,`br`),rs$1(15,`h2`,2),RC(16,`States`),Fu(),rs$1(17,`doc-code-sample`,7)(18,`h3`,4),RC(19,`Visible`),Fu(),rs$1(20,`p`),RC(21,`A sidebar can be visible on the page`),Fu(),rs$1(22,`div`,5),RC(23,` A sidebar that is not two-way bound stays visible when the page is clicked. `),Fu(),Lh$1(24,m1,2,0,`ng-template`,6),Fu(),rs$1(25,`doc-code-sample`,3)(26,`h3`,4),RC(27,`Dimmed`),Fu(),rs$1(28,`p`),RC(29,`A pusher can be dimmed while the sidebar is visible`),Fu(),Lh$1(30,p1,2,0,`ng-template`,6),Fu(),Hh(31,`br`),rs$1(32,`h2`,2),RC(33,`Variations`),Fu(),rs$1(34,`doc-code-sample`,3)(35,`h3`,4),RC(36,`Direction`),Fu(),rs$1(37,`p`),RC(38,`A sidebar can appear on different sides of the page`),Fu(),rs$1(39,`div`,5),RC(40,` Top and bottom sidebars should be horizontal menus, so `),rs$1(41,`code`),RC(42,`suiVertical`),Fu(),RC(43,` is only set for left and right sidebars. `),Fu(),Lh$1(44,u1,2,0,`ng-template`,6),Fu(),rs$1(45,`doc-code-sample`,3)(46,`h3`,4),RC(47,`Width`),Fu(),rs$1(48,`p`),RC(49,`A sidebar can specify its width`),Fu(),Lh$1(50,c1,2,0,`ng-template`,6),Fu(),rs$1(51,`doc-code-sample`,3)(52,`h3`,4),RC(53,`Transitions`),Fu(),rs$1(54,`p`),RC(55,`A sidebar can use different transitions to appear`),Fu(),rs$1(56,`div`,8)(57,`code`),RC(58,`uncover`),Fu(),RC(59,`, `),rs$1(60,`code`),RC(61,`slide along`),Fu(),RC(62,` and `),rs$1(63,`code`),RC(64,`slide out`),Fu(),RC(65,` only support left and right sidebars. `),Fu(),Lh$1(66,h1,2,0,`ng-template`,6),Fu(),Hh(67,`br`),rs$1(68,`h2`,2),RC(69,`Usage`),Fu(),rs$1(70,`doc-code-sample`,3)(71,`h3`,4),RC(72,`Page Structure`),Fu(),rs$1(73,`p`),RC(74,`A sidebar requires a container with a sidebar and a pusher holding the page content`),Fu(),rs$1(75,`div`,5),RC(76,` Without `),rs$1(77,`code`),RC(78,`suiPushable`),Fu(),RC(79,` the page body is the context and the sidebar is fixed to the viewport. Add `),rs$1(80,`code`),RC(81,`suiPushable`),Fu(),RC(82,` to keep the sidebar inside the container, as in the examples above. `),Fu(),rs$1(83,`div`,8),RC(84,` A pushable container cannot have padding. `),Fu(),Lh$1(85,f1,2,0,`ng-template`,6),Fu()()),n&2){let o=tC();HD(3),Bh$1(`templateCode`,o.snippetSidebar)(`componentCode`,o.snippetSidebarTs),HD(14),Bh$1(`templateCode`,o.snippetVisible),HD(8),Bh$1(`templateCode`,o.snippetDimmed)(`componentCode`,o.snippetDimmedTs),HD(9),Bh$1(`templateCode`,o.snippetDirection)(`componentCode`,o.snippetDirectionTs),HD(11),Bh$1(`templateCode`,o.snippetWidth)(`componentCode`,o.snippetWidthTs),HD(6),Bh$1(`templateCode`,o.snippetTransitions)(`componentCode`,o.snippetTransitionsTs),HD(19),Bh$1(`templateCode`,o.snippetPage)(`componentCode`,o.snippetPageTs)}}function S1(n,l){n&1&&(rs$1(0,`div`)(1,`h2`,2),RC(2,`sui-sidebar-container`),Fu(),rs$1(3,`h4`,4),RC(4,`Properties`),Fu(),rs$1(5,`table`,10)(6,`thead`)(7,`tr`)(8,`th`),RC(9,`Property`),Fu(),rs$1(10,`th`),RC(11,`Description`),Fu(),rs$1(12,`th`),RC(13,`Type`),Fu(),rs$1(14,`th`),RC(15,`Default`),Fu()()(),rs$1(16,`tbody`)(17,`tr`)(18,`td`),RC(19,` suiPushable `),Fu(),rs$1(20,`td`),RC(21,` Make the container the sidebar's context instead of the page. Always applied when the pusher is dimmable `),Fu(),rs$1(22,`td`)(23,`div`,11),RC(24,` boolean `),Fu()(),rs$1(25,`td`)(26,`div`,12),RC(27,` false `),Fu()()()()(),rs$1(28,`h2`,2),RC(29,`sui-sidebar`),Fu(),rs$1(30,`h4`,4),RC(31,`Properties`),Fu(),rs$1(32,`table`,10)(33,`thead`)(34,`tr`)(35,`th`),RC(36,`Property`),Fu(),rs$1(37,`th`),RC(38,`Description`),Fu(),rs$1(39,`th`),RC(40,`Type`),Fu(),rs$1(41,`th`),RC(42,`Default`),Fu()()(),rs$1(43,`tbody`)(44,`tr`)(45,`td`),RC(46,` visible `),Fu(),rs$1(47,`td`),RC(48,` Whether the sidebar is shown. Supports two-way binding with `),rs$1(49,`code`),RC(50,`[(visible)]`),Fu()(),rs$1(51,`td`)(52,`div`,11),RC(53,` boolean `),Fu()(),rs$1(54,`td`)(55,`div`,12),RC(56,` true `),Fu()()(),rs$1(57,`tr`)(58,`td`),RC(59,` suiSidebarPosition `),Fu(),rs$1(60,`td`),RC(61,` The side of the page the sidebar appears on. Allowed values are `),rs$1(62,`span`,13),RC(63,`'left'`),Fu(),RC(64,` | `),rs$1(65,`span`,13),RC(66,`'right'`),Fu(),RC(67,` | `),rs$1(68,`span`,13),RC(69,`'top'`),Fu(),RC(70,` | `),rs$1(71,`span`,13),RC(72,`'bottom'`),Fu()(),rs$1(73,`td`)(74,`div`,11),RC(75,` string `),Fu()(),rs$1(76,`td`)(77,`div`,12),RC(78,` 'left' `),Fu()()(),rs$1(79,`tr`)(80,`td`),RC(81,` suiSidebarWidth `),Fu(),rs$1(82,`td`),RC(83,` Set the width of the sidebar. Allowed values are `),rs$1(84,`span`,13),RC(85,`'very thin'`),Fu(),RC(86,` | `),rs$1(87,`span`,13),RC(88,`'thin'`),Fu(),RC(89,` | `),rs$1(90,`span`,13),RC(91,`'wide'`),Fu(),RC(92,` | `),rs$1(93,`span`,13),RC(94,`'very wide'`),Fu(),RC(95,` | `),rs$1(96,`span`,13),RC(97,`null`),Fu()(),rs$1(98,`td`)(99,`div`,11),RC(100,` string `),Fu()(),rs$1(101,`td`)(102,`div`,12),RC(103,` null `),Fu()()(),rs$1(104,`tr`)(105,`td`),RC(106,` suiSidebarAnimation `),Fu(),rs$1(107,`td`),RC(108,` Set the transition used to show the sidebar. Allowed values are `),rs$1(109,`span`,13),RC(110,`'overlay'`),Fu(),RC(111,` | `),rs$1(112,`span`,13),RC(113,`'push'`),Fu(),RC(114,` | `),rs$1(115,`span`,13),RC(116,`'scale down'`),Fu(),RC(117,` | `),rs$1(118,`span`,13),RC(119,`'uncover'`),Fu(),RC(120,` | `),rs$1(121,`span`,13),RC(122,`'slide along'`),Fu(),RC(123,` | `),rs$1(124,`span`,13),RC(125,`'slide out'`),Fu(),RC(126,` | `),rs$1(127,`span`,13),RC(128,`null`),Fu()(),rs$1(129,`td`)(130,`div`,11),RC(131,` string `),Fu()(),rs$1(132,`td`)(133,`div`,12),RC(134,` null `),Fu()()(),rs$1(135,`tr`)(136,`td`),RC(137,` suiInverted `),Fu(),rs$1(138,`td`),RC(139,` Invert the colours of the sidebar `),Fu(),rs$1(140,`td`)(141,`div`,11),RC(142,` boolean `),Fu()(),rs$1(143,`td`)(144,`div`,12),RC(145,` false `),Fu()()(),rs$1(146,`tr`)(147,`td`),RC(148,` suiClosable `),Fu(),rs$1(149,`td`),RC(150,` Hide a two-way bound sidebar when the pusher is clicked `),Fu(),rs$1(151,`td`)(152,`div`,11),RC(153,` boolean `),Fu()(),rs$1(154,`td`)(155,`div`,12),RC(156,` true `),Fu()()()()(),rs$1(157,`h4`,4),RC(158,`Events`),Fu(),rs$1(159,`table`,10)(160,`thead`)(161,`tr`)(162,`th`),RC(163,`Event`),Fu(),rs$1(164,`th`),RC(165,`Description`),Fu(),rs$1(166,`th`),RC(167,`Type`),Fu()()(),rs$1(168,`tbody`)(169,`tr`)(170,`td`),RC(171,` visibleChange `),Fu(),rs$1(172,`td`),RC(173,` Emitted when the sidebar is shown or hidden `),Fu(),rs$1(174,`td`)(175,`div`,11),RC(176,` EventEmitter<boolean> `),Fu()()()()(),rs$1(177,`h4`,4),RC(178,`Methods`),Fu(),rs$1(179,`table`,10)(180,`thead`)(181,`tr`)(182,`th`),RC(183,`Method`),Fu(),rs$1(184,`th`),RC(185,`Description`),Fu()()(),rs$1(186,`tbody`)(187,`tr`)(188,`td`),RC(189,` show() `),Fu(),rs$1(190,`td`),RC(191,` Shows the sidebar `),Fu()(),rs$1(192,`tr`)(193,`td`),RC(194,` hide() `),Fu(),rs$1(195,`td`),RC(196,` Hides the sidebar `),Fu()(),rs$1(197,`tr`)(198,`td`),RC(199,` toggle() `),Fu(),rs$1(200,`td`),RC(201,` Toggles the visibility of the sidebar `),Fu()()()(),rs$1(202,`h2`,2),RC(203,`sui-sidebar-pusher`),Fu(),rs$1(204,`h4`,4),RC(205,`Properties`),Fu(),rs$1(206,`table`,10)(207,`thead`)(208,`tr`)(209,`th`),RC(210,`Property`),Fu(),rs$1(211,`th`),RC(212,`Description`),Fu(),rs$1(213,`th`),RC(214,`Type`),Fu(),rs$1(215,`th`),RC(216,`Default`),Fu()()(),rs$1(217,`tbody`)(218,`tr`)(219,`td`),RC(220,` suiDimmable `),Fu(),rs$1(221,`td`),RC(222,` Dim the page content while the sidebar is visible `),Fu(),rs$1(223,`td`)(224,`div`,11),RC(225,` boolean `),Fu()(),rs$1(226,`td`)(227,`div`,12),RC(228,` false `),Fu()()()()()())}var Id=(()=>{class n{constructor(o){this.snippetSidebar=dd,this.snippetSidebarTs=md,this.snippetVisible=pd,this.snippetDimmed=ud,this.snippetDimmedTs=cd,this.snippetDirection=hd,this.snippetDirectionTs=fd,this.snippetWidth=gd,this.snippetWidthTs=Sd,this.snippetTransitions=vd,this.snippetTransitionsTs=xd,this.snippetPage=bd,this.snippetPageTs=yd,o.setTitle(`Sidebar | Ngx Semantic`)}static{this.ɵfac=function(a){return new(a||n)(Ce(tV))}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-sidebar`]],standalone:!1,decls:3,vars:2,consts:[[`header`,`Sidebar`,`subHeader`,`A sidebar hides additional content beside a page`,`semanticUrl`,`https://semantic-ui.com/modules/sidebar.html`],[4,`docPageContent`],[`sui-header`,``,`suiDividing`,``],[3,`templateCode`,`componentCode`],[`sui-header`,``],[`sui-message`,``,`suiState`,`info`],[`docDemo`,``],[3,`templateCode`],[`sui-message`,``,`suiState`,`warning`],[1,`sidebar-demo`],[`sui-table`,``,`suiCelled`,``,`suiDefinition`,``],[`sui-label`,``,`suiColour`,`teal`],[`sui-label`,``,`suiColour`,`grey`],[`sui-label`,``]],template:function(a,s){a&1&&(rs$1(0,`doc-page`,0),Lh$1(1,g1,86,13,`div`,1)(2,S1,229,0,`div`,1),Fu()),a&2&&(HD(),Bh$1(`docPageContent`,`definition`),HD(),Bh$1(`docPageContent`,`api`))},dependencies:[wr$1,vr$1,Ri,Oi,fi,U$1,Ys$1,li,Ed,Cd,_d,Dd,wd,Td,Md],styles:[`[_nghost-%COMP%]     .sidebar-demo sui-sidebar-container.ui.segment{height:22rem;margin-top:0}`],changeDetection:1})}}return n})();var kd=`<div sui-segment
     #context>
  <div class="sticky-content">
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
  </div>
  <div sui-rail
       suiLocation="right"
       suiInternal>
    <div sui-segment
         suiSticky
         [suiContext]="context">
      <h3 sui-header>Stuck Content</h3>
      <doc-wireframe type="image"></doc-wireframe>
    </div>
  </div>
</div>
`;var Pd=`<div sui-segment
     #context>
  <div class="sticky-content">
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
  </div>
  <div sui-rail
       suiLocation="right"
       suiInternal>
    <div sui-segment
         suiSticky
         [suiContext]="context"
         suiPushing>
      <h3 sui-header>Stuck Content</h3>
      <doc-wireframe type="image"></doc-wireframe>
    </div>
  </div>
</div>
`;var Ad=`<div sui-segment
     #context>
  <div class="sticky-content">
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
  </div>
  <div sui-rail
       suiLocation="right"
       suiInternal>
    <div sui-segment
         suiSticky
         [suiContext]="context"
         [suiOffset]="50">
      <h3 sui-header>Stuck Content</h3>
      <doc-wireframe type="image"></doc-wireframe>
    </div>
  </div>
</div>
`;var Fd=`<div sui-segment
     #context>
  <div class="sticky-content">
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
  </div>
  <div sui-rail
       suiLocation="right"
       suiInternal>
    <div sui-segment
         suiSticky
         [suiContext]="context"
         (suiOnStick)="stuck = true"
         (suiOnUnstick)="stuck = false">
      <h3 sui-header>{{ stuck ? 'Stuck' : 'Not stuck' }}</h3>
    </div>
  </div>
</div>
`;var Vd=`<div class="sticky-scroll"
     id="sticky-scroll-example">
  <div sui-segment
       #context>
    <div class="sticky-content">
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
    <div sui-rail
         suiLocation="right"
         suiInternal>
      <div sui-segment
           suiSticky
           suiScrollContext="#sticky-scroll-example"
           [suiContext]="context">
        <h3 sui-header>Stuck Content</h3>
      </div>
    </div>
  </div>
</div>
`;var $t=(()=>{class n{constructor(){this.document=g(Y),this.el=g(Ie),this.renderer=g(yn),this.zone=g(U),this.cdr=g(Ng),this.suiContext=null,this.suiScrollContext=`window`,this.suiOffset=0,this.suiBottomOffset=0,this.suiPushing=!1,this.suiSetSize=!0,this.suiJitter=5,this.suiObserveChanges=!1,this.suiOnReposition=new tt,this.suiOnScroll=new tt,this.suiOnStick=new tt,this.suiOnUnstick=new tt,this.suiOnTop=new tt,this.suiOnBottom=new tt,this.cache=null,this.classUi=!0,this.classSticky=!0,this.fixed=!1,this.bound=!1,this.topState=!1,this.bottomState=!1,this.destroy$=new he,this.elementScroll=0,this.scrollEl=window,this.contextEl=null,this.containerEl=null,this.mutationObserver=null,this.refreshTimer=null}ngOnInit(){this.scrollEl=this.resolveScrollElement();let o=this.document.defaultView;this.zone.runOutsideAngular(()=>{let a=this.scrollEl===window?o:this.scrollEl;Ks$1(a,`scroll`,{passive:!0}).pipe(ny(this.destroy$)).subscribe(()=>{requestAnimationFrame(()=>{let s=this.readScrollTop();this.zone.run(()=>{this.stick(s),this.suiOnScroll.emit()})})}),Ks$1(o,`resize`,{passive:!0}).pipe(ny(this.destroy$)).subscribe(()=>{requestAnimationFrame(()=>this.zone.run(()=>this.refresh(!1)))})})}ngAfterViewInit(){queueMicrotask(()=>this.refresh(!0))}ngOnDestroy(){this.destroy$.next(),this.destroy$.complete(),this.mutationObserver?.disconnect(),this.refreshTimer&&clearTimeout(this.refreshTimer),this.reset()}refresh(o=!1){this.resetLayout(),this.determineContainer(),this.determineContext(),this.contextEl&&(o&&this.determineContainer(),this.savePositions(),this.suiOnReposition.emit(),this.cdr.markForCheck(),this.suiObserveChanges&&typeof MutationObserver<`u`&&!this.mutationObserver&&(this.mutationObserver=new MutationObserver(()=>this.scheduleRefresh()),this.mutationObserver.observe(this.contextEl,{childList:!0,subtree:!0}),this.mutationObserver.observe(this.el.nativeElement,{childList:!0,subtree:!0})))}scheduleRefresh(){this.refreshTimer&&clearTimeout(this.refreshTimer),this.refreshTimer=setTimeout(()=>{this.refreshTimer=null,this.refresh(!1)},100)}resolveScrollElement(){return this.suiScrollContext===`window`?window:this.document.querySelector(this.suiScrollContext)||window}readScrollTop(){return this.scrollEl===window?window.scrollY:this.scrollEl.scrollTop}determineContainer(){let o=this.el.nativeElement;this.containerEl=o.offsetParent||o.parentElement}determineContext(){if(this.suiContext===null){this.contextEl=this.containerEl;return}if(typeof this.suiContext==`string`){this.contextEl=this.document.querySelector(this.suiContext);return}this.contextEl=this.suiContext}savePositions(){let o=this.el.nativeElement,a=this.contextEl,s=this.scrollEl===window?window.innerHeight:this.scrollEl.clientHeight,u=getComputedStyle(o),p=parseInt(u.marginTop,10)||0,g=parseInt(u.marginBottom,10)||0,L=this.scrollEl===window?null:this.scrollEl,ae=L?L.getBoundingClientRect().top:0,Pe=L?L.scrollTop-ae:window.scrollY,Z=window.scrollX,mt=o.getBoundingClientRect(),W=a.getBoundingClientRect(),re=mt.top+Pe,k=W.top+Pe,Ft=mt.left+Z,Le=o.offsetHeight,Yt=a.offsetHeight,pi=re-p,ui=k+Yt;if(this.cache={fits:Le+this.suiOffset<=s,sameHeight:Le===Yt,scrollContext:{height:s},element:{margin:{top:p,bottom:g},top:pi,left:Ft,width:o.offsetWidth,height:Le,bottom:re+Le},context:{top:k,height:Yt,bottom:ui}},this.setContainerSize(),!this.isCacheValid()){this.cache=null,this.resetLayout();return}this.stick(this.readScrollTop())}isCacheValid(){if(!this.cache)return!1;let o=getComputedStyle(this.el.nativeElement);return o.display===`none`||o.visibility===`hidden`?!1:this.cache.element.height<=this.cache.context.height}setContainerSize(){if(!this.cache||!this.containerEl)return;let o=this.containerEl.tagName;if(o===`HTML`||o===`BODY`)return;let a=this.containerEl.offsetHeight,s=this.cache.context.height;Math.abs(a-s)>this.suiJitter&&this.renderer.setStyle(this.containerEl,`height`,`${s}px`)}stick(o){let a=this.cache;if(!a||a.sameHeight)return;let s=this.bottomState&&this.suiPushing?this.suiBottomOffset:this.suiOffset,u={top:o+s,bottom:o+s+a.scrollContext.height},p=a.element,g=a.context,L=a.fits?0:this.computeElementScroll(o);this.isInitialPosition()?u.top>=g.bottom?this.bindBottom():u.top>p.top&&(p.height+u.top-L>=g.bottom?this.bindBottom():this.fixTop()):this.fixed?this.topState?u.top<=p.top?this.setInitialPosition():p.height+u.top-L>=g.bottom?this.bindBottom():a.fits||(this.applyElementScroll(L),this.lastScroll=u.top):this.bottomState&&(u.bottom-p.height<=p.top?this.setInitialPosition():u.bottom>=g.bottom?this.bindBottom():a.fits||(this.applyElementScroll(L),this.lastScroll=u.top)):this.bound&&this.bottomState&&(u.top<=p.top?this.setInitialPosition():this.suiPushing?this.bound&&u.bottom<=g.bottom&&this.fixBottom():this.bound&&u.top<=g.bottom-p.height&&this.fixTop()),this.lastScroll=o,this.cdr.markForCheck()}isInitialPosition(){return!this.fixed&&!this.bound}computeElementScroll(o){let a=this.cache,s=this.lastScroll===void 0?0:o-this.lastScroll,u=a.element.height-a.scrollContext.height+this.suiOffset,p=this.elementScroll;this.topState?p=Math.abs(parseInt(this.el.nativeElement.style.top||`0`,10))||0:this.bottomState&&(p=Math.abs(parseInt(this.el.nativeElement.style.bottom||`0`,10))||0);let g=p+s;return a.fits||g<0?0:g>u?u:g}applyElementScroll(o){this.elementScroll=o,this.topState&&(this.renderer.setStyle(this.el.nativeElement,`bottom`,``),this.renderer.setStyle(this.el.nativeElement,`top`,`${-o}px`)),this.bottomState&&(this.renderer.setStyle(this.el.nativeElement,`top`,``),this.renderer.setStyle(this.el.nativeElement,`bottom`,`${o}px`))}bindBottom(){this.unfix(),this.unbind(),this.clearPositionStyles(),this.renderer.removeStyle(this.el.nativeElement,`margin-top`),this.fixed=!1,this.bound=!0,this.topState=!1,this.bottomState=!0,this.suiOnBottom.emit(),this.suiOnUnstick.emit()}fixTop(){this.unfix(),this.unbind();let o=this.cache;this.suiSetSize&&(this.renderer.setStyle(this.el.nativeElement,`width`,`${o.element.width}px`,2),this.renderer.setStyle(this.el.nativeElement,`height`,`${o.element.height}px`,2)),this.containerEl&&this.renderer.setStyle(this.containerEl,`min-height`,`${o.element.height}px`),this.renderer.setStyle(this.el.nativeElement,`margin-top`,`${this.suiOffset}px`),this.renderer.setStyle(this.el.nativeElement,`left`,`${o.element.left}px`),this.renderer.setStyle(this.el.nativeElement,`bottom`,``),this.renderer.setStyle(this.el.nativeElement,`margin-bottom`,``),this.scrollEl!==window&&this.renderer.setStyle(this.el.nativeElement,`top`,`${this.scrollEl.getBoundingClientRect().top}px`),this.fixed=!0,this.bound=!1,this.topState=!0,this.bottomState=!1,this.suiOnStick.emit()}fixBottom(){this.unfix(),this.unbind();let o=this.cache;if(this.suiSetSize&&(this.renderer.setStyle(this.el.nativeElement,`width`,`${o.element.width}px`,2),this.renderer.setStyle(this.el.nativeElement,`height`,`${o.element.height}px`,2)),this.containerEl&&this.renderer.setStyle(this.containerEl,`min-height`,`${o.element.height}px`),this.renderer.setStyle(this.el.nativeElement,`margin-top`,`${this.suiOffset}px`),this.renderer.setStyle(this.el.nativeElement,`left`,`${o.element.left}px`),this.scrollEl!==window){let a=window.innerHeight-this.scrollEl.getBoundingClientRect().bottom;this.renderer.setStyle(this.el.nativeElement,`bottom`,`${a}px`)}this.fixed=!0,this.bound=!1,this.topState=!1,this.bottomState=!0,this.suiOnStick.emit()}setInitialPosition(){let o=this.fixed||this.bound;this.unfix(),this.unbind(),this.lastScroll=void 0,this.elementScroll=0,o&&(this.suiOnTop.emit(),this.suiOnUnstick.emit())}unbind(){this.bound&&(this.bound=!1,this.topState=!1,this.bottomState=!1)}unfix(){this.fixed&&(this.containerEl&&this.renderer.removeStyle(this.containerEl,`min-height`),this.renderer.removeStyle(this.el.nativeElement,`margin-top`),this.renderer.removeStyle(this.el.nativeElement,`left`),this.renderer.removeStyle(this.el.nativeElement,`width`),this.renderer.removeStyle(this.el.nativeElement,`height`),this.renderer.removeStyle(this.el.nativeElement,`top`),this.renderer.removeStyle(this.el.nativeElement,`bottom`),this.fixed=!1,this.topState=!1,this.bottomState=!1)}clearPositionStyles(){this.renderer.removeStyle(this.el.nativeElement,`left`),this.renderer.removeStyle(this.el.nativeElement,`top`),this.renderer.removeStyle(this.el.nativeElement,`bottom`),this.renderer.removeStyle(this.el.nativeElement,`margin-bottom`)}resetLayout(){this.unfix(),this.unbind(),this.clearPositionStyles(),this.renderer.removeStyle(this.el.nativeElement,`margin-top`),this.containerEl&&(this.renderer.removeStyle(this.containerEl,`height`),this.renderer.removeStyle(this.containerEl,`min-height`)),this.renderer.removeStyle(this.el.nativeElement,`width`),this.renderer.removeStyle(this.el.nativeElement,`height`),this.fixed=!1,this.bound=!1,this.topState=!1,this.bottomState=!1}reset(){this.resetLayout(),this.cache=null}static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵdir=Ve({type:n,selectors:[[``,`suiSticky`,``]],hostVars:12,hostBindings:function(a,s){a&2&&po$1(`ui`,s.classUi)(`sticky`,s.classSticky)(`fixed`,s.fixed)(`bound`,s.bound)(`top`,s.topState)(`bottom`,s.bottomState)},inputs:{suiContext:`suiContext`,suiScrollContext:`suiScrollContext`,suiOffset:`suiOffset`,suiBottomOffset:`suiBottomOffset`,suiPushing:`suiPushing`,suiSetSize:`suiSetSize`,suiJitter:`suiJitter`,suiObserveChanges:`suiObserveChanges`},outputs:{suiOnReposition:`suiOnReposition`,suiOnScroll:`suiOnScroll`,suiOnStick:`suiOnStick`,suiOnUnstick:`suiOnUnstick`,suiOnTop:`suiOnTop`,suiOnBottom:`suiOnBottom`},exportAs:[`suiSticky`]})}}return KT([ve$1()],n.prototype,`suiPushing`,void 0),KT([ve$1()],n.prototype,`suiSetSize`,void 0),KT([ve$1()],n.prototype,`suiObserveChanges`,void 0),n})();var Bd=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵmod=Cn({type:n})}static{this.ɵinj=bt({imports:[rl$1]})}}return n})();var At=class{constructor(){this.stuck=!1}};var Od=(()=>{class n extends At{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-sticky-sticky-example`]],standalone:!1,features:[uo$1],decls:16,vars:1,consts:[[`context`,``],[`sui-segment`,``],[1,`sticky-content`],[`type`,`paragraph`],[`sui-rail`,``,`suiLocation`,`right`,`suiInternal`,``],[`sui-segment`,``,`suiSticky`,``,3,`suiContext`],[`sui-header`,``],[`type`,`image`]],template:function(a,s){if(a&1&&(rs$1(0,`div`,1,0)(2,`div`,2),Hh(3,`doc-wireframe`,3)(4,`doc-wireframe`,3)(5,`doc-wireframe`,3)(6,`doc-wireframe`,3)(7,`doc-wireframe`,3)(8,`doc-wireframe`,3)(9,`doc-wireframe`,3)(10,`doc-wireframe`,3),Fu(),rs$1(11,`div`,4)(12,`div`,5)(13,`h3`,6),RC(14,`Stuck Content`),Fu(),Hh(15,`doc-wireframe`,7),Fu()()()),a&2){let u=cC(1);HD(12),Bh$1(`suiContext`,u)}},dependencies:[Dr$1,Ys$1,ze,$t,Qe],encapsulation:2,changeDetection:1})}}return n})();var Ld=(()=>{class n extends At{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-sticky-pushing-example`]],standalone:!1,features:[uo$1],decls:16,vars:1,consts:[[`context`,``],[`sui-segment`,``],[1,`sticky-content`],[`type`,`paragraph`],[`sui-rail`,``,`suiLocation`,`right`,`suiInternal`,``],[`sui-segment`,``,`suiSticky`,``,`suiPushing`,``,3,`suiContext`],[`sui-header`,``],[`type`,`image`]],template:function(a,s){if(a&1&&(rs$1(0,`div`,1,0)(2,`div`,2),Hh(3,`doc-wireframe`,3)(4,`doc-wireframe`,3)(5,`doc-wireframe`,3)(6,`doc-wireframe`,3)(7,`doc-wireframe`,3)(8,`doc-wireframe`,3)(9,`doc-wireframe`,3)(10,`doc-wireframe`,3),Fu(),rs$1(11,`div`,4)(12,`div`,5)(13,`h3`,6),RC(14,`Stuck Content`),Fu(),Hh(15,`doc-wireframe`,7),Fu()()()),a&2){let u=cC(1);HD(12),Bh$1(`suiContext`,u)}},dependencies:[Dr$1,Ys$1,ze,$t,Qe],encapsulation:2,changeDetection:1})}}return n})();var Hd=(()=>{class n extends At{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-sticky-offset-example`]],standalone:!1,features:[uo$1],decls:16,vars:2,consts:[[`context`,``],[`sui-segment`,``],[1,`sticky-content`],[`type`,`paragraph`],[`sui-rail`,``,`suiLocation`,`right`,`suiInternal`,``],[`sui-segment`,``,`suiSticky`,``,3,`suiContext`,`suiOffset`],[`sui-header`,``],[`type`,`image`]],template:function(a,s){if(a&1&&(rs$1(0,`div`,1,0)(2,`div`,2),Hh(3,`doc-wireframe`,3)(4,`doc-wireframe`,3)(5,`doc-wireframe`,3)(6,`doc-wireframe`,3)(7,`doc-wireframe`,3)(8,`doc-wireframe`,3)(9,`doc-wireframe`,3)(10,`doc-wireframe`,3),Fu(),rs$1(11,`div`,4)(12,`div`,5)(13,`h3`,6),RC(14,`Stuck Content`),Fu(),Hh(15,`doc-wireframe`,7),Fu()()()),a&2){let u=cC(1);HD(12),Bh$1(`suiContext`,u)(`suiOffset`,50)}},dependencies:[Dr$1,Ys$1,ze,$t,Qe],encapsulation:2,changeDetection:1})}}return n})();var Rd=(()=>{class n extends At{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-sticky-events-example`]],standalone:!1,features:[uo$1],decls:15,vars:2,consts:[[`context`,``],[`sui-segment`,``],[1,`sticky-content`],[`type`,`paragraph`],[`sui-rail`,``,`suiLocation`,`right`,`suiInternal`,``],[`sui-segment`,``,`suiSticky`,``,3,`suiOnStick`,`suiOnUnstick`,`suiContext`],[`sui-header`,``]],template:function(a,s){if(a&1&&(rs$1(0,`div`,1,0)(2,`div`,2),Hh(3,`doc-wireframe`,3)(4,`doc-wireframe`,3)(5,`doc-wireframe`,3)(6,`doc-wireframe`,3)(7,`doc-wireframe`,3)(8,`doc-wireframe`,3)(9,`doc-wireframe`,3)(10,`doc-wireframe`,3),Fu(),rs$1(11,`div`,4)(12,`div`,5),Wh(`suiOnStick`,function(){return s.stuck=!0})(`suiOnUnstick`,function(){return s.stuck=!1}),rs$1(13,`h3`,6),RC(14),Fu()()()()),a&2){let u=cC(1);HD(12),Bh$1(`suiContext`,u),HD(2),lg$1(s.stuck?`Stuck`:`Not stuck`)}},dependencies:[Dr$1,Ys$1,ze,$t,Qe],encapsulation:2,changeDetection:1})}}return n})();var Wd=(()=>{class n extends At{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-sticky-scroll-context-example`]],standalone:!1,features:[uo$1],decls:16,vars:1,consts:[[`context`,``],[`id`,`sticky-scroll-example`,1,`sticky-scroll`],[`sui-segment`,``],[1,`sticky-content`],[`type`,`paragraph`],[`sui-rail`,``,`suiLocation`,`right`,`suiInternal`,``],[`sui-segment`,``,`suiSticky`,``,`suiScrollContext`,`#sticky-scroll-example`,3,`suiContext`],[`sui-header`,``]],template:function(a,s){if(a&1&&(rs$1(0,`div`,1)(1,`div`,2,0)(3,`div`,3),Hh(4,`doc-wireframe`,4)(5,`doc-wireframe`,4)(6,`doc-wireframe`,4)(7,`doc-wireframe`,4)(8,`doc-wireframe`,4)(9,`doc-wireframe`,4)(10,`doc-wireframe`,4)(11,`doc-wireframe`,4),Fu(),rs$1(12,`div`,5)(13,`div`,6)(14,`h3`,7),RC(15,`Stuck Content`),Fu()()()()()),a&2){let u=cC(2);HD(13),Bh$1(`suiContext`,u)}},dependencies:[Dr$1,Ys$1,ze,$t,Qe],encapsulation:2,changeDetection:1})}}return n})();function D1(n,l){n&1&&(rs$1(0,`div`,7),Hh(1,`doc-sticky-sticky-example`),Fu())}function w1(n,l){n&1&&(rs$1(0,`div`,7),Hh(1,`doc-sticky-pushing-example`),Fu())}function T1(n,l){n&1&&(rs$1(0,`div`,7),Hh(1,`doc-sticky-offset-example`),Fu())}function M1(n,l){n&1&&(rs$1(0,`div`,7),Hh(1,`doc-sticky-events-example`),Fu())}function I1(n,l){n&1&&(rs$1(0,`div`,7),Hh(1,`doc-sticky-scroll-context-example`),Fu())}function k1(n,l){if(n&1&&(rs$1(0,`div`)(1,`h2`,2),RC(2,`Types`),Fu(),rs$1(3,`doc-code-sample`,3)(4,`h3`,4),RC(5,`Sticky`),Fu(),rs$1(6,`p`),RC(7,`Sticky content stays fixed to the viewport while its context is visible`),Fu(),rs$1(8,`div`,5),RC(9,` Scroll the page to see the content stick. A sticky is usually placed in a `),rs$1(10,`code`),RC(11,`rail`),Fu(),RC(12,`, and its `),rs$1(13,`code`),RC(14,`suiContext`),Fu(),RC(15,` is the element whose bounds it stays within. `),Fu(),Lh$1(16,D1,2,0,`ng-template`,6),Fu(),Hh(17,`br`),rs$1(18,`h2`,2),RC(19,`Variations`),Fu(),rs$1(20,`doc-code-sample`,3)(21,`h3`,4),RC(22,`Pushing`),Fu(),rs$1(23,`p`),RC(24,`Sticky content can push the page up when you scroll back, instead of returning to its original position straight away`),Fu(),Lh$1(25,w1,2,0,`ng-template`,6),Fu(),rs$1(26,`doc-code-sample`,3)(27,`h3`,4),RC(28,`Offset`),Fu(),rs$1(29,`p`),RC(30,`Sticky content can be offset from the top of the viewport, for example to sit below a fixed menu`),Fu(),Lh$1(31,T1,2,0,`ng-template`,6),Fu(),rs$1(32,`doc-code-sample`,3)(33,`h3`,4),RC(34,`Events`),Fu(),rs$1(35,`p`),RC(36,`A sticky element reports when it sticks and unsticks`),Fu(),Lh$1(37,M1,2,0,`ng-template`,6),Fu(),rs$1(38,`doc-code-sample`,3)(39,`h3`,4),RC(40,`Scroll Context`),Fu(),rs$1(41,`p`),RC(42,`A sticky can stick inside a scrolling element instead of the page`),Fu(),rs$1(43,`div`,5)(44,`code`),RC(45,`suiScrollContext`),Fu(),RC(46,` takes a CSS selector for the scrolling element. `),Fu(),Lh$1(47,I1,2,0,`ng-template`,6),Fu()()),n&2){let o=tC();HD(3),Bh$1(`templateCode`,o.snippetSticky),HD(17),Bh$1(`templateCode`,o.snippetPushing),HD(6),Bh$1(`templateCode`,o.snippetOffset),HD(6),Bh$1(`templateCode`,o.snippetEvents),HD(6),Bh$1(`templateCode`,o.snippetScrollContext)}}function P1(n,l){n&1&&(rs$1(0,`div`)(1,`h2`,2),RC(2,`suiSticky`),Fu(),rs$1(3,`h4`,4),RC(4,`Properties`),Fu(),rs$1(5,`table`,8)(6,`thead`)(7,`tr`)(8,`th`),RC(9,`Property`),Fu(),rs$1(10,`th`),RC(11,`Description`),Fu(),rs$1(12,`th`),RC(13,`Type`),Fu(),rs$1(14,`th`),RC(15,`Default`),Fu()()(),rs$1(16,`tbody`)(17,`tr`)(18,`td`),RC(19,` suiContext `),Fu(),rs$1(20,`td`),RC(21,` The element (or CSS selector) the sticky stays within. Defaults to the sticky's offset parent `),Fu(),rs$1(22,`td`)(23,`div`,9),RC(24,` string | HTMLElement `),Fu()(),rs$1(25,`td`)(26,`div`,10),RC(27,` null `),Fu()()(),rs$1(28,`tr`)(29,`td`),RC(30,` suiScrollContext `),Fu(),rs$1(31,`td`),RC(32,` The scrolling element, as a CSS selector, or `),rs$1(33,`code`),RC(34,`'window'`),Fu()(),rs$1(35,`td`)(36,`div`,9),RC(37,` string `),Fu()(),rs$1(38,`td`)(39,`div`,10),RC(40,` 'window' `),Fu()()(),rs$1(41,`tr`)(42,`td`),RC(43,` suiOffset `),Fu(),rs$1(44,`td`),RC(45,` Pixels between the sticky and the top of the scroll context when stuck `),Fu(),rs$1(46,`td`)(47,`div`,9),RC(48,` number `),Fu()(),rs$1(49,`td`)(50,`div`,10),RC(51,` 0 `),Fu()()(),rs$1(52,`tr`)(53,`td`),RC(54,` suiBottomOffset `),Fu(),rs$1(55,`td`),RC(56,` Pixels between the sticky and the bottom of the scroll context when pushing `),Fu(),rs$1(57,`td`)(58,`div`,9),RC(59,` number `),Fu()(),rs$1(60,`td`)(61,`div`,10),RC(62,` 0 `),Fu()()(),rs$1(63,`tr`)(64,`td`),RC(65,` suiPushing `),Fu(),rs$1(66,`td`),RC(67,` Push the page up when scrolling back instead of returning to its position `),Fu(),rs$1(68,`td`)(69,`div`,9),RC(70,` boolean `),Fu()(),rs$1(71,`td`)(72,`div`,10),RC(73,` false `),Fu()()(),rs$1(74,`tr`)(75,`td`),RC(76,` suiSetSize `),Fu(),rs$1(77,`td`),RC(78,` Keep the sticky's width and height when it becomes fixed `),Fu(),rs$1(79,`td`)(80,`div`,9),RC(81,` boolean `),Fu()(),rs$1(82,`td`)(83,`div`,10),RC(84,` true `),Fu()()(),rs$1(85,`tr`)(86,`td`),RC(87,` suiJitter `),Fu(),rs$1(88,`td`),RC(89,` Pixel tolerance before the container height is corrected `),Fu(),rs$1(90,`td`)(91,`div`,9),RC(92,` number `),Fu()(),rs$1(93,`td`)(94,`div`,10),RC(95,` 5 `),Fu()()(),rs$1(96,`tr`)(97,`td`),RC(98,` suiObserveChanges `),Fu(),rs$1(99,`td`),RC(100,` Recalculate positions when the content of the sticky or its context changes `),Fu(),rs$1(101,`td`)(102,`div`,9),RC(103,` boolean `),Fu()(),rs$1(104,`td`)(105,`div`,10),RC(106,` false `),Fu()()()()(),rs$1(107,`h4`,4),RC(108,`Events`),Fu(),rs$1(109,`table`,8)(110,`thead`)(111,`tr`)(112,`th`),RC(113,`Event`),Fu(),rs$1(114,`th`),RC(115,`Description`),Fu(),rs$1(116,`th`),RC(117,`Type`),Fu()()(),rs$1(118,`tbody`)(119,`tr`)(120,`td`),RC(121,` suiOnStick `),Fu(),rs$1(122,`td`),RC(123,` Emitted when the element becomes fixed to the viewport `),Fu(),rs$1(124,`td`)(125,`div`,9),RC(126,` EventEmitter<void> `),Fu()()(),rs$1(127,`tr`)(128,`td`),RC(129,` suiOnUnstick `),Fu(),rs$1(130,`td`),RC(131,` Emitted when the element is no longer fixed `),Fu(),rs$1(132,`td`)(133,`div`,9),RC(134,` EventEmitter<void> `),Fu()()(),rs$1(135,`tr`)(136,`td`),RC(137,` suiOnTop `),Fu(),rs$1(138,`td`),RC(139,` Emitted when the element returns to the top of its context `),Fu(),rs$1(140,`td`)(141,`div`,9),RC(142,` EventEmitter<void> `),Fu()()(),rs$1(143,`tr`)(144,`td`),RC(145,` suiOnBottom `),Fu(),rs$1(146,`td`),RC(147,` Emitted when the element is bound to the bottom of its context `),Fu(),rs$1(148,`td`)(149,`div`,9),RC(150,` EventEmitter<void> `),Fu()()(),rs$1(151,`tr`)(152,`td`),RC(153,` suiOnScroll `),Fu(),rs$1(154,`td`),RC(155,` Emitted on every scroll of the scroll context `),Fu(),rs$1(156,`td`)(157,`div`,9),RC(158,` EventEmitter<void> `),Fu()()(),rs$1(159,`tr`)(160,`td`),RC(161,` suiOnReposition `),Fu(),rs$1(162,`td`),RC(163,` Emitted when positions are recalculated `),Fu(),rs$1(164,`td`)(165,`div`,9),RC(166,` EventEmitter<void> `),Fu()()()()(),rs$1(167,`h4`,4),RC(168,`Methods`),Fu(),rs$1(169,`table`,8)(170,`thead`)(171,`tr`)(172,`th`),RC(173,`Method`),Fu(),rs$1(174,`th`),RC(175,`Description`),Fu()()(),rs$1(176,`tbody`)(177,`tr`)(178,`td`),RC(179,` refresh(hard?) `),Fu(),rs$1(180,`td`),RC(181,` Recalculates the sticky positions, e.g. after the page layout changes `),Fu()()()()())}var zd=(()=>{class n{constructor(o){this.snippetSticky=kd,this.snippetPushing=Pd,this.snippetOffset=Ad,this.snippetEvents=Fd,this.snippetScrollContext=Vd,o.setTitle(`Sticky | Ngx Semantic`)}static{this.ɵfac=function(a){return new(a||n)(Ce(tV))}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-sticky`]],standalone:!1,decls:3,vars:2,consts:[[`header`,`Sticky`,`subHeader`,`Sticky content stays fixed to the browser viewport while another column of content is visible on the page`,`semanticUrl`,`https://semantic-ui.com/modules/sticky.html`],[4,`docPageContent`],[`sui-header`,``,`suiDividing`,``],[3,`templateCode`],[`sui-header`,``],[`sui-message`,``,`suiState`,`info`],[`docDemo`,``],[1,`sticky-demo`],[`sui-table`,``,`suiCelled`,``,`suiDefinition`,``],[`sui-label`,``,`suiColour`,`teal`],[`sui-label`,``,`suiColour`,`grey`]],template:function(a,s){a&1&&(rs$1(0,`doc-page`,0),Lh$1(1,k1,48,5,`div`,1)(2,P1,182,0,`div`,1),Fu()),a&2&&(HD(),Bh$1(`docPageContent`,`definition`),HD(),Bh$1(`docPageContent`,`api`))},dependencies:[wr$1,vr$1,Ri,Oi,fi,U$1,Ys$1,li,Od,Ld,Hd,Rd,Wd],styles:[`[_nghost-%COMP%]     .sticky-demo .sticky-content{width:60%}[_nghost-%COMP%]     .sticky-demo .sticky-scroll{height:22rem;overflow-y:auto}`],changeDetection:1})}}return n})();var Nd=`<div sui-buttons
     suiSize="small">
  <button sui-button (click)="run('scale')">Scale</button>
</div>
<div class="transition-stage">
  <sui-transition
      [suiAnimation]="animation"
      [(suiVisible)]="visible">
    <img sui-image
         suiSize="small"
         src="assets/images/wireframes/image.png">
  </sui-transition>
</div>
`;var jd=`<div sui-buttons
     suiSize="small">
  <button sui-button (click)="run('zoom')">Zoom</button>
</div>
<div class="transition-stage">
  <sui-transition
      [suiAnimation]="animation"
      [(suiVisible)]="visible">
    <img sui-image
         suiSize="small"
         src="assets/images/wireframes/image.png">
  </sui-transition>
</div>
`;var Ud=`<div sui-buttons
     suiSize="small">
  <button sui-button (click)="run('fade')">Fade</button>
  <button sui-button (click)="run('fade up')">Fade Up</button>
  <button sui-button (click)="run('fade down')">Fade Down</button>
  <button sui-button (click)="run('fade left')">Fade Left</button>
  <button sui-button (click)="run('fade right')">Fade Right</button>
</div>
<div class="transition-stage">
  <sui-transition
      [suiAnimation]="animation"
      [(suiVisible)]="visible">
    <img sui-image
         suiSize="small"
         src="assets/images/wireframes/image.png">
  </sui-transition>
</div>
`;var $d=`<div sui-buttons
     suiSize="small">
  <button sui-button (click)="run('horizontal flip')">Horizontal Flip</button>
  <button sui-button (click)="run('vertical flip')">Vertical Flip</button>
</div>
<div class="transition-stage">
  <sui-transition
      [suiAnimation]="animation"
      [(suiVisible)]="visible">
    <img sui-image
         suiSize="small"
         src="assets/images/wireframes/image.png">
  </sui-transition>
</div>
`;var Yd=`<div sui-buttons
     suiSize="small">
  <button sui-button (click)="run('drop')">Drop</button>
</div>
<div class="transition-stage">
  <sui-transition
      [suiAnimation]="animation"
      [(suiVisible)]="visible">
    <img sui-image
         suiSize="small"
         src="assets/images/wireframes/image.png">
  </sui-transition>
</div>
`;var Gd=`<div sui-buttons
     suiSize="small">
  <button sui-button (click)="run('fly left')">Fly Left</button>
  <button sui-button (click)="run('fly right')">Fly Right</button>
  <button sui-button (click)="run('fly up')">Fly Up</button>
  <button sui-button (click)="run('fly down')">Fly Down</button>
</div>
<div class="transition-stage">
  <sui-transition
      [suiAnimation]="animation"
      [(suiVisible)]="visible">
    <img sui-image
         suiSize="small"
         src="assets/images/wireframes/image.png">
  </sui-transition>
</div>
`;var Xd=`<div sui-buttons
     suiSize="small">
  <button sui-button (click)="run('swing left')">Swing Left</button>
  <button sui-button (click)="run('swing right')">Swing Right</button>
  <button sui-button (click)="run('swing up')">Swing Up</button>
  <button sui-button (click)="run('swing down')">Swing Down</button>
</div>
<div class="transition-stage">
  <sui-transition
      [suiAnimation]="animation"
      [(suiVisible)]="visible">
    <img sui-image
         suiSize="small"
         src="assets/images/wireframes/image.png">
  </sui-transition>
</div>
`;var Jd=`<div sui-buttons
     suiSize="small">
  <button sui-button (click)="run('browse')">Browse</button>
  <button sui-button (click)="run('browse right')">Browse Right</button>
</div>
<div class="transition-stage">
  <sui-transition
      [suiAnimation]="animation"
      [(suiVisible)]="visible">
    <img sui-image
         suiSize="small"
         src="assets/images/wireframes/image.png">
  </sui-transition>
</div>
`;var Kd=`<div sui-buttons
     suiSize="small">
  <button sui-button (click)="run('slide down')">Slide Down</button>
  <button sui-button (click)="run('slide up')">Slide Up</button>
  <button sui-button (click)="run('slide left')">Slide Left</button>
  <button sui-button (click)="run('slide right')">Slide Right</button>
</div>
<div class="transition-stage">
  <sui-transition
      [suiAnimation]="animation"
      [(suiVisible)]="visible">
    <img sui-image
         suiSize="small"
         src="assets/images/wireframes/image.png">
  </sui-transition>
</div>
`;var Zd=`<div sui-buttons
     suiSize="small">
  <button sui-button (click)="play('jiggle')">Jiggle</button>
  <button sui-button (click)="play('flash')">Flash</button>
  <button sui-button (click)="play('shake')">Shake</button>
  <button sui-button (click)="play('pulse')">Pulse</button>
  <button sui-button (click)="play('tada')">Tada</button>
  <button sui-button (click)="play('bounce')">Bounce</button>
  <button sui-button (click)="play('glow')">Glow</button>
</div>
<div class="transition-stage">
  <sui-transition
      [suiAnimation]="animation"
      [suiPlay]="playCount">
    <img sui-image
         suiSize="small"
         src="assets/images/wireframes/image.png">
  </sui-transition>
</div>
`;var qd=`animation = 'pulse';
playCount = 0;

play(animation: string): void {
  this.animation = animation;
  // incrementing suiPlay replays the current static animation
  this.playCount++;
}
`;var Qd=`<button sui-button
        (click)="visible = !visible">
  {{ visible ? 'Hide' : 'Show' }}
</button>
<div class="transition-stage">
  <sui-transition
      suiAnimation="scale"
      [(suiVisible)]="visible">
    <img sui-image
         suiSize="small"
         src="assets/images/wireframes/image.png">
  </sui-transition>
</div>
`;var em=`<div sui-buttons
     suiSize="small">
  <button sui-button (click)="run('horizontal flip in')">Horizontal Flip In</button>
  <button sui-button (click)="run('vertical flip out')">Vertical Flip Out</button>
</div>
<div class="transition-stage">
  <sui-transition
      [suiAnimation]="animation"
      [(suiVisible)]="visible">
    <img sui-image
         suiSize="small"
         src="assets/images/wireframes/image.png">
  </sui-transition>
</div>
`;var tm=`<div sui-buttons
     suiSize="small">
  <button sui-button (click)="duration = 200; visible = !visible">200ms</button>
  <button sui-button (click)="duration = '1s'; visible = !visible">1s</button>
  <button sui-button (click)="duration = '3s'; visible = !visible">3s</button>
</div>
<div class="transition-stage">
  <sui-transition
      suiAnimation="fade up"
      [suiDuration]="duration"
      [(suiVisible)]="visible">
    <img sui-image
         suiSize="small"
         src="assets/images/wireframes/image.png">
  </sui-transition>
</div>
`;var im=`<div sui-buttons
     suiSize="small">
  <button sui-button (click)="leaf.show()">Show</button>
  <button sui-button (click)="leaf.hide()">Hide</button>
  <button sui-button (click)="leaf.toggle()">Toggle</button>
  <button sui-button (click)="leaf.stop()">Stop</button>
</div>
<div class="transition-stage">
  <sui-transition
      #leaf="suiTransition"
      suiAnimation="swing down"
      suiDuration="2s"
      [(suiVisible)]="visible">
    <img sui-image
         suiSize="small"
         src="assets/images/wireframes/image.png">
  </sui-transition>
</div>
`;var nm=`<button sui-button
        (click)="visible = !visible">
  Toggle
</button>
<div class="transition-stage">
  <sui-transition
      suiAnimation="drop"
      [(suiVisible)]="visible"
      (suiAnimationStart)="log('Animation started')"
      (suiAnimationComplete)="log('Animation complete')"
      (suiOnShow)="log('Shown')"
      (suiOnHide)="log('Hidden')">
    <img sui-image
         suiSize="small"
         src="assets/images/wireframes/image.png">
  </sui-transition>
</div>
<div sui-segment>
  @for (entry of events; track $index) {
    <div>{{ entry }}</div>
  } @empty {
    <em>No events yet</em>
  }
</div>
`;var om=`visible = true;
events: string[] = [];

log(event: string): void {
  this.events = [event, ...this.events].slice(0, 6);
}
`;var am=`<div sui-buttons
     suiSize="small">
  <button sui-button (click)="visible = !visible">Toggle</button>
  <button sui-button
          [suiActive]="disabled"
          suiToggle
          (click)="disabled = !disabled">
    {{ disabled ? 'Animations disabled' : 'Animations enabled' }}
  </button>
</div>
<div class="transition-stage">
  <sui-transition
      suiAnimation="fly left"
      [suiDisabled]="disabled"
      [(suiVisible)]="visible">
    <img sui-image
         suiSize="small"
         src="assets/images/wireframes/image.png">
  </sui-transition>
</div>
`;var wi=(()=>{class n{static ɵfac=function(a){return new(a||n)};static ɵprov=qe({token:n,factory:()=>g(K1)})}return n})();var Ci=class{};var K1=(()=>{class n extends wi{animationModuleType=g(Ly,{optional:!0});_nextAnimationId=0;_renderer;constructor(o,a){super();let s={id:`0`,encapsulation:Pe.None,styles:[],data:{animation:[]}};if(this._renderer=o.createRenderer(a.body,s),this.animationModuleType===null&&!q1(this._renderer))throw new D(3600,!1)}build(o){let a=this._nextAnimationId;this._nextAnimationId++;let s=Array.isArray(o)?si(o):o;return sm(this._renderer,null,a,`register`,[s]),new _i(a,this._renderer)}static ɵfac=function(a){return new(a||n)(T(mn),T(Y))};static ɵprov=x({token:n,factory:n.ɵfac,providedIn:`root`})}return n})();var _i=class extends Ci{_id;_renderer;constructor(l,o){super(),this._id=l,this._renderer=o}create(l,o){return new Di(this._id,l,o||{},this._renderer)}};var Di=class{id;element;_renderer;parentPlayer=null;_started=!1;constructor(l,o,a,s){this.id=l,this.element=o,this._renderer=s,this._command(`create`,a)}_listen(l,o){return this._renderer.listen(this.element,`@@${this.id}:${l}`,o)}_command(l,...o){sm(this._renderer,this.element,this.id,l,o)}onDone(l){this._listen(`done`,l)}onStart(l){this._listen(`start`,l)}onDestroy(l){this._listen(`destroy`,l)}init(){this._command(`init`)}hasStarted(){return this._started}play(){this._command(`play`),this._started=!0}pause(){this._command(`pause`)}restart(){this._command(`restart`)}finish(){this._command(`finish`)}destroy(){this._command(`destroy`)}reset(){this._command(`reset`),this._started=!1}setPosition(l){this._command(`setPosition`,l)}getPosition(){return Z1(this._renderer)?.engine?.players[this.id]?.getPosition()??0}totalTime=0};function sm(n,l,o,a,s){n.setProperty(l,`@@${o}:${a}`,s)}function Z1(n){let l=n.ɵtype;return l===0?n:l===1?n.animationRenderer:null}function q1(n){let l=n.ɵtype;return l===0||l===1}function rm(n){if(typeof n==`number`)return Number.isFinite(n)?`${n}ms`:`500ms`;let l=String(n).trim();return l?/^\d+(\.\d+)?(ms|s)$/i.test(l)?l:/^\d+(\.\d+)?$/.test(l)?`${l}ms`:l:`500ms`}function Ti(n){let l=n.trim().toLowerCase().replace(/\s+/g,` `),o=null,a=l;return a.endsWith(` in`)?(o=`in`,a=a.slice(0,-3).trim()):a.endsWith(` out`)&&(o=`out`,a=a.slice(0,-4).trim()),{baseName:a,explicitDirection:o}}function Q1(n,l,o){return n===`in`||n===`out`?n:l===`in`?`in`:l===`out`?`out`:o?`in`:`out`}var eg=/* @__PURE__ */ new Set([`jiggle`,`flash`,`shake`,`pulse`,`tada`,`bounce`,`glow`]);function mi(n){return eg.has(n)}var M=`cubic-bezier(0.4, 0, 0.2, 1)`;var dm={scale:{enter:n=>[ni({opacity:0,transform:`scale(0)`,offset:0}),ti(`${n} ${M}`,ni({opacity:1,transform:`scale(1)`}))],leave:n=>[ni({opacity:1,transform:`scale(1)`,offset:0}),ti(`${n} ${M}`,ni({opacity:0,transform:`scale(0)`}))]},zoom:{enter:n=>[ni({opacity:0,transform:`scale(0.35)`,offset:0}),ti(`${n} ${M}`,ni({opacity:1,transform:`scale(1)`}))],leave:n=>[ni({opacity:1,transform:`scale(1)`,offset:0}),ti(`${n} ${M}`,ni({opacity:0,transform:`scale(0.35)`}))]},fade:{enter:n=>[ni({opacity:0,offset:0}),ti(`${n} ${M}`,ni({opacity:1}))],leave:n=>[ni({opacity:1,offset:0}),ti(`${n} ${M}`,ni({opacity:0}))]},"fade up":{enter:n=>[ni({opacity:0,transform:`translateY(0.75rem)`,offset:0}),ti(`${n} ${M}`,ni({opacity:1,transform:`none`}))],leave:n=>[ni({opacity:1,transform:`none`,offset:0}),ti(`${n} ${M}`,ni({opacity:0,transform:`translateY(0.75rem)`}))]},"fade down":{enter:n=>[ni({opacity:0,transform:`translateY(-0.75rem)`,offset:0}),ti(`${n} ${M}`,ni({opacity:1,transform:`none`}))],leave:n=>[ni({opacity:1,transform:`none`,offset:0}),ti(`${n} ${M}`,ni({opacity:0,transform:`translateY(-0.75rem)`}))]},"fade left":{enter:n=>[ni({opacity:0,transform:`translateX(0.75rem)`,offset:0}),ti(`${n} ${M}`,ni({opacity:1,transform:`none`}))],leave:n=>[ni({opacity:1,transform:`none`,offset:0}),ti(`${n} ${M}`,ni({opacity:0,transform:`translateX(0.75rem)`}))]},"fade right":{enter:n=>[ni({opacity:0,transform:`translateX(-0.75rem)`,offset:0}),ti(`${n} ${M}`,ni({opacity:1,transform:`none`}))],leave:n=>[ni({opacity:1,transform:`none`,offset:0}),ti(`${n} ${M}`,ni({opacity:0,transform:`translateX(-0.75rem)`}))]},"horizontal flip":{enter:n=>[ni({opacity:0,transform:`perspective(600px) rotateY(-90deg)`,offset:0}),ti(`${n} ${M}`,ni({opacity:1,transform:`perspective(600px) rotateY(0deg)`}))],leave:n=>[ni({opacity:1,transform:`perspective(600px) rotateY(0deg)`,offset:0}),ti(`${n} ${M}`,ni({opacity:0,transform:`perspective(600px) rotateY(90deg)`}))]},"vertical flip":{enter:n=>[ni({opacity:0,transform:`perspective(600px) rotateX(-90deg)`,offset:0}),ti(`${n} ${M}`,ni({opacity:1,transform:`perspective(600px) rotateX(0deg)`}))],leave:n=>[ni({opacity:1,transform:`perspective(600px) rotateX(0deg)`,offset:0}),ti(`${n} ${M}`,ni({opacity:0,transform:`perspective(600px) rotateX(90deg)`}))]},drop:{enter:n=>[ni({opacity:0,transform:`translateY(-120%)`,offset:0}),ti(`${n} ${M}`,ni({opacity:1,transform:`none`}))],leave:n=>[ni({opacity:1,transform:`none`,offset:0}),ti(`${n} ${M}`,ni({opacity:0,transform:`translateY(-120%)`}))]},"fly left":{enter:n=>[ni({opacity:0,transform:`translateX(120%)`,offset:0}),ti(`${n} ${M}`,ni({opacity:1,transform:`none`}))],leave:n=>[ni({opacity:1,transform:`none`,offset:0}),ti(`${n} ${M}`,ni({opacity:0,transform:`translateX(-120%)`}))]},"fly right":{enter:n=>[ni({opacity:0,transform:`translateX(-120%)`,offset:0}),ti(`${n} ${M}`,ni({opacity:1,transform:`none`}))],leave:n=>[ni({opacity:1,transform:`none`,offset:0}),ti(`${n} ${M}`,ni({opacity:0,transform:`translateX(120%)`}))]},"fly up":{enter:n=>[ni({opacity:0,transform:`translateY(120%)`,offset:0}),ti(`${n} ${M}`,ni({opacity:1,transform:`none`}))],leave:n=>[ni({opacity:1,transform:`none`,offset:0}),ti(`${n} ${M}`,ni({opacity:0,transform:`translateY(-120%)`}))]},"fly down":{enter:n=>[ni({opacity:0,transform:`translateY(-120%)`,offset:0}),ti(`${n} ${M}`,ni({opacity:1,transform:`none`}))],leave:n=>[ni({opacity:1,transform:`none`,offset:0}),ti(`${n} ${M}`,ni({opacity:0,transform:`translateY(120%)`}))]},"swing left":{enter:n=>[ni({opacity:0,transform:`rotate(-12deg)`,transformOrigin:`top center`,offset:0}),ti(`${n} ${M}`,ni({opacity:1,transform:`none`}))],leave:n=>[ni({opacity:1,transform:`none`,offset:0}),ti(`${n} ${M}`,ni({opacity:0,transform:`rotate(12deg)`,transformOrigin:`top center`}))]},"swing right":{enter:n=>[ni({opacity:0,transform:`rotate(12deg)`,transformOrigin:`top center`,offset:0}),ti(`${n} ${M}`,ni({opacity:1,transform:`none`}))],leave:n=>[ni({opacity:1,transform:`none`,offset:0}),ti(`${n} ${M}`,ni({opacity:0,transform:`rotate(-12deg)`,transformOrigin:`top center`}))]},"swing up":{enter:n=>[ni({opacity:0,transform:`rotate(-10deg)`,transformOrigin:`bottom center`,offset:0}),ti(`${n} ${M}`,ni({opacity:1,transform:`none`}))],leave:n=>[ni({opacity:1,transform:`none`,offset:0}),ti(`${n} ${M}`,ni({opacity:0,transform:`rotate(10deg)`,transformOrigin:`bottom center`}))]},"swing down":{enter:n=>[ni({opacity:0,transform:`rotate(10deg)`,transformOrigin:`top center`,offset:0}),ti(`${n} ${M}`,ni({opacity:1,transform:`none`}))],leave:n=>[ni({opacity:1,transform:`none`,offset:0}),ti(`${n} ${M}`,ni({opacity:0,transform:`rotate(-10deg)`,transformOrigin:`top center`}))]},browse:{enter:n=>[ni({opacity:0,transform:`translateX(-1rem) skewX(-6deg)`,offset:0}),ti(`${n} ${M}`,ni({opacity:1,transform:`none`}))],leave:n=>[ni({opacity:1,transform:`none`,offset:0}),ti(`${n} ${M}`,ni({opacity:0,transform:`translateX(1rem) skewX(6deg)`}))]},"browse right":{enter:n=>[ni({opacity:0,transform:`translateX(1rem) skewX(6deg)`,offset:0}),ti(`${n} ${M}`,ni({opacity:1,transform:`none`}))],leave:n=>[ni({opacity:1,transform:`none`,offset:0}),ti(`${n} ${M}`,ni({opacity:0,transform:`translateX(-1rem) skewX(-6deg)`}))]},"slide down":{enter:n=>[ni({opacity:0,transform:`translateY(-100%)`,offset:0}),ti(`${n} ${M}`,ni({opacity:1,transform:`none`}))],leave:n=>[ni({opacity:1,transform:`none`,offset:0}),ti(`${n} ${M}`,ni({opacity:0,transform:`translateY(-100%)`}))]},"slide up":{enter:n=>[ni({opacity:0,transform:`translateY(100%)`,offset:0}),ti(`${n} ${M}`,ni({opacity:1,transform:`none`}))],leave:n=>[ni({opacity:1,transform:`none`,offset:0}),ti(`${n} ${M}`,ni({opacity:0,transform:`translateY(100%)`}))]},"slide left":{enter:n=>[ni({opacity:0,transform:`translateX(100%)`,offset:0}),ti(`${n} ${M}`,ni({opacity:1,transform:`none`}))],leave:n=>[ni({opacity:1,transform:`none`,offset:0}),ti(`${n} ${M}`,ni({opacity:0,transform:`translateX(-100%)`}))]},"slide right":{enter:n=>[ni({opacity:0,transform:`translateX(-100%)`,offset:0}),ti(`${n} ${M}`,ni({opacity:1,transform:`none`}))],leave:n=>[ni({opacity:1,transform:`none`,offset:0}),ti(`${n} ${M}`,ni({opacity:0,transform:`translateX(100%)`}))]}};var lm=dm.fade;function mm(n){return mi(n)?lm:dm[n]??lm}function tg(n,l){return mm(n).enter(l)}function ig(n,l){return mm(n).leave(l)}function ng(n,l){if(!mi(n))return null;switch(n){case`pulse`:return[ni({transform:`scale(1)`,offset:0}),ti(`${l} ${M}`,ri([ni({transform:`scale(1)`,offset:0}),ni({transform:`scale(1.06)`,offset:.5}),ni({transform:`scale(1)`,offset:1})]))];case`shake`:return[ti(`${l} ${M}`,ri([ni({transform:`translateX(0)`,offset:0}),ni({transform:`translateX(-0.5rem)`,offset:.2}),ni({transform:`translateX(0.5rem)`,offset:.4}),ni({transform:`translateX(-0.35rem)`,offset:.6}),ni({transform:`translateX(0.35rem)`,offset:.8}),ni({transform:`translateX(0)`,offset:1})]))];case`jiggle`:return[ti(`${l} ${M}`,ri([ni({transform:`rotate(0deg)`,offset:0}),ni({transform:`rotate(-2.5deg)`,offset:.25}),ni({transform:`rotate(2.5deg)`,offset:.5}),ni({transform:`rotate(-1.5deg)`,offset:.75}),ni({transform:`rotate(0deg)`,offset:1})]))];case`flash`:return[ti(`${l} linear`,ri([ni({opacity:1,offset:0}),ni({opacity:.2,offset:.5}),ni({opacity:1,offset:1})]))];case`tada`:return[ti(`${l} ${M}`,ri([ni({transform:`scale(1) rotate(0deg)`,offset:0}),ni({transform:`scale(0.92) rotate(-2deg)`,offset:.1}),ni({transform:`scale(1.08) rotate(2deg)`,offset:.3}),ni({transform:`scale(1.02) rotate(-1deg)`,offset:.5}),ni({transform:`scale(1) rotate(0deg)`,offset:1})]))];case`bounce`:return[ti(`${l} ${M}`,ri([ni({transform:`translateY(0)`,offset:0}),ni({transform:`translateY(-0.6rem)`,offset:.35}),ni({transform:`translateY(0)`,offset:.55}),ni({transform:`translateY(-0.25rem)`,offset:.7}),ni({transform:`translateY(0)`,offset:.85}),ni({transform:`translateY(0)`,offset:1})]))];case`glow`:return[ti(`${l} ${M}`,ri([ni({boxShadow:`0 0 0 0 rgba(100, 180, 255, 0)`,offset:0}),ni({boxShadow:`0 0 1.25rem 0.25rem rgba(100, 180, 255, 0.45)`,offset:.5}),ni({boxShadow:`0 0 0 0 rgba(100, 180, 255, 0)`,offset:1})]))];default:return null}}var xe=(()=>{class n extends Un$1{constructor(){super(...arguments),this.builder=g(wi),this.el=g(Ie),this.renderer=g(yn),this.zone=g(U),this.cdr=g(Ng),this.suiAnimation=`fade`,this.suiDuration=500,this.suiDirection=`auto`,this.suiVisible=!0,this.suiPlay=0,this.suiDisabled=!1,this.suiVisibleChange=new tt,this.suiAnimationStart=new tt,this.suiAnimationComplete=new tt,this.suiOnShow=new tt,this.suiOnHide=new tt,this.animating=!1,this.hidden=!1,this.hostClassList=``,this.player=null,this.initialized=!1,this.lastVisible=!0,this.lastPlay=0}get classes(){return this.hostClassList}ngOnChanges(o){if(o.suiPlay&&(o.suiPlay.firstChange?this.lastPlay=this.suiPlay:this.suiPlay!==this.lastPlay&&(this.lastPlay=this.suiPlay,this.runStaticAnimation())),o.suiVisible){let a=this.suiVisible;if(!this.initialized){this.initialized=!0,this.lastVisible=a,this.applyImmediateVisibility(a),this.syncHostClasses();return}a!==this.lastVisible&&(this.lastVisible=a,this.runVisibilityTransition(a))}(o.suiAnimation||o.suiDuration||o.suiDirection||o.suiDisabled)&&this.syncHostClasses()}ngOnDestroy(){this.destroyPlayer()}show(){this.setVisible(!0)}hide(){this.setVisible(!1)}toggle(){this.setVisible(!this.suiVisible)}stop(){this.destroyPlayer(),this.animating=!1,this.syncHostClasses(),this.cdr.markForCheck()}playStatic(){this.runStaticAnimation()}setVisible(o){if(this.suiVisible!==o){if(this.suiVisible=o,this.suiVisibleChange.emit(o),!this.initialized){this.initialized=!0,this.lastVisible=o,this.applyImmediateVisibility(o),this.syncHostClasses(),this.cdr.markForCheck();return}this.lastVisible=o,this.runVisibilityTransition(o),this.cdr.markForCheck()}}runVisibilityTransition(o){if(this.suiDisabled){this.suiAnimationStart.emit(),this.applyImmediateVisibility(o),this.emitVisibilityCallbacks(o),this.cdr.markForCheck();return}let{baseName:a,explicitDirection:s}=Ti(this.suiAnimation),u=Q1(s,this.suiDirection,o),p=mi(a)?`fade`:a,g=rm(this.suiDuration),L=u===`in`?tg(p,g):ig(p,g);this.playSteps(L,o)}runStaticAnimation(){let{baseName:o}=Ti(this.suiAnimation);if(!mi(o)||this.suiDisabled)return;let a=ng(o,rm(this.suiDuration));a&&this.playSteps(a,!0,!0)}playSteps(o,a,s=!1){this.destroyPlayer(),this.animating=!0,a&&(this.hidden=!1),this.suiAnimationStart.emit(),this.syncHostClasses(),this.cdr.markForCheck();let p=this.builder.build(o).create(this.el.nativeElement);this.player=p,p.onDone(()=>{this.zone.run(()=>{this.player=null,this.animating=!1,a?(this.applyVisibleEndState(),this.hidden=!1):(this.applyHiddenEndState(),this.hidden=!0),this.suiAnimationComplete.emit(),s||(a?this.suiOnShow.emit():this.suiOnHide.emit()),this.syncHostClasses(),this.cdr.markForCheck()})}),p.play()}emitVisibilityCallbacks(o){this.suiAnimationComplete.emit(),o?this.suiOnShow.emit():this.suiOnHide.emit()}applyImmediateVisibility(o){this.destroyPlayer(),this.animating=!1,o?(this.applyVisibleEndState(),this.hidden=!1):(this.applyHiddenEndState(),this.hidden=!0),this.syncHostClasses()}applyVisibleEndState(){let o=this.el.nativeElement;this.renderer.setStyle(o,`opacity`,`1`),this.renderer.setStyle(o,`visibility`,`visible`),this.renderer.removeStyle(o,`transform`),this.renderer.removeStyle(o,`transform-origin`),this.renderer.removeStyle(o,`box-shadow`)}applyHiddenEndState(){let o=this.el.nativeElement;this.renderer.setStyle(o,`opacity`,`0`),this.renderer.setStyle(o,`visibility`,`hidden`),this.renderer.removeStyle(o,`transform`),this.renderer.removeStyle(o,`transform-origin`)}destroyPlayer(){this.player&&(this.player.destroy(),this.player=null)}syncHostClasses(){let{baseName:o}=Ti(this.suiAnimation),a=J.combineToClass([`transition`,...o.split(` `),J.getPropClass(this.animating,`animating`),J.getPropClass(this.suiDisabled,`disabled`),J.getPropClass(!this.hidden,`visible`),J.getPropClass(this.hidden,`hidden`)]);this.hostClassList=J.removeExcessWhitespace(a),this.syncClasses()}static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=(function(){return wI({type:n,selectors:[[`sui-transition`]],inputs:{suiAnimation:`suiAnimation`,suiDuration:`suiDuration`,suiDirection:`suiDirection`,suiVisible:`suiVisible`,suiPlay:`suiPlay`,suiDisabled:`suiDisabled`},outputs:{suiVisibleChange:`suiVisibleChange`,suiAnimationStart:`suiAnimationStart`,suiAnimationComplete:`suiAnimationComplete`,suiOnShow:`suiOnShow`,suiOnHide:`suiOnHide`},exportAs:[`suiTransition`],features:[uo$1,Zc],ngContentSelectors:[`*`],decls:1,vars:0,template:function(s,u){s&1&&(rC(),oC(0))},encapsulation:2})})()}}return KT([ve$1()],n.prototype,`suiVisible`,void 0),KT([ve$1()],n.prototype,`suiDisabled`,void 0),n})();var pm=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵmod=Cn({type:n})}static{this.ɵinj=bt({})}}return n})();function ag(n,l){if(n&1&&(rs$1(0,`div`),RC(1),Fu()),n&2){let o=l.$implicit;HD(),lg$1(o)}}function sg(n,l){n&1&&(rs$1(0,`em`),RC(1,`No events yet`),Fu())}var ce=class{constructor(){this.animation=`fade`,this.visible=!0,this.duration=500,this.disabled=!1,this.playCount=0,this.events=[]}run(l){this.animation=l,this.visible=!this.visible}play(l){this.animation=l,this.playCount++}log(l){this.events=[l,...this.events].slice(0,6)}};var um=(()=>{class n extends ce{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-transition-scale-example`]],standalone:!1,features:[uo$1],decls:6,vars:2,consts:[[`sui-buttons`,``,`suiSize`,`small`],[`sui-button`,``,3,`click`],[1,`transition-stage`],[3,`suiVisibleChange`,`suiAnimation`,`suiVisible`],[`sui-image`,``,`suiSize`,`small`,`src`,`assets/images/wireframes/image.png`]],template:function(a,s){a&1&&(rs$1(0,`div`,0)(1,`button`,1),Wh(`click`,function(){return s.run(`scale`)}),RC(2,`Scale`),Fu()(),rs$1(3,`div`,2)(4,`sui-transition`,3),hg$1(`suiVisibleChange`,function(p){return FC(s.visible,p)||(s.visible=p),p}),Hh(5,`img`,4),Fu()()),a&2&&(HD(4),Bh$1(`suiAnimation`,s.animation),pg$1(`suiVisible`,s.visible))},dependencies:[Ii,Di$1,z,xe],encapsulation:2,changeDetection:1})}}return n})();var cm=(()=>{class n extends ce{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-transition-zoom-example`]],standalone:!1,features:[uo$1],decls:6,vars:2,consts:[[`sui-buttons`,``,`suiSize`,`small`],[`sui-button`,``,3,`click`],[1,`transition-stage`],[3,`suiVisibleChange`,`suiAnimation`,`suiVisible`],[`sui-image`,``,`suiSize`,`small`,`src`,`assets/images/wireframes/image.png`]],template:function(a,s){a&1&&(rs$1(0,`div`,0)(1,`button`,1),Wh(`click`,function(){return s.run(`zoom`)}),RC(2,`Zoom`),Fu()(),rs$1(3,`div`,2)(4,`sui-transition`,3),hg$1(`suiVisibleChange`,function(p){return FC(s.visible,p)||(s.visible=p),p}),Hh(5,`img`,4),Fu()()),a&2&&(HD(4),Bh$1(`suiAnimation`,s.animation),pg$1(`suiVisible`,s.visible))},dependencies:[Ii,Di$1,z,xe],encapsulation:2,changeDetection:1})}}return n})();var hm=(()=>{class n extends ce{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-transition-fade-example`]],standalone:!1,features:[uo$1],decls:14,vars:2,consts:[[`sui-buttons`,``,`suiSize`,`small`],[`sui-button`,``,3,`click`],[1,`transition-stage`],[3,`suiVisibleChange`,`suiAnimation`,`suiVisible`],[`sui-image`,``,`suiSize`,`small`,`src`,`assets/images/wireframes/image.png`]],template:function(a,s){a&1&&(rs$1(0,`div`,0)(1,`button`,1),Wh(`click`,function(){return s.run(`fade`)}),RC(2,`Fade`),Fu(),rs$1(3,`button`,1),Wh(`click`,function(){return s.run(`fade up`)}),RC(4,`Fade Up`),Fu(),rs$1(5,`button`,1),Wh(`click`,function(){return s.run(`fade down`)}),RC(6,`Fade Down`),Fu(),rs$1(7,`button`,1),Wh(`click`,function(){return s.run(`fade left`)}),RC(8,`Fade Left`),Fu(),rs$1(9,`button`,1),Wh(`click`,function(){return s.run(`fade right`)}),RC(10,`Fade Right`),Fu()(),rs$1(11,`div`,2)(12,`sui-transition`,3),hg$1(`suiVisibleChange`,function(p){return FC(s.visible,p)||(s.visible=p),p}),Hh(13,`img`,4),Fu()()),a&2&&(HD(12),Bh$1(`suiAnimation`,s.animation),pg$1(`suiVisible`,s.visible))},dependencies:[Ii,Di$1,z,xe],encapsulation:2,changeDetection:1})}}return n})();var fm=(()=>{class n extends ce{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-transition-flip-example`]],standalone:!1,features:[uo$1],decls:8,vars:2,consts:[[`sui-buttons`,``,`suiSize`,`small`],[`sui-button`,``,3,`click`],[1,`transition-stage`],[3,`suiVisibleChange`,`suiAnimation`,`suiVisible`],[`sui-image`,``,`suiSize`,`small`,`src`,`assets/images/wireframes/image.png`]],template:function(a,s){a&1&&(rs$1(0,`div`,0)(1,`button`,1),Wh(`click`,function(){return s.run(`horizontal flip`)}),RC(2,`Horizontal Flip`),Fu(),rs$1(3,`button`,1),Wh(`click`,function(){return s.run(`vertical flip`)}),RC(4,`Vertical Flip`),Fu()(),rs$1(5,`div`,2)(6,`sui-transition`,3),hg$1(`suiVisibleChange`,function(p){return FC(s.visible,p)||(s.visible=p),p}),Hh(7,`img`,4),Fu()()),a&2&&(HD(6),Bh$1(`suiAnimation`,s.animation),pg$1(`suiVisible`,s.visible))},dependencies:[Ii,Di$1,z,xe],encapsulation:2,changeDetection:1})}}return n})();var gm=(()=>{class n extends ce{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-transition-drop-example`]],standalone:!1,features:[uo$1],decls:6,vars:2,consts:[[`sui-buttons`,``,`suiSize`,`small`],[`sui-button`,``,3,`click`],[1,`transition-stage`],[3,`suiVisibleChange`,`suiAnimation`,`suiVisible`],[`sui-image`,``,`suiSize`,`small`,`src`,`assets/images/wireframes/image.png`]],template:function(a,s){a&1&&(rs$1(0,`div`,0)(1,`button`,1),Wh(`click`,function(){return s.run(`drop`)}),RC(2,`Drop`),Fu()(),rs$1(3,`div`,2)(4,`sui-transition`,3),hg$1(`suiVisibleChange`,function(p){return FC(s.visible,p)||(s.visible=p),p}),Hh(5,`img`,4),Fu()()),a&2&&(HD(4),Bh$1(`suiAnimation`,s.animation),pg$1(`suiVisible`,s.visible))},dependencies:[Ii,Di$1,z,xe],encapsulation:2,changeDetection:1})}}return n})();var Sm=(()=>{class n extends ce{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-transition-fly-example`]],standalone:!1,features:[uo$1],decls:12,vars:2,consts:[[`sui-buttons`,``,`suiSize`,`small`],[`sui-button`,``,3,`click`],[1,`transition-stage`],[3,`suiVisibleChange`,`suiAnimation`,`suiVisible`],[`sui-image`,``,`suiSize`,`small`,`src`,`assets/images/wireframes/image.png`]],template:function(a,s){a&1&&(rs$1(0,`div`,0)(1,`button`,1),Wh(`click`,function(){return s.run(`fly left`)}),RC(2,`Fly Left`),Fu(),rs$1(3,`button`,1),Wh(`click`,function(){return s.run(`fly right`)}),RC(4,`Fly Right`),Fu(),rs$1(5,`button`,1),Wh(`click`,function(){return s.run(`fly up`)}),RC(6,`Fly Up`),Fu(),rs$1(7,`button`,1),Wh(`click`,function(){return s.run(`fly down`)}),RC(8,`Fly Down`),Fu()(),rs$1(9,`div`,2)(10,`sui-transition`,3),hg$1(`suiVisibleChange`,function(p){return FC(s.visible,p)||(s.visible=p),p}),Hh(11,`img`,4),Fu()()),a&2&&(HD(10),Bh$1(`suiAnimation`,s.animation),pg$1(`suiVisible`,s.visible))},dependencies:[Ii,Di$1,z,xe],encapsulation:2,changeDetection:1})}}return n})();var vm=(()=>{class n extends ce{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-transition-swing-example`]],standalone:!1,features:[uo$1],decls:12,vars:2,consts:[[`sui-buttons`,``,`suiSize`,`small`],[`sui-button`,``,3,`click`],[1,`transition-stage`],[3,`suiVisibleChange`,`suiAnimation`,`suiVisible`],[`sui-image`,``,`suiSize`,`small`,`src`,`assets/images/wireframes/image.png`]],template:function(a,s){a&1&&(rs$1(0,`div`,0)(1,`button`,1),Wh(`click`,function(){return s.run(`swing left`)}),RC(2,`Swing Left`),Fu(),rs$1(3,`button`,1),Wh(`click`,function(){return s.run(`swing right`)}),RC(4,`Swing Right`),Fu(),rs$1(5,`button`,1),Wh(`click`,function(){return s.run(`swing up`)}),RC(6,`Swing Up`),Fu(),rs$1(7,`button`,1),Wh(`click`,function(){return s.run(`swing down`)}),RC(8,`Swing Down`),Fu()(),rs$1(9,`div`,2)(10,`sui-transition`,3),hg$1(`suiVisibleChange`,function(p){return FC(s.visible,p)||(s.visible=p),p}),Hh(11,`img`,4),Fu()()),a&2&&(HD(10),Bh$1(`suiAnimation`,s.animation),pg$1(`suiVisible`,s.visible))},dependencies:[Ii,Di$1,z,xe],encapsulation:2,changeDetection:1})}}return n})();var xm=(()=>{class n extends ce{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-transition-browse-example`]],standalone:!1,features:[uo$1],decls:8,vars:2,consts:[[`sui-buttons`,``,`suiSize`,`small`],[`sui-button`,``,3,`click`],[1,`transition-stage`],[3,`suiVisibleChange`,`suiAnimation`,`suiVisible`],[`sui-image`,``,`suiSize`,`small`,`src`,`assets/images/wireframes/image.png`]],template:function(a,s){a&1&&(rs$1(0,`div`,0)(1,`button`,1),Wh(`click`,function(){return s.run(`browse`)}),RC(2,`Browse`),Fu(),rs$1(3,`button`,1),Wh(`click`,function(){return s.run(`browse right`)}),RC(4,`Browse Right`),Fu()(),rs$1(5,`div`,2)(6,`sui-transition`,3),hg$1(`suiVisibleChange`,function(p){return FC(s.visible,p)||(s.visible=p),p}),Hh(7,`img`,4),Fu()()),a&2&&(HD(6),Bh$1(`suiAnimation`,s.animation),pg$1(`suiVisible`,s.visible))},dependencies:[Ii,Di$1,z,xe],encapsulation:2,changeDetection:1})}}return n})();var bm=(()=>{class n extends ce{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-transition-slide-example`]],standalone:!1,features:[uo$1],decls:12,vars:2,consts:[[`sui-buttons`,``,`suiSize`,`small`],[`sui-button`,``,3,`click`],[1,`transition-stage`],[3,`suiVisibleChange`,`suiAnimation`,`suiVisible`],[`sui-image`,``,`suiSize`,`small`,`src`,`assets/images/wireframes/image.png`]],template:function(a,s){a&1&&(rs$1(0,`div`,0)(1,`button`,1),Wh(`click`,function(){return s.run(`slide down`)}),RC(2,`Slide Down`),Fu(),rs$1(3,`button`,1),Wh(`click`,function(){return s.run(`slide up`)}),RC(4,`Slide Up`),Fu(),rs$1(5,`button`,1),Wh(`click`,function(){return s.run(`slide left`)}),RC(6,`Slide Left`),Fu(),rs$1(7,`button`,1),Wh(`click`,function(){return s.run(`slide right`)}),RC(8,`Slide Right`),Fu()(),rs$1(9,`div`,2)(10,`sui-transition`,3),hg$1(`suiVisibleChange`,function(p){return FC(s.visible,p)||(s.visible=p),p}),Hh(11,`img`,4),Fu()()),a&2&&(HD(10),Bh$1(`suiAnimation`,s.animation),pg$1(`suiVisible`,s.visible))},dependencies:[Ii,Di$1,z,xe],encapsulation:2,changeDetection:1})}}return n})();var ym=(()=>{class n extends ce{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-transition-static-example`]],standalone:!1,features:[uo$1],decls:18,vars:2,consts:[[`sui-buttons`,``,`suiSize`,`small`],[`sui-button`,``,3,`click`],[1,`transition-stage`],[3,`suiAnimation`,`suiPlay`],[`sui-image`,``,`suiSize`,`small`,`src`,`assets/images/wireframes/image.png`]],template:function(a,s){a&1&&(rs$1(0,`div`,0)(1,`button`,1),Wh(`click`,function(){return s.play(`jiggle`)}),RC(2,`Jiggle`),Fu(),rs$1(3,`button`,1),Wh(`click`,function(){return s.play(`flash`)}),RC(4,`Flash`),Fu(),rs$1(5,`button`,1),Wh(`click`,function(){return s.play(`shake`)}),RC(6,`Shake`),Fu(),rs$1(7,`button`,1),Wh(`click`,function(){return s.play(`pulse`)}),RC(8,`Pulse`),Fu(),rs$1(9,`button`,1),Wh(`click`,function(){return s.play(`tada`)}),RC(10,`Tada`),Fu(),rs$1(11,`button`,1),Wh(`click`,function(){return s.play(`bounce`)}),RC(12,`Bounce`),Fu(),rs$1(13,`button`,1),Wh(`click`,function(){return s.play(`glow`)}),RC(14,`Glow`),Fu()(),rs$1(15,`div`,2)(16,`sui-transition`,3),Hh(17,`img`,4),Fu()()),a&2&&(HD(16),Bh$1(`suiAnimation`,s.animation)(`suiPlay`,s.playCount))},dependencies:[Ii,Di$1,z,xe],encapsulation:2,changeDetection:1})}}return n})();var Em=(()=>{class n extends ce{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-transition-visibility-example`]],standalone:!1,features:[uo$1],decls:5,vars:2,consts:[[`sui-button`,``,3,`click`],[1,`transition-stage`],[`suiAnimation`,`scale`,3,`suiVisibleChange`,`suiVisible`],[`sui-image`,``,`suiSize`,`small`,`src`,`assets/images/wireframes/image.png`]],template:function(a,s){a&1&&(rs$1(0,`button`,0),Wh(`click`,function(){return s.visible=!s.visible}),RC(1),Fu(),rs$1(2,`div`,1)(3,`sui-transition`,2),hg$1(`suiVisibleChange`,function(p){return FC(s.visible,p)||(s.visible=p),p}),Hh(4,`img`,3),Fu()()),a&2&&(HD(),Hu(` `,s.visible?`Hide`:`Show`,`
`),HD(2),pg$1(`suiVisible`,s.visible))},dependencies:[Ii,z,xe],encapsulation:2,changeDetection:1})}}return n})();var Cm=(()=>{class n extends ce{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-transition-direction-example`]],standalone:!1,features:[uo$1],decls:8,vars:2,consts:[[`sui-buttons`,``,`suiSize`,`small`],[`sui-button`,``,3,`click`],[1,`transition-stage`],[3,`suiVisibleChange`,`suiAnimation`,`suiVisible`],[`sui-image`,``,`suiSize`,`small`,`src`,`assets/images/wireframes/image.png`]],template:function(a,s){a&1&&(rs$1(0,`div`,0)(1,`button`,1),Wh(`click`,function(){return s.run(`horizontal flip in`)}),RC(2,`Horizontal Flip In`),Fu(),rs$1(3,`button`,1),Wh(`click`,function(){return s.run(`vertical flip out`)}),RC(4,`Vertical Flip Out`),Fu()(),rs$1(5,`div`,2)(6,`sui-transition`,3),hg$1(`suiVisibleChange`,function(p){return FC(s.visible,p)||(s.visible=p),p}),Hh(7,`img`,4),Fu()()),a&2&&(HD(6),Bh$1(`suiAnimation`,s.animation),pg$1(`suiVisible`,s.visible))},dependencies:[Ii,Di$1,z,xe],encapsulation:2,changeDetection:1})}}return n})();var _m=(()=>{class n extends ce{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-transition-duration-example`]],standalone:!1,features:[uo$1],decls:10,vars:2,consts:[[`sui-buttons`,``,`suiSize`,`small`],[`sui-button`,``,3,`click`],[1,`transition-stage`],[`suiAnimation`,`fade up`,3,`suiVisibleChange`,`suiDuration`,`suiVisible`],[`sui-image`,``,`suiSize`,`small`,`src`,`assets/images/wireframes/image.png`]],template:function(a,s){a&1&&(rs$1(0,`div`,0)(1,`button`,1),Wh(`click`,function(){return s.duration=200,s.visible=!s.visible}),RC(2,`200ms`),Fu(),rs$1(3,`button`,1),Wh(`click`,function(){return s.duration=`1s`,s.visible=!s.visible}),RC(4,`1s`),Fu(),rs$1(5,`button`,1),Wh(`click`,function(){return s.duration=`3s`,s.visible=!s.visible}),RC(6,`3s`),Fu()(),rs$1(7,`div`,2)(8,`sui-transition`,3),hg$1(`suiVisibleChange`,function(p){return FC(s.visible,p)||(s.visible=p),p}),Hh(9,`img`,4),Fu()()),a&2&&(HD(8),Bh$1(`suiDuration`,s.duration),pg$1(`suiVisible`,s.visible))},dependencies:[Ii,Di$1,z,xe],encapsulation:2,changeDetection:1})}}return n})();var Dm=(()=>{class n extends ce{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-transition-methods-example`]],standalone:!1,features:[uo$1],decls:13,vars:1,consts:[[`leaf`,`suiTransition`],[`sui-buttons`,``,`suiSize`,`small`],[`sui-button`,``,3,`click`],[1,`transition-stage`],[`suiAnimation`,`swing down`,`suiDuration`,`2s`,3,`suiVisibleChange`,`suiVisible`],[`sui-image`,``,`suiSize`,`small`,`src`,`assets/images/wireframes/image.png`]],template:function(a,s){if(a&1){let u=eC();rs$1(0,`div`,1)(1,`button`,2),Wh(`click`,function(){Ld$1(u);let g=cC(11);return kd$1(g.show())}),RC(2,`Show`),Fu(),rs$1(3,`button`,2),Wh(`click`,function(){Ld$1(u);let g=cC(11);return kd$1(g.hide())}),RC(4,`Hide`),Fu(),rs$1(5,`button`,2),Wh(`click`,function(){Ld$1(u);let g=cC(11);return kd$1(g.toggle())}),RC(6,`Toggle`),Fu(),rs$1(7,`button`,2),Wh(`click`,function(){Ld$1(u);let g=cC(11);return kd$1(g.stop())}),RC(8,`Stop`),Fu()(),rs$1(9,`div`,3)(10,`sui-transition`,4,0),hg$1(`suiVisibleChange`,function(g){return Ld$1(u),FC(s.visible,g)||(s.visible=g),kd$1(g)}),Hh(12,`img`,5),Fu()()}a&2&&(HD(10),pg$1(`suiVisible`,s.visible))},dependencies:[Ii,Di$1,z,xe],encapsulation:2,changeDetection:1})}}return n})();var wm=(()=>{class n extends ce{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-transition-events-example`]],standalone:!1,features:[uo$1],decls:9,vars:2,consts:[[`sui-button`,``,3,`click`],[1,`transition-stage`],[`suiAnimation`,`drop`,3,`suiVisibleChange`,`suiAnimationStart`,`suiAnimationComplete`,`suiOnShow`,`suiOnHide`,`suiVisible`],[`sui-image`,``,`suiSize`,`small`,`src`,`assets/images/wireframes/image.png`],[`sui-segment`,``]],template:function(a,s){a&1&&(rs$1(0,`button`,0),Wh(`click`,function(){return s.visible=!s.visible}),RC(1,` Toggle
`),Fu(),rs$1(2,`div`,1)(3,`sui-transition`,2),hg$1(`suiVisibleChange`,function(p){return FC(s.visible,p)||(s.visible=p),p}),Wh(`suiAnimationStart`,function(){return s.log(`Animation started`)})(`suiAnimationComplete`,function(){return s.log(`Animation complete`)})(`suiOnShow`,function(){return s.log(`Shown`)})(`suiOnHide`,function(){return s.log(`Hidden`)}),Hh(4,`img`,3),Fu()(),rs$1(5,`div`,4),qI(6,ag,2,1,`div`,null,zI,!1,sg,2,0,`em`),Fu()),a&2&&(HD(3),pg$1(`suiVisible`,s.visible),HD(3),ZI(s.events))},dependencies:[Ii,z,ze,xe],encapsulation:2,changeDetection:1})}}return n})();var Tm=(()=>{class n extends ce{static{this.ɵfac=(()=>{let o;return function(s){return(o||(o=to$1(n)))(s||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-transition-disabled-example`]],standalone:!1,features:[uo$1],decls:8,vars:4,consts:[[`sui-buttons`,``,`suiSize`,`small`],[`sui-button`,``,3,`click`],[`sui-button`,``,`suiToggle`,``,3,`click`,`suiActive`],[1,`transition-stage`],[`suiAnimation`,`fly left`,3,`suiVisibleChange`,`suiDisabled`,`suiVisible`],[`sui-image`,``,`suiSize`,`small`,`src`,`assets/images/wireframes/image.png`]],template:function(a,s){a&1&&(rs$1(0,`div`,0)(1,`button`,1),Wh(`click`,function(){return s.visible=!s.visible}),RC(2,`Toggle`),Fu(),rs$1(3,`button`,2),Wh(`click`,function(){return s.disabled=!s.disabled}),RC(4),Fu()(),rs$1(5,`div`,3)(6,`sui-transition`,4),hg$1(`suiVisibleChange`,function(p){return FC(s.visible,p)||(s.visible=p),p}),Hh(7,`img`,5),Fu()()),a&2&&(HD(3),Bh$1(`suiActive`,s.disabled),HD(),Hu(` `,s.disabled?`Animations disabled`:`Animations enabled`,` `),HD(2),Bh$1(`suiDisabled`,s.disabled),pg$1(`suiVisible`,s.visible))},dependencies:[Ii,Di$1,z,xe],encapsulation:2,changeDetection:1})}}return n})();function lg(n,l){n&1&&Hh(0,`doc-transition-scale-example`)}function dg(n,l){n&1&&Hh(0,`doc-transition-zoom-example`)}function mg(n,l){n&1&&Hh(0,`doc-transition-fade-example`)}function pg(n,l){n&1&&Hh(0,`doc-transition-flip-example`)}function ug(n,l){n&1&&Hh(0,`doc-transition-drop-example`)}function cg(n,l){n&1&&Hh(0,`doc-transition-fly-example`)}function hg(n,l){n&1&&Hh(0,`doc-transition-swing-example`)}function fg(n,l){n&1&&Hh(0,`doc-transition-browse-example`)}function gg(n,l){n&1&&Hh(0,`doc-transition-slide-example`)}function Sg(n,l){n&1&&Hh(0,`doc-transition-static-example`)}function vg(n,l){n&1&&Hh(0,`doc-transition-visibility-example`)}function xg(n,l){n&1&&Hh(0,`doc-transition-direction-example`)}function bg(n,l){n&1&&Hh(0,`doc-transition-duration-example`)}function yg(n,l){n&1&&Hh(0,`doc-transition-methods-example`)}function Eg(n,l){n&1&&Hh(0,`doc-transition-events-example`)}function Cg(n,l){n&1&&Hh(0,`doc-transition-disabled-example`)}function _g(n,l){if(n&1&&(rs$1(0,`div`)(1,`h2`,2),RC(2,`Transitions`),Fu(),rs$1(3,`doc-code-sample`,3)(4,`h3`,4),RC(5,`Scale`),Fu(),rs$1(6,`p`),RC(7,`An element can scale into or out of view`),Fu(),Lh$1(8,lg,1,0,`ng-template`,5),Fu(),rs$1(9,`doc-code-sample`,3)(10,`h3`,4),RC(11,`Zoom`),Fu(),rs$1(12,`p`),RC(13,`An element can zoom into view from far away`),Fu(),Lh$1(14,dg,1,0,`ng-template`,5),Fu(),rs$1(15,`doc-code-sample`,3)(16,`h3`,4),RC(17,`Fade`),Fu(),rs$1(18,`p`),RC(19,`An element can fade into or out of view descending and ascending`),Fu(),Lh$1(20,mg,1,0,`ng-template`,5),Fu(),rs$1(21,`doc-code-sample`,3)(22,`h3`,4),RC(23,`Flip`),Fu(),rs$1(24,`p`),RC(25,`An element can flip into or out of view vertically or horizontally`),Fu(),Lh$1(26,pg,1,0,`ng-template`,5),Fu(),rs$1(27,`doc-code-sample`,3)(28,`h3`,4),RC(29,`Drop`),Fu(),rs$1(30,`p`),RC(31,`An element can drop into view from above`),Fu(),Lh$1(32,ug,1,0,`ng-template`,5),Fu(),rs$1(33,`doc-code-sample`,3)(34,`h3`,4),RC(35,`Fly`),Fu(),rs$1(36,`p`),RC(37,`An element can fly in from off canvas`),Fu(),Lh$1(38,cg,1,0,`ng-template`,5),Fu(),rs$1(39,`doc-code-sample`,3)(40,`h3`,4),RC(41,`Swing`),Fu(),rs$1(42,`p`),RC(43,`An element can swing into view`),Fu(),Lh$1(44,hg,1,0,`ng-template`,5),Fu(),rs$1(45,`doc-code-sample`,3)(46,`h3`,4),RC(47,`Browse`),Fu(),rs$1(48,`p`),RC(49,`An element can appear and disappear as part of a series`),Fu(),Lh$1(50,fg,1,0,`ng-template`,5),Fu(),rs$1(51,`doc-code-sample`,3)(52,`h3`,4),RC(53,`Slide`),Fu(),rs$1(54,`p`),RC(55,`An element can appear to slide in from above or below`),Fu(),Lh$1(56,gg,1,0,`ng-template`,5),Fu(),Hh(57,`br`),rs$1(58,`h2`,2),RC(59,`Static Animations`),Fu(),rs$1(60,`doc-code-sample`,6)(61,`h3`,4),RC(62,`Static Animations`),Fu(),rs$1(63,`p`),RC(64,`Jiggle, flash, shake, pulse, tada, bounce and glow draw attention to an element without changing its visibility`),Fu(),rs$1(65,`div`,7),RC(66,` Static animations run each time the value bound to `),rs$1(67,`code`),RC(68,`suiPlay`),Fu(),RC(69,` changes, so increment a counter to replay one. `),Fu(),Lh$1(70,Sg,1,0,`ng-template`,5),Fu(),Hh(71,`br`),rs$1(72,`h2`,2),RC(73,`Usage`),Fu(),rs$1(74,`doc-code-sample`,3)(75,`h3`,4),RC(76,`Visibility`),Fu(),rs$1(77,`p`),RC(78,`After an animation finishes, the element keeps its final state. An outward transition leaves it hidden, an inward transition leaves it visible`),Fu(),rs$1(79,`div`,7)(80,`code`),RC(81,`suiVisible`),Fu(),RC(82,` supports two-way binding with `),rs$1(83,`code`),RC(84,`[(suiVisible)]`),Fu(),RC(85,`. `),Fu(),Lh$1(86,vg,1,0,`ng-template`,5),Fu(),rs$1(87,`doc-code-sample`,3)(88,`h3`,4),RC(89,`Specifying a Direction`),Fu(),rs$1(90,`p`),RC(91,`To force an animation direction, add either `),rs$1(92,`code`),RC(93,`in`),Fu(),RC(94,` or `),rs$1(95,`code`),RC(96,`out`),Fu(),RC(97,` to the animation name`),Fu(),rs$1(98,`div`,7),RC(99,` Without a suffix the direction is chosen automatically: showing an element plays the inward animation and hiding it plays the outward one. You can also force it with `),rs$1(100,`code`),RC(101,`suiDirection`),Fu(),RC(102,`. `),Fu(),Lh$1(103,xg,1,0,`ng-template`,5),Fu(),rs$1(104,`doc-code-sample`,3)(105,`h3`,4),RC(106,`Duration`),Fu(),rs$1(107,`p`),RC(108,`The duration can be a number of milliseconds or a CSS time string such as `),rs$1(109,`code`),RC(110,`500ms`),Fu(),RC(111,` or `),rs$1(112,`code`),RC(113,`2s`),Fu()(),Lh$1(114,bg,1,0,`ng-template`,5),Fu(),rs$1(115,`doc-code-sample`,3)(116,`h3`,4),RC(117,`Controlling Programmatically`),Fu(),rs$1(118,`p`),RC(119,`Export the component with `),rs$1(120,`code`),RC(121,`#ref="suiTransition"`),Fu(),RC(122,` to show, hide, toggle or stop it from the template or a component`),Fu(),Lh$1(123,yg,1,0,`ng-template`,5),Fu(),rs$1(124,`doc-code-sample`,6)(125,`h3`,4),RC(126,`Callbacks`),Fu(),rs$1(127,`p`),RC(128,`A transition reports when an animation starts and completes, and when the element is shown or hidden`),Fu(),Lh$1(129,Eg,1,0,`ng-template`,5),Fu(),rs$1(130,`doc-code-sample`,3)(131,`h3`,4),RC(132,`Disabled`),Fu(),rs$1(133,`p`),RC(134,`A disabled transition changes visibility straight away without animating`),Fu(),Lh$1(135,Cg,1,0,`ng-template`,5),Fu()()),n&2){let o=tC();HD(3),Bh$1(`templateCode`,o.snippetScale),HD(6),Bh$1(`templateCode`,o.snippetZoom),HD(6),Bh$1(`templateCode`,o.snippetFade),HD(6),Bh$1(`templateCode`,o.snippetFlip),HD(6),Bh$1(`templateCode`,o.snippetDrop),HD(6),Bh$1(`templateCode`,o.snippetFly),HD(6),Bh$1(`templateCode`,o.snippetSwing),HD(6),Bh$1(`templateCode`,o.snippetBrowse),HD(6),Bh$1(`templateCode`,o.snippetSlide),HD(9),Bh$1(`templateCode`,o.snippetStatic)(`componentCode`,o.snippetStaticTs),HD(14),Bh$1(`templateCode`,o.snippetVisibility),HD(13),Bh$1(`templateCode`,o.snippetDirection),HD(17),Bh$1(`templateCode`,o.snippetDuration),HD(11),Bh$1(`templateCode`,o.snippetMethods),HD(9),Bh$1(`templateCode`,o.snippetEvents)(`componentCode`,o.snippetEventsTs),HD(6),Bh$1(`templateCode`,o.snippetDisabled)}}function Dg(n,l){n&1&&(rs$1(0,`div`)(1,`div`,7)(2,`code`),RC(3,`sui-transition`),Fu(),RC(4,` animates with `),rs$1(5,`code`),RC(6,`@angular/animations`),Fu(),RC(7,`, so your application must enable animations, for example by importing `),rs$1(8,`code`),RC(9,`BrowserAnimationsModule`),Fu(),RC(10,` or adding `),rs$1(11,`code`),RC(12,`provideAnimations()`),Fu(),RC(13,`. `),Fu(),rs$1(14,`h2`,2),RC(15,`sui-transition`),Fu(),rs$1(16,`h4`,4),RC(17,`Properties`),Fu(),rs$1(18,`table`,8)(19,`thead`)(20,`tr`)(21,`th`),RC(22,`Property`),Fu(),rs$1(23,`th`),RC(24,`Description`),Fu(),rs$1(25,`th`),RC(26,`Type`),Fu(),rs$1(27,`th`),RC(28,`Default`),Fu()()(),rs$1(29,`tbody`)(30,`tr`)(31,`td`),RC(32,` suiAnimation `),Fu(),rs$1(33,`td`),RC(34,` The named animation, e.g. `),rs$1(35,`code`),RC(36,`fade up`),Fu(),RC(37,`, `),rs$1(38,`code`),RC(39,`horizontal flip`),Fu(),RC(40,` or `),rs$1(41,`code`),RC(42,`pulse`),Fu(),RC(43,`. Add `),rs$1(44,`code`),RC(45,`in`),Fu(),RC(46,` or `),rs$1(47,`code`),RC(48,`out`),Fu(),RC(49,` to force a direction `),Fu(),rs$1(50,`td`)(51,`div`,9),RC(52,` string `),Fu()(),rs$1(53,`td`)(54,`div`,10),RC(55,` 'fade' `),Fu()()(),rs$1(56,`tr`)(57,`td`),RC(58,` suiDuration `),Fu(),rs$1(59,`td`),RC(60,` Animation duration in milliseconds, or a CSS time string `),Fu(),rs$1(61,`td`)(62,`div`,9),RC(63,` number | string `),Fu()(),rs$1(64,`td`)(65,`div`,10),RC(66,` 500 `),Fu()()(),rs$1(67,`tr`)(68,`td`),RC(69,` suiDirection `),Fu(),rs$1(70,`td`),RC(71,` Whether showing and hiding pick the inward or outward animation automatically, or always use one `),Fu(),rs$1(72,`td`)(73,`div`,9),RC(74,` 'auto' | 'in' | 'out' `),Fu()(),rs$1(75,`td`)(76,`div`,10),RC(77,` 'auto' `),Fu()()(),rs$1(78,`tr`)(79,`td`),RC(80,` suiVisible `),Fu(),rs$1(81,`td`),RC(82,` Whether the element is visible. Changing it runs the transition. Supports two-way binding `),Fu(),rs$1(83,`td`)(84,`div`,9),RC(85,` boolean `),Fu()(),rs$1(86,`td`)(87,`div`,10),RC(88,` true `),Fu()()(),rs$1(89,`tr`)(90,`td`),RC(91,` suiPlay `),Fu(),rs$1(92,`td`),RC(93,` Change this value (for example, increment a counter) to replay the current static animation `),Fu(),rs$1(94,`td`)(95,`div`,9),RC(96,` number `),Fu()(),rs$1(97,`td`)(98,`div`,10),RC(99,` 0 `),Fu()()(),rs$1(100,`tr`)(101,`td`),RC(102,` suiDisabled `),Fu(),rs$1(103,`td`),RC(104,` Turn animations off so visibility changes apply straight away `),Fu(),rs$1(105,`td`)(106,`div`,9),RC(107,` boolean `),Fu()(),rs$1(108,`td`)(109,`div`,10),RC(110,` false `),Fu()()()()(),rs$1(111,`h4`,4),RC(112,`Events`),Fu(),rs$1(113,`table`,8)(114,`thead`)(115,`tr`)(116,`th`),RC(117,`Event`),Fu(),rs$1(118,`th`),RC(119,`Description`),Fu(),rs$1(120,`th`),RC(121,`Type`),Fu()()(),rs$1(122,`tbody`)(123,`tr`)(124,`td`),RC(125,` suiVisibleChange `),Fu(),rs$1(126,`td`),RC(127,` Emitted when visibility is changed through a method call such as `),rs$1(128,`code`),RC(129,`show()`),Fu(),RC(130,`, `),rs$1(131,`code`),RC(132,`hide()`),Fu(),RC(133,` or `),rs$1(134,`code`),RC(135,`toggle()`),Fu()(),rs$1(136,`td`)(137,`div`,9),RC(138,` EventEmitter&lt;boolean&gt; `),Fu()()(),rs$1(139,`tr`)(140,`td`),RC(141,` suiAnimationStart `),Fu(),rs$1(142,`td`),RC(143,` Emitted when a transition or static animation begins `),Fu(),rs$1(144,`td`)(145,`div`,9),RC(146,` EventEmitter&lt;void&gt; `),Fu()()(),rs$1(147,`tr`)(148,`td`),RC(149,` suiAnimationComplete `),Fu(),rs$1(150,`td`),RC(151,` Emitted when a transition or static animation finishes `),Fu(),rs$1(152,`td`)(153,`div`,9),RC(154,` EventEmitter&lt;void&gt; `),Fu()()(),rs$1(155,`tr`)(156,`td`),RC(157,` suiOnShow `),Fu(),rs$1(158,`td`),RC(159,` Emitted after an inward transition leaves the element visible `),Fu(),rs$1(160,`td`)(161,`div`,9),RC(162,` EventEmitter&lt;void&gt; `),Fu()()(),rs$1(163,`tr`)(164,`td`),RC(165,` suiOnHide `),Fu(),rs$1(166,`td`),RC(167,` Emitted after an outward transition leaves the element hidden `),Fu(),rs$1(168,`td`)(169,`div`,9),RC(170,` EventEmitter&lt;void&gt; `),Fu()()()()(),rs$1(171,`h4`,4),RC(172,`Methods`),Fu(),rs$1(173,`table`,8)(174,`thead`)(175,`tr`)(176,`th`),RC(177,`Method`),Fu(),rs$1(178,`th`),RC(179,`Description`),Fu()()(),rs$1(180,`tbody`)(181,`tr`)(182,`td`),RC(183,` show() `),Fu(),rs$1(184,`td`),RC(185,` Shows the element with the current animation `),Fu()(),rs$1(186,`tr`)(187,`td`),RC(188,` hide() `),Fu(),rs$1(189,`td`),RC(190,` Hides the element with the current animation `),Fu()(),rs$1(191,`tr`)(192,`td`),RC(193,` toggle() `),Fu(),rs$1(194,`td`),RC(195,` Toggles between hidden and visible `),Fu()(),rs$1(196,`tr`)(197,`td`),RC(198,` setVisible(visible) `),Fu(),rs$1(199,`td`),RC(200,` Shows or hides the element `),Fu()(),rs$1(201,`tr`)(202,`td`),RC(203,` playStatic() `),Fu(),rs$1(204,`td`),RC(205,` Runs the current animation if it is a static one; does nothing otherwise `),Fu()(),rs$1(206,`tr`)(207,`td`),RC(208,` stop() `),Fu(),rs$1(209,`td`),RC(210,` Stops the animation that is running `),Fu()()()(),rs$1(211,`h4`,4),RC(212,`Animations`),Fu(),rs$1(213,`table`,8)(214,`thead`)(215,`tr`)(216,`th`),RC(217,`Type`),Fu(),rs$1(218,`th`),RC(219,`Names`),Fu()()(),rs$1(220,`tbody`)(221,`tr`)(222,`td`),RC(223,` Inward / outward `),Fu(),rs$1(224,`td`)(225,`code`),RC(226,`scale`),Fu(),RC(227,`, `),rs$1(228,`code`),RC(229,`zoom`),Fu(),RC(230,`, `),rs$1(231,`code`),RC(232,`fade`),Fu(),RC(233,`, `),rs$1(234,`code`),RC(235,`fade up`),Fu(),RC(236,`, `),rs$1(237,`code`),RC(238,`fade down`),Fu(),RC(239,`, `),rs$1(240,`code`),RC(241,`fade left`),Fu(),RC(242,`, `),rs$1(243,`code`),RC(244,`fade right`),Fu(),RC(245,`, `),rs$1(246,`code`),RC(247,`horizontal flip`),Fu(),RC(248,`, `),rs$1(249,`code`),RC(250,`vertical flip`),Fu(),RC(251,`, `),rs$1(252,`code`),RC(253,`drop`),Fu(),RC(254,`, `),rs$1(255,`code`),RC(256,`fly left`),Fu(),RC(257,`, `),rs$1(258,`code`),RC(259,`fly right`),Fu(),RC(260,`, `),rs$1(261,`code`),RC(262,`fly up`),Fu(),RC(263,`, `),rs$1(264,`code`),RC(265,`fly down`),Fu(),RC(266,`, `),rs$1(267,`code`),RC(268,`swing left`),Fu(),RC(269,`, `),rs$1(270,`code`),RC(271,`swing right`),Fu(),RC(272,`, `),rs$1(273,`code`),RC(274,`swing up`),Fu(),RC(275,`, `),rs$1(276,`code`),RC(277,`swing down`),Fu(),RC(278,`, `),rs$1(279,`code`),RC(280,`browse`),Fu(),RC(281,`, `),rs$1(282,`code`),RC(283,`browse right`),Fu(),RC(284,`, `),rs$1(285,`code`),RC(286,`slide down`),Fu(),RC(287,`, `),rs$1(288,`code`),RC(289,`slide up`),Fu(),RC(290,`, `),rs$1(291,`code`),RC(292,`slide left`),Fu(),RC(293,`, `),rs$1(294,`code`),RC(295,`slide right`),Fu()()(),rs$1(296,`tr`)(297,`td`),RC(298,` Static `),Fu(),rs$1(299,`td`)(300,`code`),RC(301,`jiggle`),Fu(),RC(302,`, `),rs$1(303,`code`),RC(304,`flash`),Fu(),RC(305,`, `),rs$1(306,`code`),RC(307,`shake`),Fu(),RC(308,`, `),rs$1(309,`code`),RC(310,`pulse`),Fu(),RC(311,`, `),rs$1(312,`code`),RC(313,`tada`),Fu(),RC(314,`, `),rs$1(315,`code`),RC(316,`bounce`),Fu(),RC(317,`, `),rs$1(318,`code`),RC(319,`glow`),Fu()()()()()())}var Mm=(()=>{class n{constructor(o){this.snippetScale=Nd,this.snippetZoom=jd,this.snippetFade=Ud,this.snippetFlip=$d,this.snippetDrop=Yd,this.snippetFly=Gd,this.snippetSwing=Xd,this.snippetBrowse=Jd,this.snippetSlide=Kd,this.snippetStatic=Zd,this.snippetStaticTs=qd,this.snippetVisibility=Qd,this.snippetDirection=em,this.snippetDuration=tm,this.snippetMethods=im,this.snippetEvents=nm,this.snippetEventsTs=om,this.snippetDisabled=am,o.setTitle(`Transition | Ngx Semantic`)}static{this.ɵfac=function(a){return new(a||n)(Ce(tV))}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-transition`]],standalone:!1,decls:3,vars:2,consts:[[`header`,`Transition`,`subHeader`,`A transition is an animation usually used to move content in or out of view`,`semanticUrl`,`https://semantic-ui.com/modules/transition.html`],[4,`docPageContent`],[`sui-header`,``,`suiDividing`,``],[3,`templateCode`],[`sui-header`,``],[`docDemo`,``],[3,`templateCode`,`componentCode`],[`sui-message`,``,`suiState`,`info`],[`sui-table`,``,`suiCelled`,``,`suiDefinition`,``],[`sui-label`,``,`suiColour`,`teal`],[`sui-label`,``,`suiColour`,`grey`]],template:function(a,s){a&1&&(rs$1(0,`doc-page`,0),Lh$1(1,_g,136,18,`div`,1)(2,Dg,320,0,`div`,1),Fu()),a&2&&(HD(),Bh$1(`docPageContent`,`definition`),HD(),Bh$1(`docPageContent`,`api`))},dependencies:[wr$1,vr$1,Ri,Oi,fi,U$1,Ys$1,li,um,cm,hm,fm,gm,Sm,vm,xm,bm,ym,Em,Cm,_m,Dm,wm,Tm],styles:[`[_nghost-%COMP%]     .transition-stage{min-height:170px;padding-top:1rem}`],changeDetection:1})}}return n})();var wg=[{path:`accordion`,component:xa},{path:`checkbox`,component:Ga},{path:`dimmer`,component:ho},{path:`dropdown`,component:Kl},{path:`embed`,component:Un},{path:`modal`,component:nl},{path:`popup`,component:Xs},{path:`progress`,component:Ts},{path:`rating`,component:Do},{path:`search`,component:Yo},{path:`select`,component:kr},{path:`shape`,component:ld},{path:`sidebar`,component:Id},{path:`sticky`,component:zd},{path:`tab`,component:da},{path:`transition`,component:Mm}];var Im=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵmod=Cn({type:n})}static{this.ɵinj=bt({imports:[Ms$1.forChild(wg),Ms$1]})}}return n})();var L3=(()=>{class n{static{this.ɵfac=function(a){return new(a||n)}}static{this.ɵmod=Cn({type:n})}static{this.ɵinj=bt({imports:[rl$1,Pe$1,Im,Kr$1,gi,K$1,R$1,Rn,xi,Js$1,xo,ea,bi$2,yt,We$1,Vt,yi$1,Ci$1,B$2,Xr,pi,wt,pi$1,bi$1,ci,ms,ee,ha,nt,id,$,At$1,Bd,We,pm]})}}return n})();export{L3 as ModulesModule};