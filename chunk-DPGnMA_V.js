import{n as U,t as P}from"./chunk-BgzJCxSx.js";import{c as pi$1,i as Oe,l as qe,n as Ee,o as We,r as He,s as me,u as ze}from"./chunk-CA8TiaXz.js";import{_ as wi$1,a as Pe,b as xi$1,d as di$1,f as fi$1,h as pi$2,i as Oi$1,m as hi$1,r as Ni$1,y as xe}from"./chunk-DbP2IAO1.js";import{a as K,c as bi$1,d as pi$3,f as q,i as J,l as ci$1,n as G,o as U$1,p as ri$1,r as Ii$1,s as ai$1,u as li$1}from"./chunk-pHpKy45S.js";import{A as ze$1,Bn as rs,Ct as Lh,D as wr,E as we,G as Ms,J as Yt$1,Jn as uo$1,K as Un$1,Kn as to,Mn as qI,O as yi$1,Qn as wI,Rn as rl$1,Sn as lg,T as vr,Un as tC,W as Js$1,Wn as tV,Wt as Ve,X as ve,Yt as Wh,_ as fi$2,a as Ft$1,b as ln$1,bt as KT,en as ZI,f as Tt$1,g as cn$1,h as bi$2,ht as Hh,i as Dr,in as bt$1,it as Cn$1,j as zs$1,l as Oi$2,lt as Fu,mt as HD,o as Kr$1,p as Vt$1,pt as HC,q as Ys$1,rt as Ce,t as At$1,tt as Bh,u as Ri$1,un as g$1,v as gi$1,w as vi$1,x as mi$1,yt as Ie,zt as RC}from"./main-JGUNNJTW.js";var tt=`<form sui-form>
  <div suiFormField>
    <label>First Name</label>
    <input type="text" name="first-name" placeholder="First Name">
  </div>
  <div suiFormField>
    <label>Last Name</label>
    <input type="text" name="last-name" placeholder="Last Name">
  </div>
  <div suiFormField>
    <sui-checkbox>I agree to the terms and conditions</sui-checkbox>
  </div>
  <button sui-button type="submit">Submit</button>
</form>
`;var it=`<form sui-form>
  <h4 sui-header suiDividing>Shipping Information</h4>
  <div suiFormField>
    <label>Name</label>
    <div suiFormFields suiWidth="two">
      <div suiFormField>
        <input type="text" name="shipping[first-name]" placeholder="First Name">
      </div>
      <div suiFormField>
        <input type="text" name="shipping[last-name]" placeholder="Last Name">
      </div>
    </div>
  </div>
  <div suiFormField>
    <label>Billing Address</label>
    <div suiFormFields>
      <div suiFormField suiWidth="twelve">
        <input type="text" name="shipping[address]" placeholder="Street Address">
      </div>
      <div suiFormField suiWidth="four">
        <input type="text" name="shipping[address-2]" placeholder="Apt #">
      </div>
    </div>
  </div>
  <div suiFormFields suiWidth="two">
    <div suiFormField>
      <label>State</label>
      <sui-select suiPlaceholder="State" [suiOptions]="states"></sui-select>
    </div>
    <div suiFormField>
      <label>Country</label>
      <sui-select suiPlaceholder="Country" [suiOptions]="countries"></sui-select>
    </div>
  </div>
  <h4 sui-header suiDividing>Billing Information</h4>
  <div suiFormField>
    <label>Card Type</label>
    <sui-select suiPlaceholder="Type" [suiOptions]="cards"></sui-select>
  </div>
  <div suiFormFields>
    <div suiFormField suiWidth="seven">
      <label>Card Number</label>
      <input type="text" name="card[number]" maxlength="16" placeholder="Card #">
    </div>
    <div suiFormField suiWidth="three">
      <label>CVC</label>
      <input type="text" name="card[cvc]" maxlength="3" placeholder="CVC">
    </div>
    <div suiFormField suiWidth="six">
      <label>Expiration</label>
      <div suiFormFields suiWidth="two">
        <div suiFormField>
          <sui-select suiPlaceholder="Month" [suiOptions]="months"></sui-select>
        </div>
        <div suiFormField>
          <input type="text" name="card[expire-year]" maxlength="4" placeholder="Year">
        </div>
      </div>
    </div>
  </div>
  <h4 sui-header suiDividing>Receipt</h4>
  <div suiFormField>
    <label>Send Receipt To:</label>
    <sui-select suiPlaceholder="Saved Contacts" [suiOptions]="contacts"></sui-select>
  </div>
  <div sui-segment>
    <div suiFormField>
      <sui-checkbox suiType="toggle">Do not include a receipt in the package</sui-checkbox>
    </div>
  </div>
  <div sui-button tabindex="0">Submit Order</div>
</form>
`;var nt=`<div sui-form>
  <div suiFormField>
    <label>User Input</label>
    <input type="text">
  </div>
</div>
`;var at=`<div sui-form>
  <div suiFormFields>
    <div suiFormField>
      <label>First name</label>
      <input type="text" placeholder="First Name">
    </div>
    <div suiFormField>
      <label>Middle name</label>
      <input type="text" placeholder="Middle Name">
    </div>
    <div suiFormField>
      <label>Last name</label>
      <input type="text" placeholder="Last Name">
    </div>
  </div>
</div>
`;var lt=`<div sui-form>
  <div suiFormFields suiWidth="three">
    <div suiFormField>
      <label>First name</label>
      <input type="text" placeholder="First Name">
    </div>
    <div suiFormField>
      <label>Middle name</label>
      <input type="text" placeholder="Middle Name">
    </div>
    <div suiFormField>
      <label>Last name</label>
      <input type="text" placeholder="Last Name">
    </div>
  </div>
</div>
`;var dt=`<div sui-form>
  <div suiFormFields suiInline>
    <div suiFormField suiWidth="eight">
      <label>Name</label>
      <input type="text" placeholder="First Name">
    </div>
    <div suiFormField suiWidth="three">
      <input type="text" placeholder="Middle Name">
    </div>
    <div suiFormField suiWidth="five">
      <input type="text" placeholder="Last Name">
    </div>
  </div>
</div>
`;var rt=`<div sui-form>
  <div suiFormField>
    <label>Text</label>
    <textarea></textarea>
  </div>
  <div suiFormField>
    <label>Short Text</label>
    <textarea rows="2"></textarea>
  </div>
</div>
`;var mt=`<div sui-form>
  <div suiFormField suiInline>
    <sui-checkbox>Checkbox</sui-checkbox>
  </div>
  <div suiFormField suiInline>
    <sui-checkbox suiType="slider">Slider</sui-checkbox>
    <label></label>
  </div>
  <div suiFormField suiInline>
    <sui-checkbox suiType="toggle">Toggle</sui-checkbox>
  </div>
</div>
`;var ot=`<div sui-form>
  <div suiFormFields>
    <label>Select your favorite fruit:</label>
    <div suiFormField>
      <sui-checkbox suiType="radio">Apples</sui-checkbox>
    </div>
    <div suiFormField>
      <sui-checkbox suiType="radio">Oranges</sui-checkbox>
    </div>
    <div suiFormField>
      <sui-checkbox suiType="radio">Pears</sui-checkbox>
    </div>
    <div suiFormField>
      <sui-checkbox suiType="radio">Grapefruit</sui-checkbox>
    </div>
  </div>
  <div suiFormFields suiGrouped>
    <label>Select your second favorite fruit:</label>
    <div suiFormField>
      <sui-checkbox suiType="radio">Apples</sui-checkbox>
    </div>
    <div suiFormField>
      <sui-checkbox suiType="radio">Oranges</sui-checkbox>
    </div>
    <div suiFormField>
      <sui-checkbox suiType="radio">Pears</sui-checkbox>
    </div>
    <div suiFormField>
      <sui-checkbox suiType="radio">Grapefruit</sui-checkbox>
    </div>
  </div>
</div>
`;var st=`<div sui-form>
  <div suiFormField>
    <label>Gender</label>
    <sui-select suiPlaceholder="Gender" [suiOptions]="gender"></sui-select>
  </div>
</div>
`;var ct=`<div sui-form>
  <div suiFormField>
    <label>Country</label>
    <sui-select suiSearch suiPlaceholder="Country" [suiOptions]="countries"></sui-select>
  </div>
</div>
`;var pt=`<div sui-form>
  <div suiFormField>
    <label>Country</label>
    <sui-select suiMultiple suiPlaceholder="Country" [suiOptions]="countries"></sui-select>
  </div>
</div>
`;var ut=`<div sui-form>
  <div suiFormField>
    <select>
      <option value="">Gender</option>
      <option value="1">Male</option>
      <option value="0">Female</option>
    </select>
  </div>
</div>
`;var vt=`<div sui-form>
  <div sui-message>
    <div class="header">We had some issues</div>
    <ul class="list">
      <li>Please enter your first name</li>
      <li>Please enter your last name</li>
    </ul>
  </div>
</div>
`;var xt=`<div sui-form suiLoading>
  <div suiFormField>
    <label>E-mail</label>
    <input type="email" placeholder="joe@schmoe.com">
  </div>
  <div sui-button>Submit</div>
</div>
`;var St=`<div sui-form suiState="success">
  <div suiFormField>
    <label>E-mail</label>
    <input type="email" placeholder="joe@schmoe.com">
  </div>
  <div sui-message suiState="success">
    <div suiMessageHeader>Form Completed</div>
    <p>Youre all signed up for the newsletter.</p>
  </div>
  <div sui-button>Submit</div>
</div>
`;var ht=`<div sui-form suiState="error">
  <div suiFormField>
    <label>E-mail</label>
    <input type="email" placeholder="joe@schmoe.com">
  </div>
  <div sui-message suiState="error">
    <div suiMessageHeader>Action Forbidden</div>
    <p>You can only sign up for an account once with a given e-mail address.</p>
  </div>
  <div sui-button>Submit</div>
</div>
`;var ft=`<div sui-form suiState="warning">
  <div suiFormField>
    <label>E-mail</label>
    <input type="email" placeholder="joe@schmoe.com">
  </div>
  <div sui-message suiState="warning">
    <div suiMessageHeader>Action Forbidden</div>
    <ul suiMessageList>
      <li>That e-mail has been subscribed, but you have not yet clicked the verification link in your e-mail.
      </li>
    </ul>
  </div>
  <div sui-button>Submit</div>
</div>
`;var Et=`<div sui-form>
  <div suiFormFields suiWidth="two">
    <div suiFormField suiError>
      <label>First Name</label>
      <input placeholder="First Name" type="text">
    </div>
    <div suiFormField>
      <label>Last Name</label>
      <input placeholder="Last Name" type="text">
    </div>
  </div>
  <div suiFormField suiError>
    <label>Gender</label>
    <sui-select suiPlaceholder="Gender" [suiOptions]="gender"></sui-select>
  </div>
  <div suiFormField suiError suiInline>
    <sui-checkbox>
      I agree to the Terms and Conditions
    </sui-checkbox>
  </div>
</div>
`;var gt=`<div sui-form>
  <div suiFormFields suiWidth="two">
    <div suiFormField disabled>
      <label>First Name</label>
      <input placeholder="First Name" type="text">
    </div>
    <div suiFormField disabled>
      <label>Last Name</label>
      <input placeholder="Last Name" type="text">
    </div>
  </div>
</div>
`;var bt=`<div sui-form>
  <div suiFormFields suiWidth="two">
    <div suiFormField>
      <label>First Name</label>
      <input placeholder="Read Only" readonly="" type="text">
    </div>
    <div suiFormField>
      <label>Last Name</label>
      <input placeholder="Read Only" readonly="" type="text">
    </div>
  </div>
</div>
`;var yt=`<div sui-form suiSize="mini">
  <div suiFormFields suiWidth="two">
    <div suiFormField>
      <label>First Name</label>
      <input placeholder="First Name" type="text">
    </div>
    <div suiFormField>
      <label>Last Name</label>
      <input placeholder="Last Name" type="text">
    </div>
  </div>
  <div sui-button>Submit</div>
</div>
`;var Ct=`<div sui-form suiSize="tiny">
  <div suiFormFields suiWidth="two">
    <div suiFormField>
      <label>First Name</label>
      <input placeholder="First Name" type="text">
    </div>
    <div suiFormField>
      <label>Last Name</label>
      <input placeholder="Last Name" type="text">
    </div>
  </div>
  <div sui-button>Submit</div>
</div>
`;var Ft=`<div sui-form suiSize="small">
  <div suiFormFields suiWidth="two">
    <div suiFormField>
      <label>First Name</label>
      <input placeholder="First Name" type="text">
    </div>
    <div suiFormField>
      <label>Last Name</label>
      <input placeholder="Last Name" type="text">
    </div>
  </div>
  <div sui-button>Submit</div>
</div>
`;var Dt=`<div sui-form suiSize="large">
  <div suiFormFields suiWidth="two">
    <div suiFormField>
      <label>First Name</label>
      <input placeholder="First Name" type="text">
    </div>
    <div suiFormField>
      <label>Last Name</label>
      <input placeholder="Last Name" type="text">
    </div>
  </div>
  <div sui-button>Submit</div>
</div>
`;var Mt=`<div sui-form suiSize="big">
  <div suiFormFields suiWidth="two">
    <div suiFormField>
      <label>First Name</label>
      <input placeholder="First Name" type="text">
    </div>
    <div suiFormField>
      <label>Last Name</label>
      <input placeholder="Last Name" type="text">
    </div>
  </div>
  <div sui-button>Submit</div>
</div>
`;var _t=`<div sui-form suiSize="huge">
  <div suiFormFields suiWidth="two">
    <div suiFormField>
      <label>First Name</label>
      <input placeholder="First Name" type="text">
    </div>
    <div suiFormField>
      <label>Last Name</label>
      <input placeholder="Last Name" type="text">
    </div>
  </div>
  <div sui-button>Submit</div>
</div>
`;var wt=`<div sui-form suiSize="massive">
  <div suiFormFields suiWidth="two">
    <div suiFormField>
      <label>First Name</label>
      <input placeholder="First Name" type="text">
    </div>
    <div suiFormField>
      <label>Last Name</label>
      <input placeholder="Last Name" type="text">
    </div>
  </div>
  <div sui-button>Submit</div>
</div>
`;var Tt=`<div sui-form suiEqualWidth>
  <div suiFormFields>
    <div suiFormField>
      <label>Username</label>
      <input type="text" placeholder="Username">
    </div>
    <div suiFormField>
      <label>Password</label>
      <input type="password">
    </div>
  </div>
  <div suiFormFields>
    <div suiFormField>
      <label>First name</label>
      <input type="text" placeholder="First Name">
    </div>
    <div suiFormField>
      <label>Middle name</label>
      <input type="text" placeholder="Middle Name">
    </div>
    <div suiFormField>
      <label>Last name</label>
      <input type="text" placeholder="Last Name">
    </div>
  </div>
</div>
`;var It=`<div sui-segment suiInverted>
  <div sui-form suiInverted>
    <div suiFormFields suiWidth="two">
      <div suiFormField>
        <label>Username</label>
        <input type="text" placeholder="Username">
      </div>
      <div suiFormField>
        <label>Password</label>
        <input type="password">
      </div>
    </div>
    <div suiFormField suiInline>
      <sui-checkbox>I agree to terms and conditions</sui-checkbox>
    </div>
    <div sui-button>Submit</div>
  </div>
</div>
`;var At=`<div sui-form>
  <div suiFormField suiInline>
    <label>Last name</label>
    <input type="text" placeholder="Full Name">
  </div>
</div>
`;var kt=`<div sui-form>
  <div suiFormFields>
    <div suiFormField suiWidth="six">
      <label>First name</label>
      <input type="text" placeholder="First Name">
    </div>
    <div suiFormField suiWidth="four">
      <label>Middle</label>
      <input type="text" placeholder="Middle Name">
    </div>
    <div suiFormField suiWidth="six">
      <label>Last name</label>
      <input type="text" placeholder="Last Name">
    </div>
  </div>
  <div suiFormFields>
    <div suiFormField suiWidth="two">
      <input type="text" placeholder="2 Wide">
    </div>
    <div suiFormField suiWidth="twelve">
      <input type="text" placeholder="12 Wide">
    </div>
    <div suiFormField suiWidth="two">
      <input type="text" placeholder="2 Wide">
    </div>
  </div>
  <div suiFormFields>
    <div suiFormField suiWidth="eight">
      <input type="text" placeholder="8 Wide">
    </div>
    <div suiFormField suiWidth="six">
      <input type="text" placeholder="6 Wide">
    </div>
    <div suiFormField suiWidth="two">
      <input type="text" placeholder="2 Wide">
    </div>
  </div>
</div>
`;var Bt=`<div sui-form>
  <div suiFormField suiRequired>
    <label>Last name</label>
    <input type="text" placeholder="Full Name">
  </div>
  <div suiFormField suiInline suiRequired>
    <sui-checkbox>I agree to terms and conditions</sui-checkbox>
  </div>
</div>
`;var Gt=`<div sui-form>
  <div suiFormFields suiWidth="three">
    <div suiFormField>
      <label>First name</label>
      <input type="text" placeholder="First Name">
    </div>
    <div suiFormField>
      <label>Middle name</label>
      <input type="text" placeholder="Middle Name">
    </div>
    <div suiFormField>
      <label>Last name</label>
      <input type="text" placeholder="Last Name">
    </div>
  </div>
</div>
`;var Nt=`<div sui-form>
  <div suiFormFields suiGrouped>
    <div suiFormField>
      <sui-checkbox suiType="radio">
        Apples
      </sui-checkbox>
    </div>
    <div suiFormField>
      <sui-checkbox suiType="radio">
        Oranges
      </sui-checkbox>
    </div>
    <div suiFormField>
      <sui-checkbox suiType="radio">
        Pears
      </sui-checkbox>
    </div>
    <div suiFormField>
      <sui-checkbox suiType="radio">
        Grapefruit
      </sui-checkbox>
    </div>
  </div>
</div>
`;var Wt=`<div sui-form>
  <div suiFormFields>
    <div suiFormField>
      <label>Username</label>
      <input type="text" placeholder="Username">
    </div>
    <div suiFormField>
      <label>Password</label>
      <input type="password">
    </div>
  </div>
  <div suiFormFields suiEqualWidth>
    <div suiFormField>
      <label>First name</label>
      <input type="text" placeholder="First Name">
    </div>
    <div suiFormField>
      <label>Middle name</label>
      <input type="text" placeholder="Middle Name">
    </div>
    <div suiFormField>
      <label>Last name</label>
      <input type="text" placeholder="Last Name">
    </div>
  </div>
</div>
`;var Rt=`<div sui-form>
  <div suiFormFields suiInline>
    <label>Phone Number</label>
    <div suiFormField>
      <input type="text" placeholder="(xxx)">
    </div>
    <div suiFormField>
      <input type="text" placeholder="xxx">
    </div>
    <div suiFormField>
      <input type="text" placeholder="xxxx">
    </div>
  </div>
</div>
`;var Pt=`<div sui-form>
  <div suiFormFields suiInline>
    <label>What's your favourite fruit?</label>
    <div suiFormField>
      <sui-checkbox suiType="radio">
        Apples
      </sui-checkbox>
    </div>
    <div suiFormField>
      <sui-checkbox suiType="radio">
        Oranges
      </sui-checkbox>
    </div>
    <div suiFormField>
      <sui-checkbox suiType="radio">
        Pears
      </sui-checkbox>
    </div>
    <div suiFormField>
      <sui-checkbox suiType="radio">
        Grapefruit
      </sui-checkbox>
    </div>
  </div>
</div>
`;var g=class{constructor(){this.states=[{text:`Alabama`,value:`al`}],this.countries=[{text:`Albania`,value:`al`,flag:`al`},{text:`Nigeria`,value:`ng`,flag:`ng`}],this.months=[{text:`January`,value:`jan`}],this.cards=[{text:`Visa`,value:`visa`}],this.contacts=[{text:`Justen Kitsune`,image:{avatar:!0,src:`https://semantic-ui.com/images/avatar/small/stevie.jpg`}}],this.gender=[{text:`Male`},{text:`Female`}]}};var Jt=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-basic-example`]],standalone:!1,features:[uo$1],decls:14,vars:0,consts:[[`sui-form`,``],[`suiFormField`,``],[`type`,`text`,`name`,`first-name`,`placeholder`,`First Name`],[`type`,`text`,`name`,`last-name`,`placeholder`,`Last Name`],[`sui-button`,``,`type`,`submit`]],template:function(l,d){l&1&&(rs(0,`form`,0)(1,`div`,1)(2,`label`),RC(3,`First Name`),Fu(),Hh(4,`input`,2),Fu(),rs(5,`div`,1)(6,`label`),RC(7,`Last Name`),Fu(),Hh(8,`input`,3),Fu(),rs(9,`div`,1)(10,`sui-checkbox`),RC(11,`I agree to the terms and conditions`),Fu()(),rs(12,`button`,4),RC(13,`Submit`),Fu()())},dependencies:[hi$1,di$1,xe,Ni$1,wi$1,P,Ii$1],encapsulation:2,changeDetection:1})}}return n})();var Lt=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-basic-alt-example`]],standalone:!1,features:[uo$1],decls:63,vars:5,consts:[[`sui-form`,``],[`sui-header`,``,`suiDividing`,``],[`suiFormField`,``],[`suiFormFields`,``,`suiWidth`,`two`],[`type`,`text`,`name`,`shipping[first-name]`,`placeholder`,`First Name`],[`type`,`text`,`name`,`shipping[last-name]`,`placeholder`,`Last Name`],[`suiFormFields`,``],[`suiFormField`,``,`suiWidth`,`twelve`],[`type`,`text`,`name`,`shipping[address]`,`placeholder`,`Street Address`],[`suiFormField`,``,`suiWidth`,`four`],[`type`,`text`,`name`,`shipping[address-2]`,`placeholder`,`Apt #`],[`suiPlaceholder`,`State`,3,`suiOptions`],[`suiPlaceholder`,`Country`,3,`suiOptions`],[`suiPlaceholder`,`Type`,3,`suiOptions`],[`suiFormField`,``,`suiWidth`,`seven`],[`type`,`text`,`name`,`card[number]`,`maxlength`,`16`,`placeholder`,`Card #`],[`suiFormField`,``,`suiWidth`,`three`],[`type`,`text`,`name`,`card[cvc]`,`maxlength`,`3`,`placeholder`,`CVC`],[`suiFormField`,``,`suiWidth`,`six`],[`suiPlaceholder`,`Month`,3,`suiOptions`],[`type`,`text`,`name`,`card[expire-year]`,`maxlength`,`4`,`placeholder`,`Year`],[`suiPlaceholder`,`Saved Contacts`,3,`suiOptions`],[`sui-segment`,``],[`suiType`,`toggle`],[`sui-button`,``,`tabindex`,`0`]],template:function(l,d){l&1&&(rs(0,`form`,0)(1,`h4`,1),RC(2,`Shipping Information`),Fu(),rs(3,`div`,2)(4,`label`),RC(5,`Name`),Fu(),rs(6,`div`,3)(7,`div`,2),Hh(8,`input`,4),Fu(),rs(9,`div`,2),Hh(10,`input`,5),Fu()()(),rs(11,`div`,2)(12,`label`),RC(13,`Billing Address`),Fu(),rs(14,`div`,6)(15,`div`,7),Hh(16,`input`,8),Fu(),rs(17,`div`,9),Hh(18,`input`,10),Fu()()(),rs(19,`div`,3)(20,`div`,2)(21,`label`),RC(22,`State`),Fu(),Hh(23,`sui-select`,11),Fu(),rs(24,`div`,2)(25,`label`),RC(26,`Country`),Fu(),Hh(27,`sui-select`,12),Fu()(),rs(28,`h4`,1),RC(29,`Billing Information`),Fu(),rs(30,`div`,2)(31,`label`),RC(32,`Card Type`),Fu(),Hh(33,`sui-select`,13),Fu(),rs(34,`div`,6)(35,`div`,14)(36,`label`),RC(37,`Card Number`),Fu(),Hh(38,`input`,15),Fu(),rs(39,`div`,16)(40,`label`),RC(41,`CVC`),Fu(),Hh(42,`input`,17),Fu(),rs(43,`div`,18)(44,`label`),RC(45,`Expiration`),Fu(),rs(46,`div`,3)(47,`div`,2),Hh(48,`sui-select`,19),Fu(),rs(49,`div`,2),Hh(50,`input`,20),Fu()()()(),rs(51,`h4`,1),RC(52,`Receipt`),Fu(),rs(53,`div`,2)(54,`label`),RC(55,`Send Receipt To:`),Fu(),Hh(56,`sui-select`,21),Fu(),rs(57,`div`,22)(58,`div`,2)(59,`sui-checkbox`,23),RC(60,`Do not include a receipt in the package`),Fu()()(),rs(61,`div`,24),RC(62,`Submit Order`),Fu()()),l&2&&(HD(23),Bh(`suiOptions`,d.states),HD(4),Bh(`suiOptions`,d.countries),HD(6),Bh(`suiOptions`,d.cards),HD(15),Bh(`suiOptions`,d.months),HD(8),Bh(`suiOptions`,d.contacts))},dependencies:[hi$1,di$1,xe,Ni$1,wi$1,Oi$1,Ys$1,P,Ii$1,ze$1,Oe],encapsulation:2,changeDetection:1})}}return n})();var Ht=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-user-input-example`]],standalone:!1,features:[uo$1],decls:5,vars:0,consts:[[`sui-form`,``],[`suiFormField`,``],[`type`,`text`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`label`),RC(3,`User Input`),Fu(),Hh(4,`input`,2),Fu()())},dependencies:[Ni$1,wi$1],encapsulation:2,changeDetection:1})}}return n})();var Vt=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-fields-example`]],standalone:!1,features:[uo$1],decls:14,vars:0,consts:[[`sui-form`,``],[`suiFormFields`,``],[`suiFormField`,``],[`type`,`text`,`placeholder`,`First Name`],[`type`,`text`,`placeholder`,`Middle Name`],[`type`,`text`,`placeholder`,`Last Name`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2)(3,`label`),RC(4,`First name`),Fu(),Hh(5,`input`,3),Fu(),rs(6,`div`,2)(7,`label`),RC(8,`Middle name`),Fu(),Hh(9,`input`,4),Fu(),rs(10,`div`,2)(11,`label`),RC(12,`Last name`),Fu(),Hh(13,`input`,5),Fu()()())},dependencies:[Ni$1,wi$1,Oi$1],encapsulation:2,changeDetection:1})}}return n})();var qt=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-fields-width-example`]],standalone:!1,features:[uo$1],decls:14,vars:0,consts:[[`sui-form`,``],[`suiFormFields`,``,`suiWidth`,`three`],[`suiFormField`,``],[`type`,`text`,`placeholder`,`First Name`],[`type`,`text`,`placeholder`,`Middle Name`],[`type`,`text`,`placeholder`,`Last Name`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2)(3,`label`),RC(4,`First name`),Fu(),Hh(5,`input`,3),Fu(),rs(6,`div`,2)(7,`label`),RC(8,`Middle name`),Fu(),Hh(9,`input`,4),Fu(),rs(10,`div`,2)(11,`label`),RC(12,`Last name`),Fu(),Hh(13,`input`,5),Fu()()())},dependencies:[Ni$1,wi$1,Oi$1],encapsulation:2,changeDetection:1})}}return n})();var Ot=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-fields-inline-example`]],standalone:!1,features:[uo$1],decls:10,vars:0,consts:[[`sui-form`,``],[`suiFormFields`,``,`suiInline`,``],[`suiFormField`,``,`suiWidth`,`eight`],[`type`,`text`,`placeholder`,`First Name`],[`suiFormField`,``,`suiWidth`,`three`],[`type`,`text`,`placeholder`,`Middle Name`],[`suiFormField`,``,`suiWidth`,`five`],[`type`,`text`,`placeholder`,`Last Name`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2)(3,`label`),RC(4,`Name`),Fu(),Hh(5,`input`,3),Fu(),rs(6,`div`,4),Hh(7,`input`,5),Fu(),rs(8,`div`,6),Hh(9,`input`,7),Fu()()())},dependencies:[Ni$1,wi$1,Oi$1],encapsulation:2,changeDetection:1})}}return n})();var Ut=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-text-area-example`]],standalone:!1,features:[uo$1],decls:9,vars:0,consts:[[`sui-form`,``],[`suiFormField`,``],[`rows`,`2`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`label`),RC(3,`Text`),Fu(),Hh(4,`textarea`),Fu(),rs(5,`div`,1)(6,`label`),RC(7,`Short Text`),Fu(),Hh(8,`textarea`,2),Fu()())},dependencies:[Ni$1,wi$1],encapsulation:2,changeDetection:1})}}return n})();var jt=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-checkbox-example`]],standalone:!1,features:[uo$1],decls:11,vars:0,consts:[[`sui-form`,``],[`suiFormField`,``,`suiInline`,``],[`suiType`,`slider`],[`suiType`,`toggle`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`sui-checkbox`),RC(3,`Checkbox`),Fu()(),rs(4,`div`,1)(5,`sui-checkbox`,2),RC(6,`Slider`),Fu(),Hh(7,`label`),Fu(),rs(8,`div`,1)(9,`sui-checkbox`,3),RC(10,`Toggle`),Fu()()())},dependencies:[Ni$1,wi$1,P],encapsulation:2,changeDetection:1})}}return n})();var Yt=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-radio-example`]],standalone:!1,features:[uo$1],decls:31,vars:0,consts:[[`sui-form`,``],[`suiFormFields`,``],[`suiFormField`,``],[`suiType`,`radio`],[`suiFormFields`,``,`suiGrouped`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`label`),RC(3,`Select your favorite fruit:`),Fu(),rs(4,`div`,2)(5,`sui-checkbox`,3),RC(6,`Apples`),Fu()(),rs(7,`div`,2)(8,`sui-checkbox`,3),RC(9,`Oranges`),Fu()(),rs(10,`div`,2)(11,`sui-checkbox`,3),RC(12,`Pears`),Fu()(),rs(13,`div`,2)(14,`sui-checkbox`,3),RC(15,`Grapefruit`),Fu()()(),rs(16,`div`,4)(17,`label`),RC(18,`Select your second favorite fruit:`),Fu(),rs(19,`div`,2)(20,`sui-checkbox`,3),RC(21,`Apples`),Fu()(),rs(22,`div`,2)(23,`sui-checkbox`,3),RC(24,`Oranges`),Fu()(),rs(25,`div`,2)(26,`sui-checkbox`,3),RC(27,`Pears`),Fu()(),rs(28,`div`,2)(29,`sui-checkbox`,3),RC(30,`Grapefruit`),Fu()()()())},dependencies:[Ni$1,wi$1,Oi$1,P],encapsulation:2,changeDetection:1})}}return n})();var Xt=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-dropdown-example`]],standalone:!1,features:[uo$1],decls:5,vars:1,consts:[[`sui-form`,``],[`suiFormField`,``],[`suiPlaceholder`,`Gender`,3,`suiOptions`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`label`),RC(3,`Gender`),Fu(),Hh(4,`sui-select`,2),Fu()()),l&2&&(HD(4),Bh(`suiOptions`,d.gender))},dependencies:[Ni$1,wi$1,Oe],encapsulation:2,changeDetection:1})}}return n})();var $t=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-dropdown-alt-example`]],standalone:!1,features:[uo$1],decls:5,vars:1,consts:[[`sui-form`,``],[`suiFormField`,``],[`suiSearch`,``,`suiPlaceholder`,`Country`,3,`suiOptions`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`label`),RC(3,`Country`),Fu(),Hh(4,`sui-select`,2),Fu()()),l&2&&(HD(4),Bh(`suiOptions`,d.countries))},dependencies:[Ni$1,wi$1,Oe],encapsulation:2,changeDetection:1})}}return n})();var Kt=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-multiple-select-example`]],standalone:!1,features:[uo$1],decls:5,vars:1,consts:[[`sui-form`,``],[`suiFormField`,``],[`suiMultiple`,``,`suiPlaceholder`,`Country`,3,`suiOptions`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`label`),RC(3,`Country`),Fu(),Hh(4,`sui-select`,2),Fu()()),l&2&&(HD(4),Bh(`suiOptions`,d.countries))},dependencies:[Ni$1,wi$1,Oe],encapsulation:2,changeDetection:1})}}return n})();var Qt=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-html-select-example`]],standalone:!1,features:[uo$1],decls:9,vars:0,consts:[[`sui-form`,``],[`suiFormField`,``],[`value`,``],[`value`,`1`],[`value`,`0`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`select`)(3,`option`,2),RC(4,`Gender`),Fu(),rs(5,`option`,3),RC(6,`Male`),Fu(),rs(7,`option`,4),RC(8,`Female`),Fu()()()())},dependencies:[fi$1,pi$2,Ni$1,wi$1],encapsulation:2,changeDetection:1})}}return n})();var Zt=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-message-example`]],standalone:!1,features:[uo$1],decls:9,vars:0,consts:[[`sui-form`,``],[`sui-message`,``],[1,`header`],[1,`list`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2),RC(3,`We had some issues`),Fu(),rs(4,`ul`,3)(5,`li`),RC(6,`Please enter your first name`),Fu(),rs(7,`li`),RC(8,`Please enter your last name`),Fu()()()())},dependencies:[wi$1,li$1],encapsulation:2,changeDetection:1})}}return n})();var ei=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-loading-example`]],standalone:!1,features:[uo$1],decls:7,vars:0,consts:[[`sui-form`,``,`suiLoading`,``],[`suiFormField`,``],[`type`,`email`,`placeholder`,`joe@schmoe.com`],[`sui-button`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`label`),RC(3,`E-mail`),Fu(),Hh(4,`input`,2),Fu(),rs(5,`div`,3),RC(6,`Submit`),Fu()())},dependencies:[Ni$1,wi$1,Ii$1],encapsulation:2,changeDetection:1})}}return n})();var ti=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-success-example`]],standalone:!1,features:[uo$1],decls:12,vars:0,consts:[[`sui-form`,``,`suiState`,`success`],[`suiFormField`,``],[`type`,`email`,`placeholder`,`joe@schmoe.com`],[`sui-message`,``,`suiState`,`success`],[`suiMessageHeader`,``],[`sui-button`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`label`),RC(3,`E-mail`),Fu(),Hh(4,`input`,2),Fu(),rs(5,`div`,3)(6,`div`,4),RC(7,`Form Completed`),Fu(),rs(8,`p`),RC(9,`Youre all signed up for the newsletter.`),Fu()(),rs(10,`div`,5),RC(11,`Submit`),Fu()())},dependencies:[Ni$1,wi$1,li$1,ri$1,Ii$1],encapsulation:2,changeDetection:1})}}return n})();var ii=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-error-example`]],standalone:!1,features:[uo$1],decls:12,vars:0,consts:[[`sui-form`,``,`suiState`,`error`],[`suiFormField`,``],[`type`,`email`,`placeholder`,`joe@schmoe.com`],[`sui-message`,``,`suiState`,`error`],[`suiMessageHeader`,``],[`sui-button`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`label`),RC(3,`E-mail`),Fu(),Hh(4,`input`,2),Fu(),rs(5,`div`,3)(6,`div`,4),RC(7,`Action Forbidden`),Fu(),rs(8,`p`),RC(9,`You can only sign up for an account once with a given e-mail address.`),Fu()(),rs(10,`div`,5),RC(11,`Submit`),Fu()())},dependencies:[Ni$1,wi$1,li$1,ri$1,Ii$1],encapsulation:2,changeDetection:1})}}return n})();var ni=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-warning-example`]],standalone:!1,features:[uo$1],decls:13,vars:0,consts:[[`sui-form`,``,`suiState`,`warning`],[`suiFormField`,``],[`type`,`email`,`placeholder`,`joe@schmoe.com`],[`sui-message`,``,`suiState`,`warning`],[`suiMessageHeader`,``],[`suiMessageList`,``],[`sui-button`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`label`),RC(3,`E-mail`),Fu(),Hh(4,`input`,2),Fu(),rs(5,`div`,3)(6,`div`,4),RC(7,`Action Forbidden`),Fu(),rs(8,`ul`,5)(9,`li`),RC(10,`That e-mail has been subscribed, but you have not yet clicked the verification link in your e-mail. `),Fu()()(),rs(11,`div`,6),RC(12,`Submit`),Fu()())},dependencies:[Ni$1,wi$1,li$1,ri$1,pi$3,Ii$1],encapsulation:2,changeDetection:1})}}return n})();var ai=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-field-error-example`]],standalone:!1,features:[uo$1],decls:17,vars:1,consts:[[`sui-form`,``],[`suiFormFields`,``,`suiWidth`,`two`],[`suiFormField`,``,`suiError`,``],[`placeholder`,`First Name`,`type`,`text`],[`suiFormField`,``],[`placeholder`,`Last Name`,`type`,`text`],[`suiPlaceholder`,`Gender`,3,`suiOptions`],[`suiFormField`,``,`suiError`,``,`suiInline`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2)(3,`label`),RC(4,`First Name`),Fu(),Hh(5,`input`,3),Fu(),rs(6,`div`,4)(7,`label`),RC(8,`Last Name`),Fu(),Hh(9,`input`,5),Fu()(),rs(10,`div`,2)(11,`label`),RC(12,`Gender`),Fu(),Hh(13,`sui-select`,6),Fu(),rs(14,`div`,7)(15,`sui-checkbox`),RC(16,` I agree to the Terms and Conditions `),Fu()()()),l&2&&(HD(13),Bh(`suiOptions`,d.gender))},dependencies:[Ni$1,wi$1,Oi$1,P,Oe],encapsulation:2,changeDetection:1})}}return n})();var li=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-disabled-example`]],standalone:!1,features:[uo$1],decls:10,vars:0,consts:[[`sui-form`,``],[`suiFormFields`,``,`suiWidth`,`two`],[`suiFormField`,``,`disabled`,``],[`placeholder`,`First Name`,`type`,`text`],[`placeholder`,`Last Name`,`type`,`text`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2)(3,`label`),RC(4,`First Name`),Fu(),Hh(5,`input`,3),Fu(),rs(6,`div`,2)(7,`label`),RC(8,`Last Name`),Fu(),Hh(9,`input`,4),Fu()()())},dependencies:[Ni$1,wi$1,Oi$1],encapsulation:2,changeDetection:1})}}return n})();var di=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-read-only-example`]],standalone:!1,features:[uo$1],decls:10,vars:0,consts:[[`sui-form`,``],[`suiFormFields`,``,`suiWidth`,`two`],[`suiFormField`,``],[`placeholder`,`Read Only`,`readonly`,``,`type`,`text`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2)(3,`label`),RC(4,`First Name`),Fu(),Hh(5,`input`,3),Fu(),rs(6,`div`,2)(7,`label`),RC(8,`Last Name`),Fu(),Hh(9,`input`,3),Fu()()())},dependencies:[Ni$1,wi$1,Oi$1],encapsulation:2,changeDetection:1})}}return n})();var ri=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-size-mini-example`]],standalone:!1,features:[uo$1],decls:12,vars:0,consts:[[`sui-form`,``,`suiSize`,`mini`],[`suiFormFields`,``,`suiWidth`,`two`],[`suiFormField`,``],[`placeholder`,`First Name`,`type`,`text`],[`placeholder`,`Last Name`,`type`,`text`],[`sui-button`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2)(3,`label`),RC(4,`First Name`),Fu(),Hh(5,`input`,3),Fu(),rs(6,`div`,2)(7,`label`),RC(8,`Last Name`),Fu(),Hh(9,`input`,4),Fu()(),rs(10,`div`,5),RC(11,`Submit`),Fu()())},dependencies:[Ni$1,wi$1,Oi$1,Ii$1],encapsulation:2,changeDetection:1})}}return n})();var mi=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-size-tiny-example`]],standalone:!1,features:[uo$1],decls:12,vars:0,consts:[[`sui-form`,``,`suiSize`,`tiny`],[`suiFormFields`,``,`suiWidth`,`two`],[`suiFormField`,``],[`placeholder`,`First Name`,`type`,`text`],[`placeholder`,`Last Name`,`type`,`text`],[`sui-button`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2)(3,`label`),RC(4,`First Name`),Fu(),Hh(5,`input`,3),Fu(),rs(6,`div`,2)(7,`label`),RC(8,`Last Name`),Fu(),Hh(9,`input`,4),Fu()(),rs(10,`div`,5),RC(11,`Submit`),Fu()())},dependencies:[Ni$1,wi$1,Oi$1,Ii$1],encapsulation:2,changeDetection:1})}}return n})();var oi=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-size-small-example`]],standalone:!1,features:[uo$1],decls:12,vars:0,consts:[[`sui-form`,``,`suiSize`,`small`],[`suiFormFields`,``,`suiWidth`,`two`],[`suiFormField`,``],[`placeholder`,`First Name`,`type`,`text`],[`placeholder`,`Last Name`,`type`,`text`],[`sui-button`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2)(3,`label`),RC(4,`First Name`),Fu(),Hh(5,`input`,3),Fu(),rs(6,`div`,2)(7,`label`),RC(8,`Last Name`),Fu(),Hh(9,`input`,4),Fu()(),rs(10,`div`,5),RC(11,`Submit`),Fu()())},dependencies:[Ni$1,wi$1,Oi$1,Ii$1],encapsulation:2,changeDetection:1})}}return n})();var si=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-size-large-example`]],standalone:!1,features:[uo$1],decls:12,vars:0,consts:[[`sui-form`,``,`suiSize`,`large`],[`suiFormFields`,``,`suiWidth`,`two`],[`suiFormField`,``],[`placeholder`,`First Name`,`type`,`text`],[`placeholder`,`Last Name`,`type`,`text`],[`sui-button`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2)(3,`label`),RC(4,`First Name`),Fu(),Hh(5,`input`,3),Fu(),rs(6,`div`,2)(7,`label`),RC(8,`Last Name`),Fu(),Hh(9,`input`,4),Fu()(),rs(10,`div`,5),RC(11,`Submit`),Fu()())},dependencies:[Ni$1,wi$1,Oi$1,Ii$1],encapsulation:2,changeDetection:1})}}return n})();var ci=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-size-big-example`]],standalone:!1,features:[uo$1],decls:12,vars:0,consts:[[`sui-form`,``,`suiSize`,`big`],[`suiFormFields`,``,`suiWidth`,`two`],[`suiFormField`,``],[`placeholder`,`First Name`,`type`,`text`],[`placeholder`,`Last Name`,`type`,`text`],[`sui-button`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2)(3,`label`),RC(4,`First Name`),Fu(),Hh(5,`input`,3),Fu(),rs(6,`div`,2)(7,`label`),RC(8,`Last Name`),Fu(),Hh(9,`input`,4),Fu()(),rs(10,`div`,5),RC(11,`Submit`),Fu()())},dependencies:[Ni$1,wi$1,Oi$1,Ii$1],encapsulation:2,changeDetection:1})}}return n})();var pi=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-size-huge-example`]],standalone:!1,features:[uo$1],decls:12,vars:0,consts:[[`sui-form`,``,`suiSize`,`huge`],[`suiFormFields`,``,`suiWidth`,`two`],[`suiFormField`,``],[`placeholder`,`First Name`,`type`,`text`],[`placeholder`,`Last Name`,`type`,`text`],[`sui-button`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2)(3,`label`),RC(4,`First Name`),Fu(),Hh(5,`input`,3),Fu(),rs(6,`div`,2)(7,`label`),RC(8,`Last Name`),Fu(),Hh(9,`input`,4),Fu()(),rs(10,`div`,5),RC(11,`Submit`),Fu()())},dependencies:[Ni$1,wi$1,Oi$1,Ii$1],encapsulation:2,changeDetection:1})}}return n})();var ui=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-size-massive-example`]],standalone:!1,features:[uo$1],decls:12,vars:0,consts:[[`sui-form`,``,`suiSize`,`massive`],[`suiFormFields`,``,`suiWidth`,`two`],[`suiFormField`,``],[`placeholder`,`First Name`,`type`,`text`],[`placeholder`,`Last Name`,`type`,`text`],[`sui-button`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2)(3,`label`),RC(4,`First Name`),Fu(),Hh(5,`input`,3),Fu(),rs(6,`div`,2)(7,`label`),RC(8,`Last Name`),Fu(),Hh(9,`input`,4),Fu()(),rs(10,`div`,5),RC(11,`Submit`),Fu()())},dependencies:[Ni$1,wi$1,Oi$1,Ii$1],encapsulation:2,changeDetection:1})}}return n})();var vi=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-equal-width-example`]],standalone:!1,features:[uo$1],decls:23,vars:0,consts:[[`sui-form`,``,`suiEqualWidth`,``],[`suiFormFields`,``],[`suiFormField`,``],[`type`,`text`,`placeholder`,`Username`],[`type`,`password`],[`type`,`text`,`placeholder`,`First Name`],[`type`,`text`,`placeholder`,`Middle Name`],[`type`,`text`,`placeholder`,`Last Name`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2)(3,`label`),RC(4,`Username`),Fu(),Hh(5,`input`,3),Fu(),rs(6,`div`,2)(7,`label`),RC(8,`Password`),Fu(),Hh(9,`input`,4),Fu()(),rs(10,`div`,1)(11,`div`,2)(12,`label`),RC(13,`First name`),Fu(),Hh(14,`input`,5),Fu(),rs(15,`div`,2)(16,`label`),RC(17,`Middle name`),Fu(),Hh(18,`input`,6),Fu(),rs(19,`div`,2)(20,`label`),RC(21,`Last name`),Fu(),Hh(22,`input`,7),Fu()()())},dependencies:[Ni$1,wi$1,Oi$1],encapsulation:2,changeDetection:1})}}return n})();var xi=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-inverted-example`]],standalone:!1,features:[uo$1],decls:16,vars:0,consts:[[`sui-segment`,``,`suiInverted`,``],[`sui-form`,``,`suiInverted`,``],[`suiFormFields`,``,`suiWidth`,`two`],[`suiFormField`,``],[`type`,`text`,`placeholder`,`Username`],[`type`,`password`],[`suiFormField`,``,`suiInline`,``],[`sui-button`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2)(3,`div`,3)(4,`label`),RC(5,`Username`),Fu(),Hh(6,`input`,4),Fu(),rs(7,`div`,3)(8,`label`),RC(9,`Password`),Fu(),Hh(10,`input`,5),Fu()(),rs(11,`div`,6)(12,`sui-checkbox`),RC(13,`I agree to terms and conditions`),Fu()(),rs(14,`div`,7),RC(15,`Submit`),Fu()()())},dependencies:[Ni$1,wi$1,Oi$1,P,Ii$1,ze$1],encapsulation:2,changeDetection:1})}}return n})();var Si=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-inline-example`]],standalone:!1,features:[uo$1],decls:5,vars:0,consts:[[`sui-form`,``],[`suiFormField`,``,`suiInline`,``],[`type`,`text`,`placeholder`,`Full Name`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`label`),RC(3,`Last name`),Fu(),Hh(4,`input`,2),Fu()())},dependencies:[Ni$1,wi$1],encapsulation:2,changeDetection:1})}}return n})();var hi=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-width-example`]],standalone:!1,features:[uo$1],decls:28,vars:0,consts:[[`sui-form`,``],[`suiFormFields`,``],[`suiFormField`,``,`suiWidth`,`six`],[`type`,`text`,`placeholder`,`First Name`],[`suiFormField`,``,`suiWidth`,`four`],[`type`,`text`,`placeholder`,`Middle Name`],[`type`,`text`,`placeholder`,`Last Name`],[`suiFormField`,``,`suiWidth`,`two`],[`type`,`text`,`placeholder`,`2 Wide`],[`suiFormField`,``,`suiWidth`,`twelve`],[`type`,`text`,`placeholder`,`12 Wide`],[`suiFormField`,``,`suiWidth`,`eight`],[`type`,`text`,`placeholder`,`8 Wide`],[`type`,`text`,`placeholder`,`6 Wide`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2)(3,`label`),RC(4,`First name`),Fu(),Hh(5,`input`,3),Fu(),rs(6,`div`,4)(7,`label`),RC(8,`Middle`),Fu(),Hh(9,`input`,5),Fu(),rs(10,`div`,2)(11,`label`),RC(12,`Last name`),Fu(),Hh(13,`input`,6),Fu()(),rs(14,`div`,1)(15,`div`,7),Hh(16,`input`,8),Fu(),rs(17,`div`,9),Hh(18,`input`,10),Fu(),rs(19,`div`,7),Hh(20,`input`,8),Fu()(),rs(21,`div`,1)(22,`div`,11),Hh(23,`input`,12),Fu(),rs(24,`div`,2),Hh(25,`input`,13),Fu(),rs(26,`div`,7),Hh(27,`input`,8),Fu()()())},dependencies:[Ni$1,wi$1,Oi$1],encapsulation:2,changeDetection:1})}}return n})();var fi=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-required-example`]],standalone:!1,features:[uo$1],decls:8,vars:0,consts:[[`sui-form`,``],[`suiFormField`,``,`suiRequired`,``],[`type`,`text`,`placeholder`,`Full Name`],[`suiFormField`,``,`suiInline`,``,`suiRequired`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`label`),RC(3,`Last name`),Fu(),Hh(4,`input`,2),Fu(),rs(5,`div`,3)(6,`sui-checkbox`),RC(7,`I agree to terms and conditions`),Fu()()())},dependencies:[Ni$1,wi$1,P],encapsulation:2,changeDetection:1})}}return n})();var Ei=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-evenly-divided-example`]],standalone:!1,features:[uo$1],decls:14,vars:0,consts:[[`sui-form`,``],[`suiFormFields`,``,`suiWidth`,`three`],[`suiFormField`,``],[`type`,`text`,`placeholder`,`First Name`],[`type`,`text`,`placeholder`,`Middle Name`],[`type`,`text`,`placeholder`,`Last Name`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2)(3,`label`),RC(4,`First name`),Fu(),Hh(5,`input`,3),Fu(),rs(6,`div`,2)(7,`label`),RC(8,`Middle name`),Fu(),Hh(9,`input`,4),Fu(),rs(10,`div`,2)(11,`label`),RC(12,`Last name`),Fu(),Hh(13,`input`,5),Fu()()())},dependencies:[Ni$1,wi$1,Oi$1],encapsulation:2,changeDetection:1})}}return n})();var gi=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-grouped-example`]],standalone:!1,features:[uo$1],decls:14,vars:0,consts:[[`sui-form`,``],[`suiFormFields`,``,`suiGrouped`,``],[`suiFormField`,``],[`suiType`,`radio`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2)(3,`sui-checkbox`,3),RC(4,` Apples `),Fu()(),rs(5,`div`,2)(6,`sui-checkbox`,3),RC(7,` Oranges `),Fu()(),rs(8,`div`,2)(9,`sui-checkbox`,3),RC(10,` Pears `),Fu()(),rs(11,`div`,2)(12,`sui-checkbox`,3),RC(13,` Grapefruit `),Fu()()()())},dependencies:[Ni$1,wi$1,Oi$1,P],encapsulation:2,changeDetection:1})}}return n})();var bi=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-equal-width-group-example`]],standalone:!1,features:[uo$1],decls:23,vars:0,consts:[[`sui-form`,``],[`suiFormFields`,``],[`suiFormField`,``],[`type`,`text`,`placeholder`,`Username`],[`type`,`password`],[`suiFormFields`,``,`suiEqualWidth`,``],[`type`,`text`,`placeholder`,`First Name`],[`type`,`text`,`placeholder`,`Middle Name`],[`type`,`text`,`placeholder`,`Last Name`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2)(3,`label`),RC(4,`Username`),Fu(),Hh(5,`input`,3),Fu(),rs(6,`div`,2)(7,`label`),RC(8,`Password`),Fu(),Hh(9,`input`,4),Fu()(),rs(10,`div`,5)(11,`div`,2)(12,`label`),RC(13,`First name`),Fu(),Hh(14,`input`,6),Fu(),rs(15,`div`,2)(16,`label`),RC(17,`Middle name`),Fu(),Hh(18,`input`,7),Fu(),rs(19,`div`,2)(20,`label`),RC(21,`Last name`),Fu(),Hh(22,`input`,8),Fu()()())},dependencies:[Ni$1,wi$1,Oi$1],encapsulation:2,changeDetection:1})}}return n})();var yi=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-inline-group-example`]],standalone:!1,features:[uo$1],decls:10,vars:0,consts:[[`sui-form`,``],[`suiFormFields`,``,`suiInline`,``],[`suiFormField`,``],[`type`,`text`,`placeholder`,`(xxx)`],[`type`,`text`,`placeholder`,`xxx`],[`type`,`text`,`placeholder`,`xxxx`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`label`),RC(3,`Phone Number`),Fu(),rs(4,`div`,2),Hh(5,`input`,3),Fu(),rs(6,`div`,2),Hh(7,`input`,4),Fu(),rs(8,`div`,2),Hh(9,`input`,5),Fu()()())},dependencies:[Ni$1,wi$1,Oi$1],encapsulation:2,changeDetection:1})}}return n})();var Ci=(()=>{class n extends g{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-inline-group-alt-example`]],standalone:!1,features:[uo$1],decls:16,vars:0,consts:[[`sui-form`,``],[`suiFormFields`,``,`suiInline`,``],[`suiFormField`,``],[`suiType`,`radio`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`label`),RC(3,`What's your favourite fruit?`),Fu(),rs(4,`div`,2)(5,`sui-checkbox`,3),RC(6,` Apples `),Fu()(),rs(7,`div`,2)(8,`sui-checkbox`,3),RC(9,` Oranges `),Fu()(),rs(10,`div`,2)(11,`sui-checkbox`,3),RC(12,` Pears `),Fu()(),rs(13,`div`,2)(14,`sui-checkbox`,3),RC(15,` Grapefruit `),Fu()()()())},dependencies:[Ni$1,wi$1,Oi$1,P],encapsulation:2,changeDetection:1})}}return n})();function $r(n,s){n&1&&Hh(0,`doc-form-basic-example`)}function Kr(n,s){n&1&&Hh(0,`doc-form-basic-alt-example`)}function Qr(n,s){n&1&&Hh(0,`doc-form-user-input-example`)}function Zr(n,s){n&1&&Hh(0,`doc-form-fields-example`)}function em(n,s){n&1&&Hh(0,`doc-form-fields-width-example`)}function tm(n,s){n&1&&Hh(0,`doc-form-fields-inline-example`)}function im(n,s){n&1&&Hh(0,`doc-form-text-area-example`)}function nm(n,s){n&1&&Hh(0,`doc-form-checkbox-example`)}function am(n,s){n&1&&Hh(0,`doc-form-radio-example`)}function lm(n,s){n&1&&Hh(0,`doc-form-dropdown-example`)}function dm(n,s){n&1&&Hh(0,`doc-form-dropdown-alt-example`)}function rm(n,s){n&1&&Hh(0,`doc-form-multiple-select-example`)}function mm(n,s){n&1&&Hh(0,`doc-form-html-select-example`)}function om(n,s){n&1&&Hh(0,`doc-form-message-example`)}function sm(n,s){n&1&&Hh(0,`doc-form-loading-example`)}function cm(n,s){n&1&&Hh(0,`doc-form-success-example`)}function pm(n,s){n&1&&Hh(0,`doc-form-error-example`)}function um(n,s){n&1&&Hh(0,`doc-form-warning-example`)}function vm(n,s){n&1&&Hh(0,`doc-form-field-error-example`)}function xm(n,s){n&1&&Hh(0,`doc-form-disabled-example`)}function Sm(n,s){n&1&&Hh(0,`doc-form-read-only-example`)}function hm(n,s){n&1&&Hh(0,`doc-form-size-mini-example`)}function fm(n,s){n&1&&Hh(0,`doc-form-size-tiny-example`)}function Em(n,s){n&1&&Hh(0,`doc-form-size-small-example`)}function gm(n,s){n&1&&Hh(0,`doc-form-size-large-example`)}function bm(n,s){n&1&&Hh(0,`doc-form-size-big-example`)}function ym(n,s){n&1&&Hh(0,`doc-form-size-huge-example`)}function Cm(n,s){n&1&&Hh(0,`doc-form-size-massive-example`)}function Fm(n,s){n&1&&Hh(0,`doc-form-equal-width-example`)}function Dm(n,s){n&1&&Hh(0,`doc-form-inverted-example`)}function Mm(n,s){n&1&&Hh(0,`doc-form-inline-example`)}function _m(n,s){n&1&&Hh(0,`doc-form-width-example`)}function wm(n,s){n&1&&Hh(0,`doc-form-required-example`)}function Tm(n,s){n&1&&Hh(0,`doc-form-evenly-divided-example`)}function Im(n,s){n&1&&Hh(0,`doc-form-grouped-example`)}function Am(n,s){n&1&&Hh(0,`doc-form-equal-width-group-example`)}function km(n,s){n&1&&Hh(0,`doc-form-inline-group-example`)}function Bm(n,s){n&1&&Hh(0,`doc-form-inline-group-alt-example`)}function Gm(n,s){if(n&1&&(rs(0,`div`)(1,`h2`,2),RC(2,`Types`),Fu(),rs(3,`doc-code-sample`,3)(4,`h3`,4),RC(5,`Form`),Fu(),rs(6,`p`),RC(7,`A form`),Fu(),Lh(8,$r,1,0,`ng-template`,5),Fu(),rs(9,`doc-code-sample`,3),Lh(10,Kr,1,0,`ng-template`,5),Fu(),Hh(11,`br`),rs(12,`h2`,2),RC(13,`Content`),Fu(),rs(14,`doc-code-sample`,3)(15,`h3`,4),RC(16,`Field`),Fu(),rs(17,`p`),RC(18,`A field is a form element containing a label and an input`),Fu(),Lh(19,Qr,1,0,`ng-template`,5),Fu(),rs(20,`doc-code-sample`,3)(21,`h3`,4),RC(22,`Fields`),Fu(),rs(23,`p`),RC(24,`A set of fields can appear grouped together`),Fu(),rs(25,`div`,6),RC(26,` Field groups automatically receive responsive styling, swapping to one field per row on mobile devices. `),Fu(),Lh(27,Zr,1,0,`ng-template`,5),Fu(),rs(28,`doc-code-sample`,3),Lh(29,em,1,0,`ng-template`,5),Fu(),rs(30,`doc-code-sample`,3),Lh(31,tm,1,0,`ng-template`,5),Fu(),rs(32,`doc-code-sample`,3)(33,`h3`,4),RC(34,`Text Area`),Fu(),rs(35,`p`),RC(36,`A textarea can be used to allow for extended user input.`),Fu(),rs(37,`div`,7),RC(38,` To specify an approximate text area size use the rows attribute. `),Fu(),Lh(39,im,1,0,`ng-template`,5),Fu(),rs(40,`doc-code-sample`,3)(41,`h3`,4),RC(42,`Checkbox`),Fu(),rs(43,`p`),RC(44,`A form can contain a `),rs(45,`a`,8),RC(46,`checkbox`),Fu()(),rs(47,`div`,7),RC(48,` UI checkbox are special, styled versions of standard HTML checkboxes `),Fu(),Lh(49,nm,1,0,`ng-template`,5),Fu(),rs(50,`doc-code-sample`,3)(51,`h3`,4),RC(52,`Radio Checkbox`),Fu(),rs(53,`p`),RC(54,`A form can contain a `),rs(55,`a`,8),RC(56,`radio checkbox`),Fu()(),Lh(57,am,1,0,`ng-template`,5),Fu(),rs(58,`doc-code-sample`,3)(59,`h3`,4),RC(60,`Dropdown`),Fu(),rs(61,`p`),RC(62,`A form can contain a `),rs(63,`a`,9),RC(64,`dropdown`),Fu()(),Lh(65,lm,1,0,`ng-template`,5),Fu(),rs(66,`doc-code-sample`,3),Lh(67,dm,1,0,`ng-template`,5),Fu(),rs(68,`doc-code-sample`,3)(69,`h3`,4),RC(70,`Multiple Select`),Fu(),rs(71,`p`),RC(72,`A multiple select is used to include several choices with one form field`),Fu(),Lh(73,rm,1,0,`ng-template`,5),Fu(),rs(74,`doc-code-sample`,3)(75,`h3`,4),RC(76,`HTML Select`),Fu(),rs(77,`p`),RC(78,`A multiple select is used to include several choices with one form field`),Fu(),Lh(79,mm,1,0,`ng-template`,5),Fu(),rs(80,`doc-code-sample`,3)(81,`h3`,4),RC(82,`Message`),Fu(),rs(83,`p`),RC(84,`A form can contain a `),rs(85,`a`,10),RC(86,`message`),Fu()(),rs(87,`div`,7),RC(88,` Any `),rs(89,`code`),RC(90,`info`),Fu(),RC(91,`, `),rs(92,`code`),RC(93,`error`),Fu(),RC(94,`, `),rs(95,`code`),RC(96,`success`),Fu(),RC(97,`, or `),rs(98,`code`),RC(99,`warning`),Fu(),RC(100,` message blocks found inside a form are hidden by default. `),Fu(),Lh(101,om,1,0,`ng-template`,5),Fu(),Hh(102,`br`),rs(103,`h2`,2),RC(104,`State`),Fu(),rs(105,`doc-code-sample`,3)(106,`h3`,4),RC(107,`Loading`),Fu(),rs(108,`p`),RC(109,`If a form is in loading state, it will automatically show a loading indicator.`),Fu(),Lh(110,sm,1,0,`ng-template`,5),Fu(),rs(111,`doc-code-sample`,3)(112,`h3`,4),RC(113,`Success`),Fu(),rs(114,`p`),RC(115,`If a form is in an success state, it will automatically show any success message blocks.`),Fu(),Lh(116,cm,1,0,`ng-template`,5),Fu(),rs(117,`doc-code-sample`,3)(118,`h3`,4),RC(119,`Error`),Fu(),rs(120,`p`),RC(121,`If a form is in an error state, it will automatically show any error message blocks.`),Fu(),Lh(122,pm,1,0,`ng-template`,5),Fu(),rs(123,`doc-code-sample`,3)(124,`h3`,4),RC(125,`Warning`),Fu(),rs(126,`p`),RC(127,`If a form is in warning state, it will automatically show any warning message block.`),Fu(),Lh(128,um,1,0,`ng-template`,5),Fu(),rs(129,`doc-code-sample`,3)(130,`h3`,4),RC(131,`Field Error`),Fu(),rs(132,`p`),RC(133,`Individual fields may display an error state`),Fu(),Lh(134,vm,1,0,`ng-template`,5),Fu(),rs(135,`doc-code-sample`,3)(136,`h3`,4),RC(137,`Disabled Field`),Fu(),rs(138,`p`),RC(139,`Individual fields may be disabled`),Fu(),Lh(140,xm,1,0,`ng-template`,5),Fu(),rs(141,`doc-code-sample`,3)(142,`h3`,4),RC(143,`Read-Only Field`),Fu(),rs(144,`p`),RC(145,`Individual fields may be read only`),Fu(),Lh(146,Sm,1,0,`ng-template`,5),Fu(),Hh(147,`br`),rs(148,`h2`,2),RC(149,`Form Variations`),Fu(),rs(150,`doc-code-sample`,3)(151,`h3`,4),RC(152,`Size`),Fu(),rs(153,`p`),RC(154,`A form can vary in size`),Fu(),Lh(155,hm,1,0,`ng-template`,5),Fu(),rs(156,`doc-code-sample`,3),Lh(157,fm,1,0,`ng-template`,5),Fu(),rs(158,`doc-code-sample`,3),Lh(159,Em,1,0,`ng-template`,5),Fu(),rs(160,`doc-code-sample`,3),Lh(161,gm,1,0,`ng-template`,5),Fu(),rs(162,`doc-code-sample`,3),Lh(163,bm,1,0,`ng-template`,5),Fu(),rs(164,`doc-code-sample`,3),Lh(165,ym,1,0,`ng-template`,5),Fu(),rs(166,`doc-code-sample`,3),Lh(167,Cm,1,0,`ng-template`,5),Fu(),rs(168,`doc-code-sample`,3)(169,`h3`,4),RC(170,`Equal Width Form`),Fu(),rs(171,`p`),RC(172,`Forms can automatically divide fields to be equal width`),Fu(),Lh(173,Fm,1,0,`ng-template`,5),Fu(),rs(174,`doc-code-sample`,3)(175,`h3`,4),RC(176,`Inverted`),Fu(),rs(177,`p`),RC(178,`A form on a dark background may have to invert its colour scheme`),Fu(),Lh(179,Dm,1,0,`ng-template`,5),Fu(),Hh(180,`br`),rs(181,`h2`,2),RC(182,`Field Variations`),Fu(),rs(183,`doc-code-sample`,3)(184,`h3`,4),RC(185,`Inline Field`),Fu(),rs(186,`p`),RC(187,`A field can have its label next to instead of above it.`),Fu(),Lh(188,Mm,1,0,`ng-template`,5),Fu(),rs(189,`doc-code-sample`,3)(190,`h3`,4),RC(191,`Width`),Fu(),rs(192,`p`),RC(193,`A field can specify its width in grid columns`),Fu(),Lh(194,_m,1,0,`ng-template`,5),Fu(),rs(195,`doc-code-sample`,3)(196,`h3`,4),RC(197,`Required`),Fu(),rs(198,`p`),RC(199,`A field can show that input is mandatory`),Fu(),Lh(200,wm,1,0,`ng-template`,5),Fu(),Hh(201,`br`),rs(202,`h2`,2),RC(203,`Group Variations`),Fu(),rs(204,`doc-code-sample`,3)(205,`h3`,4),RC(206,`Evenly Divided`),Fu(),rs(207,`p`),RC(208,`Fields can have their widths divided evenly.`),Fu(),Lh(209,Tm,1,0,`ng-template`,5),Fu(),rs(210,`doc-code-sample`,3)(211,`h3`,4),RC(212,`Grouped Fields`),Fu(),rs(213,`p`),RC(214,`Fields can show related choices.`),Fu(),Lh(215,Im,1,0,`ng-template`,5),Fu(),rs(216,`doc-code-sample`,3)(217,`h3`,4),RC(218,`Equal Width Fields`),Fu(),rs(219,`p`),RC(220,`Fields can automatically divide fields to be equal width.`),Fu(),Lh(221,Am,1,0,`ng-template`,5),Fu(),rs(222,`doc-code-sample`,3)(223,`h3`,4),RC(224,`Inline Fields`),Fu(),rs(225,`p`),RC(226,`Multiple fields may be inline in a row.`),Fu(),Lh(227,km,1,0,`ng-template`,5),Fu(),rs(228,`doc-code-sample`,3),Lh(229,Bm,1,0,`ng-template`,5),Fu()()),n&2){let a=tC();HD(3),Bh(`templateCode`,a.snippetBasic),HD(6),Bh(`templateCode`,a.snippetBasicAlt),HD(5),Bh(`templateCode`,a.snippetUserInput),HD(6),Bh(`templateCode`,a.snippetFields),HD(8),Bh(`templateCode`,a.snippetFieldsWidth),HD(2),Bh(`templateCode`,a.snippetFieldsInline),HD(2),Bh(`templateCode`,a.snippetTextArea),HD(8),Bh(`templateCode`,a.snippetCheckbox),HD(10),Bh(`templateCode`,a.snippetRadio),HD(8),Bh(`templateCode`,a.snippetDropdown),HD(8),Bh(`templateCode`,a.snippetDropdownAlt),HD(2),Bh(`templateCode`,a.snippetMultipleSelect),HD(6),Bh(`templateCode`,a.snippetHtmlSelect),HD(6),Bh(`templateCode`,a.snippetMessage),HD(25),Bh(`templateCode`,a.snippetLoading),HD(6),Bh(`templateCode`,a.snippetSuccess),HD(6),Bh(`templateCode`,a.snippetError),HD(6),Bh(`templateCode`,a.snippetWarning),HD(6),Bh(`templateCode`,a.snippetFieldError),HD(6),Bh(`templateCode`,a.snippetDisabled),HD(6),Bh(`templateCode`,a.snippetReadOnly),HD(9),Bh(`templateCode`,a.snippetSizeMini),HD(6),Bh(`templateCode`,a.snippetSizeTiny),HD(2),Bh(`templateCode`,a.snippetSizeSmall),HD(2),Bh(`templateCode`,a.snippetSizeLarge),HD(2),Bh(`templateCode`,a.snippetSizeBig),HD(2),Bh(`templateCode`,a.snippetSizeHuge),HD(2),Bh(`templateCode`,a.snippetSizeMassive),HD(2),Bh(`templateCode`,a.snippetEqualWidth),HD(6),Bh(`templateCode`,a.snippetInverted),HD(9),Bh(`templateCode`,a.snippetInline),HD(6),Bh(`templateCode`,a.snippetWidth),HD(6),Bh(`templateCode`,a.snippetRequired),HD(9),Bh(`templateCode`,a.snippetEvenlyDivided),HD(6),Bh(`templateCode`,a.snippetGrouped),HD(6),Bh(`templateCode`,a.snippetEqualWidthGroup),HD(6),Bh(`templateCode`,a.snippetInlineGroup),HD(6),Bh(`templateCode`,a.snippetInlineGroupAlt)}}function Nm(n,s){n&1&&(rs(0,`div`)(1,`h2`,2),RC(2,`sui-form`),Fu(),rs(3,`h4`,4),RC(4,`Properties`),Fu(),rs(5,`table`,11)(6,`thead`)(7,`tr`)(8,`th`),RC(9,`Property`),Fu(),rs(10,`th`),RC(11,`Description`),Fu(),rs(12,`th`),RC(13,`Type`),Fu(),rs(14,`th`),RC(15,`Default`),Fu()()(),rs(16,`tbody`)(17,`tr`)(18,`td`),RC(19,`suiState`),Fu(),rs(20,`td`),RC(21,`Set the form state. Allowed values could be `),rs(22,`span`,12),RC(23,`success`),Fu(),RC(24,` | `),rs(25,`span`,12),RC(26,`warning`),Fu(),RC(27,` | `),rs(28,`span`,12),RC(29,`error`),Fu(),RC(30,` | `),rs(31,`span`,12),RC(32,`null`),Fu()(),rs(33,`td`)(34,`div`,13),RC(35,` string `),Fu()(),rs(36,`td`)(37,`div`,14),RC(38,` null `),Fu()()(),rs(39,`tr`)(40,`td`),RC(41,`suiSize`),Fu(),rs(42,`td`),RC(43,`Set the form size. Allowed values could be `),rs(44,`span`,12),RC(45,`mini`),Fu(),RC(46,` | `),rs(47,`span`,12),RC(48,`tiny`),Fu(),RC(49,` | `),rs(50,`span`,12),RC(51,`small`),Fu(),RC(52,` | `),rs(53,`span`,12),RC(54,`medium`),Fu(),RC(55,` | `),rs(56,`span`,12),RC(57,`big`),Fu(),RC(58,` | `),rs(59,`span`,12),RC(60,`huge`),Fu(),RC(61,` | `),rs(62,`span`,12),RC(63,`massive`),Fu(),RC(64,` | `),rs(65,`span`,12),RC(66,`null`),Fu()(),rs(67,`td`)(68,`div`,13),RC(69,` string `),Fu()(),rs(70,`td`)(71,`div`,14),RC(72,` null `),Fu()()(),rs(73,`tr`)(74,`td`),RC(75,`suiLoading`),Fu(),rs(76,`td`),RC(77,`Whether or not the form is a loading state. `),Fu(),rs(78,`td`)(79,`div`,13),RC(80,` boolean `),Fu()(),rs(81,`td`)(82,`div`,14),RC(83,` false `),Fu()()(),rs(84,`tr`)(85,`td`),RC(86,`suiEqualWidth`),Fu(),rs(87,`td`),RC(88,`Whether or not the form fields are of equal width. `),Fu(),rs(89,`td`)(90,`div`,13),RC(91,` boolean `),Fu()(),rs(92,`td`)(93,`div`,14),RC(94,` false `),Fu()()(),rs(95,`tr`)(96,`td`),RC(97,`suiInverted`),Fu(),rs(98,`td`),RC(99,`Whether or not the form has inverted colours. `),Fu(),rs(100,`td`)(101,`div`,13),RC(102,` boolean `),Fu()(),rs(103,`td`)(104,`div`,14),RC(105,` false `),Fu()()()()(),Hh(106,`br`),rs(107,`h2`,2),RC(108,`suiFormFields`),Fu(),rs(109,`h4`,4),RC(110,`Properties`),Fu(),rs(111,`table`,11)(112,`thead`)(113,`tr`)(114,`th`),RC(115,`Property`),Fu(),rs(116,`th`),RC(117,`Description`),Fu(),rs(118,`th`),RC(119,`Type`),Fu(),rs(120,`th`),RC(121,`Default`),Fu()()(),rs(122,`tbody`)(123,`tr`)(124,`td`),RC(125,`suiWidth`),Fu(),rs(126,`td`),RC(127,`Set the fields width. Allowed values could be `),rs(128,`span`,12),RC(129,`one`),Fu(),RC(130,` | `),rs(131,`span`,12),RC(132,`two`),Fu(),RC(133,` | `),rs(134,`span`,12),RC(135,`three`),Fu(),RC(136,` | `),rs(137,`span`,12),RC(138,`four`),Fu(),RC(139,` | `),rs(140,`span`,12),RC(141,`five`),Fu(),RC(142,` | `),rs(143,`span`,12),RC(144,`six`),Fu(),RC(145,` | `),rs(146,`span`,12),RC(147,`seven`),Fu(),RC(148,` | `),rs(149,`span`,12),RC(150,`eight`),Fu(),RC(151,` | `),rs(152,`span`,12),RC(153,`nine`),Fu(),RC(154,` | `),rs(155,`span`,12),RC(156,`ten`),Fu(),RC(157,` | `),rs(158,`span`,12),RC(159,`eleven`),Fu(),RC(160,` | `),rs(161,`span`,12),RC(162,`twelve`),Fu(),RC(163,` | `),rs(164,`span`,12),RC(165,`thirteen`),Fu(),RC(166,` | `),rs(167,`span`,12),RC(168,`fourteen`),Fu(),RC(169,`| `),rs(170,`span`,12),RC(171,`fifteen`),Fu(),RC(172,` | `),rs(173,`span`,12),RC(174,`sixteen`),Fu(),RC(175,` | `),rs(176,`span`,12),RC(177,`null`),Fu()(),rs(178,`td`)(179,`div`,13),RC(180,` string`),Fu()(),rs(181,`td`)(182,`div`,14),RC(183,` null`),Fu()()(),rs(184,`tr`)(185,`td`),RC(186,`suiInline`),Fu(),rs(187,`td`),RC(188,` Determine whether or not the field group is inline `),Fu(),rs(189,`td`)(190,`div`,13),RC(191,` boolean `),Fu()(),rs(192,`td`)(193,`div`,14),RC(194,` false `),Fu()()(),rs(195,`tr`)(196,`td`),RC(197,`suiGrouped`),Fu(),rs(198,`td`),RC(199,` Determine whether or not the fields are grouped `),Fu(),rs(200,`td`)(201,`div`,13),RC(202,` boolean `),Fu()(),rs(203,`td`)(204,`div`,14),RC(205,` false `),Fu()()(),rs(206,`tr`)(207,`td`),RC(208,`suiEqualWidth`),Fu(),rs(209,`td`),RC(210,` Determine whether or not the field contents are equal width `),Fu(),rs(211,`td`)(212,`div`,13),RC(213,` boolean `),Fu()(),rs(214,`td`)(215,`div`,14),RC(216,` false `),Fu()()()()(),Hh(217,`br`),rs(218,`h2`,2),RC(219,`suiFormField`),Fu(),rs(220,`h4`,4),RC(221,`Properties`),Fu(),rs(222,`table`,11)(223,`thead`)(224,`tr`)(225,`th`),RC(226,`Property`),Fu(),rs(227,`th`),RC(228,`Description`),Fu(),rs(229,`th`),RC(230,`Type`),Fu(),rs(231,`th`),RC(232,`Default`),Fu()()(),rs(233,`tbody`)(234,`tr`)(235,`td`),RC(236,`suiWidth`),Fu(),rs(237,`td`),RC(238,`Set the fields width. Allowed values could be `),rs(239,`span`,12),RC(240,`one`),Fu(),RC(241,` | `),rs(242,`span`,12),RC(243,`two`),Fu(),RC(244,` | `),rs(245,`span`,12),RC(246,`three`),Fu(),RC(247,` | `),rs(248,`span`,12),RC(249,`four`),Fu(),RC(250,` | `),rs(251,`span`,12),RC(252,`five`),Fu(),RC(253,` | `),rs(254,`span`,12),RC(255,`six`),Fu(),RC(256,` | `),rs(257,`span`,12),RC(258,`seven`),Fu(),RC(259,` | `),rs(260,`span`,12),RC(261,`eight`),Fu(),RC(262,` | `),rs(263,`span`,12),RC(264,`nine`),Fu(),RC(265,` | `),rs(266,`span`,12),RC(267,`ten`),Fu(),RC(268,` | `),rs(269,`span`,12),RC(270,`eleven`),Fu(),RC(271,` | `),rs(272,`span`,12),RC(273,`twelve`),Fu(),RC(274,` | `),rs(275,`span`,12),RC(276,`thirteen`),Fu(),RC(277,` | `),rs(278,`span`,12),RC(279,`fourteen`),Fu(),RC(280,`| `),rs(281,`span`,12),RC(282,`fifteen`),Fu(),RC(283,` | `),rs(284,`span`,12),RC(285,`sixteen`),Fu(),RC(286,` | `),rs(287,`span`,12),RC(288,`null`),Fu()(),rs(289,`td`)(290,`div`,13),RC(291,` string`),Fu()(),rs(292,`td`)(293,`div`,14),RC(294,` null`),Fu()()(),rs(295,`tr`)(296,`td`),RC(297,`suiError`),Fu(),rs(298,`td`),RC(299,` Determine whether or not the field is in an error state `),Fu(),rs(300,`td`)(301,`div`,13),RC(302,` boolean `),Fu()(),rs(303,`td`)(304,`div`,14),RC(305,` false `),Fu()()(),rs(306,`tr`)(307,`td`),RC(308,`suiInline`),Fu(),rs(309,`td`),RC(310,` Determine whether or not the field is inline `),Fu(),rs(311,`td`)(312,`div`,13),RC(313,` boolean `),Fu()(),rs(314,`td`)(315,`div`,14),RC(316,` false `),Fu()()(),rs(317,`tr`)(318,`td`),RC(319,`disabled`),Fu(),rs(320,`td`),RC(321,` Determine whether or not the field is disabled `),Fu(),rs(322,`td`)(323,`div`,13),RC(324,` boolean `),Fu()(),rs(325,`td`)(326,`div`,14),RC(327,` false `),Fu()()(),rs(328,`tr`)(329,`td`),RC(330,`suiRequired`),Fu(),rs(331,`td`),RC(332,` Determine whether or not the field is required `),Fu(),rs(333,`td`)(334,`div`,13),RC(335,` boolean `),Fu()(),rs(336,`td`)(337,`div`,14),RC(338,` false `),Fu()()()()()())}var Fi=(()=>{class n{constructor(a){this.snippetBasic=tt,this.snippetBasicAlt=it,this.snippetUserInput=nt,this.snippetFields=at,this.snippetFieldsWidth=lt,this.snippetFieldsInline=dt,this.snippetTextArea=rt,this.snippetCheckbox=mt,this.snippetRadio=ot,this.snippetDropdown=st,this.snippetDropdownAlt=ct,this.snippetMultipleSelect=pt,this.snippetHtmlSelect=ut,this.snippetMessage=vt,this.snippetLoading=xt,this.snippetSuccess=St,this.snippetError=ht,this.snippetWarning=ft,this.snippetFieldError=Et,this.snippetDisabled=gt,this.snippetReadOnly=bt,this.snippetSizeMini=yt,this.snippetSizeTiny=Ct,this.snippetSizeSmall=Ft,this.snippetSizeLarge=Dt,this.snippetSizeBig=Mt,this.snippetSizeHuge=_t,this.snippetSizeMassive=wt,this.snippetEqualWidth=Tt,this.snippetInverted=It,this.snippetInline=At,this.snippetWidth=kt,this.snippetRequired=Bt,this.snippetEvenlyDivided=Gt,this.snippetGrouped=Nt,this.snippetEqualWidthGroup=Wt,this.snippetInlineGroup=Rt,this.snippetInlineGroupAlt=Pt,this.states=[{text:`Alabama`,value:`al`}],this.countries=[{text:`Albania`,value:`al`,flag:`al`},{text:`Nigeria`,value:`ng`,flag:`ng`}],this.months=[{text:`January`,value:`jan`}],this.cards=[{text:`Visa`,value:`visa`}],this.contacts=[{text:`Justen Kitsune`,image:{avatar:!0,src:`https://semantic-ui.com/images/avatar/small/stevie.jpg`}}],this.gender=[{text:`Male`},{text:`Female`}],a.setTitle(`Form | Ngx Semantic`)}static{this.ɵfac=function(l){return new(l||n)(Ce(tV))}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form`]],standalone:!1,decls:3,vars:2,consts:[[`header`,`Form`,`subHeader`,`A form displays a set of related user input fields in a structured way`],[4,`docPageContent`],[`sui-header`,``,`suiDividing`,``],[3,`templateCode`],[`sui-header`,``],[`docDemo`,``],[`sui-message`,``,`suiState`,`success`],[`sui-message`,``,`suiState`,`info`],[`routerLink`,`/modules/checkbox`],[`routerLink`,`/modules/dropdown`],[`routerLink`,`/collections/message`],[`sui-table`,``,`suiCelled`,``,`suiDefinition`,``],[`sui-label`,``],[`sui-label`,``,`suiColour`,`teal`],[`sui-label`,``,`suiColour`,`grey`]],template:function(l,d){l&1&&(rs(0,`doc-page`,0),Lh(1,Gm,230,38,`div`,1)(2,Nm,339,0,`div`,1),Fu()),l&2&&(HD(),Bh(`docPageContent`,`definition`),HD(),Bh(`docPageContent`,`api`))},dependencies:[wr,vr,Ri$1,Oi$2,Ys$1,li$1,Yt$1,U$1,fi$2,Jt,Lt,Ht,Vt,qt,Ot,Ut,jt,Yt,Xt,$t,Kt,Qt,Zt,ei,ti,ii,ni,ai,li,di,ri,mi,oi,si,ci,pi,ui,vi,xi,Si,hi,fi,Ei,gi,bi,yi,Ci],encapsulation:2,changeDetection:1})}}return n})();var Di=`<div sui-grid>
  <div suiGridColumn
       suiWidth="four">
    <doc-wireframe type="image"></doc-wireframe>
  </div>
  <div suiGridColumn
       suiWidth="four">
    <doc-wireframe type="image"></doc-wireframe>
  </div>
  <div suiGridColumn
       suiWidth="four">
    <doc-wireframe type="image"></doc-wireframe>
  </div>
  <div suiGridColumn
       suiWidth="four">
    <doc-wireframe type="image"></doc-wireframe>
  </div>
  <div suiGridColumn
       suiWidth="four">
    <doc-wireframe type="image"></doc-wireframe>
  </div>
  <div suiGridColumn
       suiWidth="four">
    <doc-wireframe type="image"></doc-wireframe>
  </div>
  <div suiGridColumn
       suiWidth="four">
    <doc-wireframe type="image"></doc-wireframe>
  </div>
  <div suiGridColumn
       suiWidth="four">
    <doc-wireframe type="image"></doc-wireframe>
  </div>
</div>
`;var Mi=`<div sui-grid
     suiWidth="three"
     suiDivided="divided">
  <div suiGridRow>
    <div suiGridColumn>
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
    <div suiGridColumn>
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
    <div suiGridColumn>
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
  </div>
  <div suiGridRow>
    <div suiGridColumn>
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
    <div suiGridColumn>
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
    <div suiGridColumn>
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
  </div>
</div>
`;var _i=`<div sui-grid
     suiDivided="vertically divided">
  <div suiGridRow
       suiWidth="two">
    <div suiGridColumn>
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
    <div suiGridColumn>
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
  </div>
  <div suiGridRow
       suiWidth="three">
    <div suiGridColumn>
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
    <div suiGridColumn>
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
    <div suiGridColumn>
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
  </div>
</div>
`;var wi=`<div sui-grid
     suiCelled="celled">
  <div suiGridRow>
    <div suiGridColumn
         suiWidth="three">
      <doc-wireframe type="image"></doc-wireframe>
    </div>
    <div suiGridColumn
         suiWidth="thirteen">
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
  </div>
  <div suiGridRow>
    <div suiGridColumn
         suiWidth="three">
      <doc-wireframe type="image"></doc-wireframe>
    </div>
    <div suiGridColumn
         suiWidth="ten">
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
    <div suiGridColumn
         suiWidth="three">
      <doc-wireframe type="image"></doc-wireframe>
    </div>
  </div>
</div>
`;var Ti=`<div sui-grid
     suiCelled="internally celled">
  <div suiGridRow>
    <div suiGridColumn
         suiWidth="three">
      <doc-wireframe type="image"></doc-wireframe>
    </div>
    <div suiGridColumn
         suiWidth="ten">
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
    <div suiGridColumn
         suiWidth="three">
      <doc-wireframe type="image"></doc-wireframe>
    </div>
  </div>
  <div suiGridRow>
    <div suiGridColumn
         suiWidth="three">
      <doc-wireframe type="image"></doc-wireframe>
    </div>
    <div suiGridColumn
         suiWidth="ten">
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
    <div suiGridColumn
         suiWidth="three">
      <doc-wireframe type="image"></doc-wireframe>
    </div>
  </div>
</div>
`;var Ii=`<div sui-grid
     suiWidth="four">
  <div suiGridRow>
    <div suiGridColumn>
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
    <div suiGridColumn>
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
    <div suiGridColumn>
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
  </div>
  <div suiGridRow>
    <div suiGridColumn>
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
    <div suiGridColumn>
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
  </div>
</div>
`;var Ai=`<div sui-grid>
  <div suiGridColumn
       suiWidth="four">
    <doc-wireframe type="paragraph"></doc-wireframe>
  </div>
  <div suiGridColumn
       suiWidth="four">
    <doc-wireframe type="paragraph"></doc-wireframe>
  </div>
  <div suiGridColumn
       suiWidth="four">
    <doc-wireframe type="paragraph"></doc-wireframe>
  </div>
  <div suiGridColumn
       suiWidth="four">
    <doc-wireframe type="paragraph"></doc-wireframe>
  </div>
</div>
`;var ki=`<div sui-grid
     suiWidth="three">
  <div suiGridColumn
       suiFloated="left floated">
    <doc-wireframe type="paragraph"></doc-wireframe>
  </div>
  <div suiGridColumn
       suiFloated="right floated">
    <doc-wireframe type="paragraph"></doc-wireframe>
  </div>
</div>
`;var Bi=`<div sui-grid>
  <div suiGridColumn
       suiWidth="four">
    <doc-wireframe type="image"></doc-wireframe>
  </div>
  <div suiGridColumn
       suiWidth="nine">
    <doc-wireframe type="paragraph"></doc-wireframe>
  </div>
  <div suiGridColumn
       suiWidth="three">
    <doc-wireframe type="image"></doc-wireframe>
  </div>
</div>
`;var Gi=`<div sui-grid>
  <div suiGridRow
       suiWidth="four">
    <div suiGridColumn>
      <doc-wireframe type="image"></doc-wireframe>
    </div>
    <div suiGridColumn>
      <doc-wireframe type="image"></doc-wireframe>
    </div>
    <div suiGridColumn>
      <doc-wireframe type="image"></doc-wireframe>
    </div>
    <div suiGridColumn>
      <doc-wireframe type="image"></doc-wireframe>
    </div>
  </div>
  <div suiGridRow
       suiWidth="three">
    <div suiGridColumn>
      <doc-wireframe type="image"></doc-wireframe>
    </div>
    <div suiGridColumn>
      <doc-wireframe type="image"></doc-wireframe>
    </div>
    <div suiGridColumn>
      <doc-wireframe type="image"></doc-wireframe>
    </div>
  </div>
  <div suiGridRow
       suiWidth="five">
    <div suiGridColumn>
      <doc-wireframe type="image"></doc-wireframe>
    </div>
    <div suiGridColumn>
      <doc-wireframe type="image"></doc-wireframe>
    </div>
    <div suiGridColumn>
      <doc-wireframe type="image"></doc-wireframe>
    </div>
    <div suiGridColumn>
      <doc-wireframe type="image"></doc-wireframe>
    </div>
    <div suiGridColumn>
      <doc-wireframe type="image"></doc-wireframe>
    </div>
  </div>
</div>
`;var Ni=`<div sui-grid
     suiEqual>
  <div suiGridColumn>
    <div sui-segment>1</div>
  </div>
  <div suiGridColumn
       suiWidth="eight">
    <div sui-segment>2</div>
  </div>
  <div suiGridColumn>
    <div sui-segment>3</div>
  </div>
</div>
<div sui-grid>
  <div suiGridRow
       suiEqual>
    <div suiGridColumn>
      <div sui-segment>1</div>
    </div>
    <div suiGridColumn>
      <div sui-segment>2</div>
    </div>
    <div suiGridColumn>
      <div sui-segment>3</div>
    </div>
  </div>
  <div suiGridRow
       suiEqual>
    <div suiGridColumn>
      <div sui-segment>1</div>
    </div>
    <div suiGridColumn>
      <div sui-segment>2</div>
    </div>
    <div suiGridColumn>
      <div sui-segment>3</div>
    </div>
    <div suiGridColumn>
      <div sui-segment>4</div>
    </div>
  </div>
</div>
`;var Wi=`<div sui-grid
     suiWidth="three"
     suiDivided="divided">
  <div suiGridRow
       suiStretched>
    <div suiGridColumn>
      <div sui-segment>1</div>
    </div>
    <div suiGridColumn>
      <div sui-segment>1</div>
      <div sui-segment>2</div>
    </div>
    <div suiGridColumn>
      <div sui-segment>1</div>
      <div sui-segment>2</div>
      <div sui-segment>3</div>
    </div>
  </div>
</div>
`;var Ri=`<p>The following grid has vertical and horizontal gutters.</p>
<div sui-grid
     suiWidth="two"
     suiPadded="padded">
  <div suiGridColumn>
    <doc-wireframe type="paragraph"></doc-wireframe>
  </div>
  <div suiGridColumn>
    <doc-wireframe type="paragraph"></doc-wireframe>
  </div>
</div>
<p>The following grid has vertical gutters.</p>
<div sui-grid
     suiWidth="two"
     suiPadded="vertically padded">
  <div suiGridColumn>
    <doc-wireframe type="paragraph"></doc-wireframe>
  </div>
  <div suiGridColumn>
    <doc-wireframe type="paragraph"></doc-wireframe>
  </div>
</div>
<p>The following grid has horizontal gutters.</p>
<div sui-grid
     suiWidth="two"
     suiPadded="horizontally padded">
  <div suiGridColumn>
    <doc-wireframe type="paragraph"></doc-wireframe>
  </div>
  <div suiGridColumn>
    <doc-wireframe type="paragraph"></doc-wireframe>
  </div>
</div>
`;var Pi=`<div sui-grid
     suiWidth="four"
     suiRelaxation="relaxed">
  <div suiGridColumn>
    <doc-wireframe type="image"></doc-wireframe>
  </div>
  <div suiGridColumn>
    <doc-wireframe type="image"></doc-wireframe>
  </div>
  <div suiGridColumn>
    <doc-wireframe type="image"></doc-wireframe>
  </div>
  <div suiGridColumn>
    <doc-wireframe type="image"></doc-wireframe>
  </div>
</div>
<div sui-grid
     suiWidth="four"
     suiRelaxation="very relaxed">
  <div suiGridColumn>
    <doc-wireframe type="image"></doc-wireframe>
  </div>
  <div suiGridColumn>
    <doc-wireframe type="image"></doc-wireframe>
  </div>
  <div suiGridColumn>
    <doc-wireframe type="image"></doc-wireframe>
  </div>
  <div suiGridColumn>
    <doc-wireframe type="image"></doc-wireframe>
  </div>
</div>
`;var zi=`<div sui-grid
     suiWidth="five"
     suiPadded="padded">
  <div suiGridColumn
       suiColour="red">
    Red
  </div>
  <div suiGridColumn
       suiColour="orange">
    Orange
  </div>
  <div suiGridColumn
       suiColour="yellow">
    Yellow
  </div>
  <div suiGridColumn
       suiColour="olive">
    Olive
  </div>
  <div suiGridColumn
       suiColour="green">
    Green
  </div>
  <div suiGridColumn
       suiColour="teal">
    Teal
  </div>
  <div suiGridColumn
       suiColour="blue">
    Blue
  </div>
  <div suiGridColumn
       suiColour="violet">
    Violet
  </div>
  <div suiGridColumn
       suiColour="purple">
    Purple
  </div>
  <div suiGridColumn
       suiColour="pink">
    Pink
  </div>
  <div suiGridColumn
       suiColour="brown">
    Brown
  </div>
  <div suiGridColumn
       suiColour="grey">
    Grey
  </div>
  <div suiGridColumn
       suiColour="black">
    Black
  </div>
</div>
<div sui-grid
     suiPadded="padded">
  <div suiGridRow
       suiColour="red">
    <div suiGridColumn>
      Red
    </div>
  </div>
  <div suiGridRow
       suiColour="orange">
    <div suiGridColumn>
      Orange
    </div>
  </div>
  <div suiGridRow
       suiColour="yellow">
    <div suiGridColumn>
      Yellow
    </div>
  </div>
  <div suiGridRow
       suiColour="olive">
    <div suiGridColumn>
      Olive
    </div>
  </div>
</div>
`;var Ji=`<div sui-grid
     suiCentered
     suiWidth="two">
  <div suiGridColumn>
    <doc-wireframe type="image"></doc-wireframe>
  </div>
  <div suiGridRow
       suiCentered
       suiWidth="four">
    <div suiGridColumn>
      <doc-wireframe type="image"></doc-wireframe>
    </div>
    <div suiGridColumn>
      <doc-wireframe type="image"></doc-wireframe>
    </div>
    <div suiGridColumn>
      <doc-wireframe type="image"></doc-wireframe>
    </div>
  </div>
</div>
`;var Li=`<div sui-grid
     suiAlignment="center aligned"
     suiWidth="three">
  <div suiGridRow>
    <div suiGridColumn>
      <div sui-segment>Cats</div>
    </div>
    <div suiGridColumn>
      <div sui-segment>Dogs</div>
    </div>
    <div suiGridColumn>
      <div sui-segment>Monkeys</div>
    </div>
  </div>
</div>
<div sui-grid>
  <div suiGridRow
       suiWidth="three">
    <div suiGridColumn
         suiAlignment="left aligned">
      <div sui-segment>Left aligned column</div>
    </div>
    <div suiGridColumn
         suiAlignment="center aligned">
      <div sui-segment>Center aligned column</div>
    </div>
    <div suiGridColumn
         suiAlignment="right aligned">
      <div sui-segment>Right aligned column</div>
    </div>
  </div>
  <div suiGridRow>
    <div suiGridColumn
         suiAlignment="justified">
      <div sui-segment>Justified content fits exactly inside the grid column, taking up the entire width from one side to the other. Justified content fits exactly inside the grid column, taking up the entire width from one side to the other.</div>
    </div>
  </div>
</div>
`;var Hi=`<div sui-grid
     suiVerticalAlignment="middle aligned"
     suiWidth="four">
  <div suiGridColumn>
    <doc-wireframe type="image"></doc-wireframe>
  </div>
  <div suiGridColumn>
    <doc-wireframe type="image"></doc-wireframe>
    <doc-wireframe type="image"></doc-wireframe>
  </div>
  <div suiGridColumn>
    <doc-wireframe type="image"></doc-wireframe>
  </div>
  <div suiGridColumn>
    <doc-wireframe type="image"></doc-wireframe>
  </div>
</div>
<div sui-grid
     suiWidth="four">
  <div suiGridRow
       suiVerticalAlignment="bottom aligned">
    <div suiGridColumn>
      <doc-wireframe type="image"></doc-wireframe>
    </div>
    <div suiGridColumn>
      <doc-wireframe type="image"></doc-wireframe>
      <doc-wireframe type="image"></doc-wireframe>
    </div>
    <div suiGridColumn>
      <doc-wireframe type="image"></doc-wireframe>
    </div>
    <div suiGridColumn>
      <doc-wireframe type="image"></doc-wireframe>
    </div>
  </div>
  <div suiGridRow>
    <div suiGridColumn
         suiVerticalAlignment="top aligned">
      <doc-wireframe type="image"></doc-wireframe>
    </div>
    <div suiGridColumn>
      <doc-wireframe type="image"></doc-wireframe>
      <doc-wireframe type="image"></doc-wireframe>
    </div>
    <div suiGridColumn
         suiVerticalAlignment="middle aligned">
      <doc-wireframe type="image"></doc-wireframe>
    </div>
    <div suiGridColumn
         suiVerticalAlignment="bottom aligned">
      <doc-wireframe type="image"></doc-wireframe>
    </div>
  </div>
</div>
`;var Vi=`<div sui-grid
     suiDoubling
     suiWidth="five">
  <div suiGridColumn>
    <doc-wireframe type="image"></doc-wireframe>
  </div>
  <div suiGridColumn>
    <doc-wireframe type="image"></doc-wireframe>
  </div>
  <div suiGridColumn>
    <doc-wireframe type="image"></doc-wireframe>
  </div>
  <div suiGridColumn>
    <doc-wireframe type="image"></doc-wireframe>
  </div>
  <div suiGridColumn>
    <doc-wireframe type="image"></doc-wireframe>
  </div>
</div>
`;var qi=`<div sui-grid
     suiStackable
     suiWidth="two">
  <div suiGridColumn>
    <div sui-segment><doc-wireframe type="paragraph"></doc-wireframe></div>
  </div>
  <div suiGridColumn>
    <div sui-segment><doc-wireframe type="paragraph"></doc-wireframe></div>
  </div>
</div>
`;var Oi=`<div sui-grid
     suiWidth="four"
     suiDivided="divided"
     suiReversed="computer reversed">
  <div suiGridRow>
    <div suiGridColumn>
      Computer First
    </div>
    <div suiGridColumn>
      Computer Second
    </div>
    <div suiGridColumn>
      Computer Third
    </div>
    <div suiGridColumn>
      Computer Fourth
    </div>
  </div>
</div>
<div sui-grid
     suiWidth="three"
     suiDivided="divided">
  <div suiGridRow
       [suiReversed]="['tablet reversed', 'mobile reversed']">
    <div suiGridColumn>
      Tablet &amp; Mobile First
    </div>
    <div suiGridColumn>
      Tablet &amp; Mobile Second
    </div>
    <div suiGridColumn>
      Tablet &amp; Mobile Third
    </div>
  </div>
</div>
<div sui-grid
     suiWidth="one"
     suiDivided="vertically divided"
     suiReversed="computer vertically reversed">
  <div suiGridRow>
    <div suiGridColumn>
      Computer Row 1
    </div>
  </div>
  <div suiGridRow>
    <div suiGridColumn>
      Computer Row 2
    </div>
  </div>
  <div suiGridRow>
    <div suiGridColumn>
      Computer Row 3
    </div>
  </div>
</div>
`;var Ui=`<div sui-grid>
  <div suiGridRow
       suiWidth="two">
    <div suiGridColumn
         suiDeviceVisibility="large screen only">
      <div sui-segment>Large Screen</div>
    </div>
    <div suiGridColumn
         suiDeviceVisibility="widescreen only">
      <div sui-segment>Widescreen</div>
    </div>
  </div>
  <div suiGridRow
       suiWidth="two"
       suiDeviceVisibility="mobile only">
    <div suiGridColumn>
      <div sui-segment>Mobile</div>
    </div>
    <div suiGridColumn>
      <div sui-segment>Mobile</div>
    </div>
  </div>
  <div suiGridRow
       suiWidth="two"
       suiDeviceVisibility="tablet only">
    <div suiGridColumn>
      <div sui-segment>Tablet</div>
    </div>
    <div suiGridColumn>
      <div sui-segment>Tablet</div>
    </div>
  </div>
  <div suiGridRow
       suiWidth="three"
       suiDeviceVisibility="computer only">
    <div suiGridColumn>
      <div sui-segment>Computer</div>
    </div>
    <div suiGridColumn>
      <div sui-segment>Computer</div>
    </div>
    <div suiGridColumn>
      <div sui-segment>Computer</div>
    </div>
  </div>
  <div suiGridRow
       suiWidth="two">
    <div suiGridColumn>
      <div sui-segment>All Sizes</div>
    </div>
    <div suiGridColumn>
      <div sui-segment>All Sizes</div>
    </div>
  </div>
</div>
`;var ji=`<div sui-grid>
  <div suiGridColumn
       suiMobileWidth="sixteen"
       suiTabletWidth="eight"
       suiComputerWidth="four">
    <doc-wireframe type="paragraph"></doc-wireframe>
  </div>
  <div suiGridColumn
       suiMobileWidth="sixteen"
       suiTabletWidth="eight"
       suiComputerWidth="four">
    <doc-wireframe type="paragraph"></doc-wireframe>
  </div>
  <div suiGridColumn
       suiMobileWidth="sixteen"
       suiTabletWidth="eight"
       suiComputerWidth="four">
    <doc-wireframe type="paragraph"></doc-wireframe>
  </div>
  <div suiGridColumn
       suiMobileWidth="sixteen"
       suiTabletWidth="eight"
       suiComputerWidth="four">
    <doc-wireframe type="paragraph"></doc-wireframe>
  </div>
</div>
`;var ro=()=>[`tablet reversed`,`mobile reversed`];var Yi=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-grid-grid-example`]],standalone:!1,decls:17,vars:0,consts:[[`sui-grid`,``],[`suiGridColumn`,``,`suiWidth`,`four`],[`type`,`image`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1),Hh(2,`doc-wireframe`,2),Fu(),rs(3,`div`,1),Hh(4,`doc-wireframe`,2),Fu(),rs(5,`div`,1),Hh(6,`doc-wireframe`,2),Fu(),rs(7,`div`,1),Hh(8,`doc-wireframe`,2),Fu(),rs(9,`div`,1),Hh(10,`doc-wireframe`,2),Fu(),rs(11,`div`,1),Hh(12,`doc-wireframe`,2),Fu(),rs(13,`div`,1),Hh(14,`doc-wireframe`,2),Fu(),rs(15,`div`,1),Hh(16,`doc-wireframe`,2),Fu()())},dependencies:[Dr,mi$1,vi$1],encapsulation:2,changeDetection:1})}}return n})();var Xi=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-grid-divided-example`]],standalone:!1,decls:15,vars:0,consts:[[`sui-grid`,``,`suiWidth`,`three`,`suiDivided`,`divided`],[`suiGridRow`,``],[`suiGridColumn`,``],[`type`,`paragraph`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2),Hh(3,`doc-wireframe`,3),Fu(),rs(4,`div`,2),Hh(5,`doc-wireframe`,3),Fu(),rs(6,`div`,2),Hh(7,`doc-wireframe`,3),Fu()(),rs(8,`div`,1)(9,`div`,2),Hh(10,`doc-wireframe`,3),Fu(),rs(11,`div`,2),Hh(12,`doc-wireframe`,3),Fu(),rs(13,`div`,2),Hh(14,`doc-wireframe`,3),Fu()()())},dependencies:[Dr,mi$1,vi$1,zs$1],encapsulation:2,changeDetection:1})}}return n})();var $i=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-grid-vertically-divided-example`]],standalone:!1,decls:13,vars:0,consts:[[`sui-grid`,``,`suiDivided`,`vertically divided`],[`suiGridRow`,``,`suiWidth`,`two`],[`suiGridColumn`,``],[`type`,`paragraph`],[`suiGridRow`,``,`suiWidth`,`three`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2),Hh(3,`doc-wireframe`,3),Fu(),rs(4,`div`,2),Hh(5,`doc-wireframe`,3),Fu()(),rs(6,`div`,4)(7,`div`,2),Hh(8,`doc-wireframe`,3),Fu(),rs(9,`div`,2),Hh(10,`doc-wireframe`,3),Fu(),rs(11,`div`,2),Hh(12,`doc-wireframe`,3),Fu()()())},dependencies:[Dr,mi$1,vi$1,zs$1],encapsulation:2,changeDetection:1})}}return n})();var Ki=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-grid-celled-example`]],standalone:!1,decls:13,vars:0,consts:[[`sui-grid`,``,`suiCelled`,`celled`],[`suiGridRow`,``],[`suiGridColumn`,``,`suiWidth`,`three`],[`type`,`image`],[`suiGridColumn`,``,`suiWidth`,`thirteen`],[`type`,`paragraph`],[`suiGridColumn`,``,`suiWidth`,`ten`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2),Hh(3,`doc-wireframe`,3),Fu(),rs(4,`div`,4),Hh(5,`doc-wireframe`,5),Fu()(),rs(6,`div`,1)(7,`div`,2),Hh(8,`doc-wireframe`,3),Fu(),rs(9,`div`,6),Hh(10,`doc-wireframe`,5),Fu(),rs(11,`div`,2),Hh(12,`doc-wireframe`,3),Fu()()())},dependencies:[Dr,mi$1,vi$1,zs$1],encapsulation:2,changeDetection:1})}}return n})();var Qi=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-grid-internally-celled-example`]],standalone:!1,decls:15,vars:0,consts:[[`sui-grid`,``,`suiCelled`,`internally celled`],[`suiGridRow`,``],[`suiGridColumn`,``,`suiWidth`,`three`],[`type`,`image`],[`suiGridColumn`,``,`suiWidth`,`ten`],[`type`,`paragraph`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2),Hh(3,`doc-wireframe`,3),Fu(),rs(4,`div`,4),Hh(5,`doc-wireframe`,5),Fu(),rs(6,`div`,2),Hh(7,`doc-wireframe`,3),Fu()(),rs(8,`div`,1)(9,`div`,2),Hh(10,`doc-wireframe`,3),Fu(),rs(11,`div`,4),Hh(12,`doc-wireframe`,5),Fu(),rs(13,`div`,2),Hh(14,`doc-wireframe`,3),Fu()()())},dependencies:[Dr,mi$1,vi$1,zs$1],encapsulation:2,changeDetection:1})}}return n})();var Zi=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-grid-rows-example`]],standalone:!1,decls:13,vars:0,consts:[[`sui-grid`,``,`suiWidth`,`four`],[`suiGridRow`,``],[`suiGridColumn`,``],[`type`,`paragraph`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2),Hh(3,`doc-wireframe`,3),Fu(),rs(4,`div`,2),Hh(5,`doc-wireframe`,3),Fu(),rs(6,`div`,2),Hh(7,`doc-wireframe`,3),Fu()(),rs(8,`div`,1)(9,`div`,2),Hh(10,`doc-wireframe`,3),Fu(),rs(11,`div`,2),Hh(12,`doc-wireframe`,3),Fu()()())},dependencies:[Dr,mi$1,vi$1,zs$1],encapsulation:2,changeDetection:1})}}return n})();var en=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-grid-columns-example`]],standalone:!1,decls:9,vars:0,consts:[[`sui-grid`,``],[`suiGridColumn`,``,`suiWidth`,`four`],[`type`,`paragraph`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1),Hh(2,`doc-wireframe`,2),Fu(),rs(3,`div`,1),Hh(4,`doc-wireframe`,2),Fu(),rs(5,`div`,1),Hh(6,`doc-wireframe`,2),Fu(),rs(7,`div`,1),Hh(8,`doc-wireframe`,2),Fu()())},dependencies:[Dr,mi$1,vi$1],encapsulation:2,changeDetection:1})}}return n})();var tn=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-grid-floated-example`]],standalone:!1,decls:5,vars:0,consts:[[`sui-grid`,``,`suiWidth`,`three`],[`suiGridColumn`,``,`suiFloated`,`left floated`],[`type`,`paragraph`],[`suiGridColumn`,``,`suiFloated`,`right floated`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1),Hh(2,`doc-wireframe`,2),Fu(),rs(3,`div`,3),Hh(4,`doc-wireframe`,2),Fu()())},dependencies:[Dr,mi$1,vi$1],encapsulation:2,changeDetection:1})}}return n})();var nn=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-grid-column-width-example`]],standalone:!1,decls:7,vars:0,consts:[[`sui-grid`,``],[`suiGridColumn`,``,`suiWidth`,`four`],[`type`,`image`],[`suiGridColumn`,``,`suiWidth`,`nine`],[`type`,`paragraph`],[`suiGridColumn`,``,`suiWidth`,`three`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1),Hh(2,`doc-wireframe`,2),Fu(),rs(3,`div`,3),Hh(4,`doc-wireframe`,4),Fu(),rs(5,`div`,5),Hh(6,`doc-wireframe`,2),Fu()())},dependencies:[Dr,mi$1,vi$1],encapsulation:2,changeDetection:1})}}return n})();var an=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-grid-column-count-example`]],standalone:!1,decls:28,vars:0,consts:[[`sui-grid`,``],[`suiGridRow`,``,`suiWidth`,`four`],[`suiGridColumn`,``],[`type`,`image`],[`suiGridRow`,``,`suiWidth`,`three`],[`suiGridRow`,``,`suiWidth`,`five`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2),Hh(3,`doc-wireframe`,3),Fu(),rs(4,`div`,2),Hh(5,`doc-wireframe`,3),Fu(),rs(6,`div`,2),Hh(7,`doc-wireframe`,3),Fu(),rs(8,`div`,2),Hh(9,`doc-wireframe`,3),Fu()(),rs(10,`div`,4)(11,`div`,2),Hh(12,`doc-wireframe`,3),Fu(),rs(13,`div`,2),Hh(14,`doc-wireframe`,3),Fu(),rs(15,`div`,2),Hh(16,`doc-wireframe`,3),Fu()(),rs(17,`div`,5)(18,`div`,2),Hh(19,`doc-wireframe`,3),Fu(),rs(20,`div`,2),Hh(21,`doc-wireframe`,3),Fu(),rs(22,`div`,2),Hh(23,`doc-wireframe`,3),Fu(),rs(24,`div`,2),Hh(25,`doc-wireframe`,3),Fu(),rs(26,`div`,2),Hh(27,`doc-wireframe`,3),Fu()()())},dependencies:[Dr,mi$1,vi$1,zs$1],encapsulation:2,changeDetection:1})}}return n})();var ln=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-grid-equal-width-example`]],standalone:!1,decls:34,vars:0,consts:[[`sui-grid`,``,`suiEqual`,``],[`suiGridColumn`,``],[`sui-segment`,``],[`suiGridColumn`,``,`suiWidth`,`eight`],[`sui-grid`,``],[`suiGridRow`,``,`suiEqual`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2),RC(3,`1`),Fu()(),rs(4,`div`,3)(5,`div`,2),RC(6,`2`),Fu()(),rs(7,`div`,1)(8,`div`,2),RC(9,`3`),Fu()()(),rs(10,`div`,4)(11,`div`,5)(12,`div`,1)(13,`div`,2),RC(14,`1`),Fu()(),rs(15,`div`,1)(16,`div`,2),RC(17,`2`),Fu()(),rs(18,`div`,1)(19,`div`,2),RC(20,`3`),Fu()()(),rs(21,`div`,5)(22,`div`,1)(23,`div`,2),RC(24,`1`),Fu()(),rs(25,`div`,1)(26,`div`,2),RC(27,`2`),Fu()(),rs(28,`div`,1)(29,`div`,2),RC(30,`3`),Fu()(),rs(31,`div`,1)(32,`div`,2),RC(33,`4`),Fu()()()())},dependencies:[ze$1,mi$1,vi$1,zs$1],encapsulation:2,changeDetection:1})}}return n})();var dn=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-grid-stretched-example`]],standalone:!1,decls:17,vars:0,consts:[[`sui-grid`,``,`suiWidth`,`three`,`suiDivided`,`divided`],[`suiGridRow`,``,`suiStretched`,``],[`suiGridColumn`,``],[`sui-segment`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2)(3,`div`,3),RC(4,`1`),Fu()(),rs(5,`div`,2)(6,`div`,3),RC(7,`1`),Fu(),rs(8,`div`,3),RC(9,`2`),Fu()(),rs(10,`div`,2)(11,`div`,3),RC(12,`1`),Fu(),rs(13,`div`,3),RC(14,`2`),Fu(),rs(15,`div`,3),RC(16,`3`),Fu()()()())},dependencies:[ze$1,mi$1,vi$1,zs$1],encapsulation:2,changeDetection:1})}}return n})();var rn=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-grid-padded-example`]],standalone:!1,decls:21,vars:0,consts:[[`sui-grid`,``,`suiWidth`,`two`,`suiPadded`,`padded`],[`suiGridColumn`,``],[`type`,`paragraph`],[`sui-grid`,``,`suiWidth`,`two`,`suiPadded`,`vertically padded`],[`sui-grid`,``,`suiWidth`,`two`,`suiPadded`,`horizontally padded`]],template:function(l,d){l&1&&(rs(0,`p`),RC(1,`The following grid has vertical and horizontal gutters.`),Fu(),rs(2,`div`,0)(3,`div`,1),Hh(4,`doc-wireframe`,2),Fu(),rs(5,`div`,1),Hh(6,`doc-wireframe`,2),Fu()(),rs(7,`p`),RC(8,`The following grid has vertical gutters.`),Fu(),rs(9,`div`,3)(10,`div`,1),Hh(11,`doc-wireframe`,2),Fu(),rs(12,`div`,1),Hh(13,`doc-wireframe`,2),Fu()(),rs(14,`p`),RC(15,`The following grid has horizontal gutters.`),Fu(),rs(16,`div`,4)(17,`div`,1),Hh(18,`doc-wireframe`,2),Fu(),rs(19,`div`,1),Hh(20,`doc-wireframe`,2),Fu()())},dependencies:[Dr,mi$1,vi$1],encapsulation:2,changeDetection:1})}}return n})();var mn=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-grid-relaxed-example`]],standalone:!1,decls:18,vars:0,consts:[[`sui-grid`,``,`suiWidth`,`four`,`suiRelaxation`,`relaxed`],[`suiGridColumn`,``],[`type`,`image`],[`sui-grid`,``,`suiWidth`,`four`,`suiRelaxation`,`very relaxed`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1),Hh(2,`doc-wireframe`,2),Fu(),rs(3,`div`,1),Hh(4,`doc-wireframe`,2),Fu(),rs(5,`div`,1),Hh(6,`doc-wireframe`,2),Fu(),rs(7,`div`,1),Hh(8,`doc-wireframe`,2),Fu()(),rs(9,`div`,3)(10,`div`,1),Hh(11,`doc-wireframe`,2),Fu(),rs(12,`div`,1),Hh(13,`doc-wireframe`,2),Fu(),rs(14,`div`,1),Hh(15,`doc-wireframe`,2),Fu(),rs(16,`div`,1),Hh(17,`doc-wireframe`,2),Fu()())},dependencies:[Dr,mi$1,vi$1],encapsulation:2,changeDetection:1})}}return n})();var on=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-grid-colored-example`]],standalone:!1,decls:40,vars:0,consts:[[`sui-grid`,``,`suiWidth`,`five`,`suiPadded`,`padded`],[`suiGridColumn`,``,`suiColour`,`red`],[`suiGridColumn`,``,`suiColour`,`orange`],[`suiGridColumn`,``,`suiColour`,`yellow`],[`suiGridColumn`,``,`suiColour`,`olive`],[`suiGridColumn`,``,`suiColour`,`green`],[`suiGridColumn`,``,`suiColour`,`teal`],[`suiGridColumn`,``,`suiColour`,`blue`],[`suiGridColumn`,``,`suiColour`,`violet`],[`suiGridColumn`,``,`suiColour`,`purple`],[`suiGridColumn`,``,`suiColour`,`pink`],[`suiGridColumn`,``,`suiColour`,`brown`],[`suiGridColumn`,``,`suiColour`,`grey`],[`suiGridColumn`,``,`suiColour`,`black`],[`sui-grid`,``,`suiPadded`,`padded`],[`suiGridRow`,``,`suiColour`,`red`],[`suiGridColumn`,``],[`suiGridRow`,``,`suiColour`,`orange`],[`suiGridRow`,``,`suiColour`,`yellow`],[`suiGridRow`,``,`suiColour`,`olive`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1),RC(2,` Red `),Fu(),rs(3,`div`,2),RC(4,` Orange `),Fu(),rs(5,`div`,3),RC(6,` Yellow `),Fu(),rs(7,`div`,4),RC(8,` Olive `),Fu(),rs(9,`div`,5),RC(10,` Green `),Fu(),rs(11,`div`,6),RC(12,` Teal `),Fu(),rs(13,`div`,7),RC(14,` Blue `),Fu(),rs(15,`div`,8),RC(16,` Violet `),Fu(),rs(17,`div`,9),RC(18,` Purple `),Fu(),rs(19,`div`,10),RC(20,` Pink `),Fu(),rs(21,`div`,11),RC(22,` Brown `),Fu(),rs(23,`div`,12),RC(24,` Grey `),Fu(),rs(25,`div`,13),RC(26,` Black `),Fu()(),rs(27,`div`,14)(28,`div`,15)(29,`div`,16),RC(30,` Red `),Fu()(),rs(31,`div`,17)(32,`div`,16),RC(33,` Orange `),Fu()(),rs(34,`div`,18)(35,`div`,16),RC(36,` Yellow `),Fu()(),rs(37,`div`,19)(38,`div`,16),RC(39,` Olive `),Fu()()())},dependencies:[mi$1,vi$1,zs$1],encapsulation:2,changeDetection:1})}}return n})();var sn=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-grid-centered-example`]],standalone:!1,decls:10,vars:0,consts:[[`sui-grid`,``,`suiCentered`,``,`suiWidth`,`two`],[`suiGridColumn`,``],[`type`,`image`],[`suiGridRow`,``,`suiCentered`,``,`suiWidth`,`four`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1),Hh(2,`doc-wireframe`,2),Fu(),rs(3,`div`,3)(4,`div`,1),Hh(5,`doc-wireframe`,2),Fu(),rs(6,`div`,1),Hh(7,`doc-wireframe`,2),Fu(),rs(8,`div`,1),Hh(9,`doc-wireframe`,2),Fu()()())},dependencies:[Dr,mi$1,vi$1,zs$1],encapsulation:2,changeDetection:1})}}return n})();var cn=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-grid-text-alignment-example`]],standalone:!1,decls:26,vars:0,consts:[[`sui-grid`,``,`suiAlignment`,`center aligned`,`suiWidth`,`three`],[`suiGridRow`,``],[`suiGridColumn`,``],[`sui-segment`,``],[`sui-grid`,``],[`suiGridRow`,``,`suiWidth`,`three`],[`suiGridColumn`,``,`suiAlignment`,`left aligned`],[`suiGridColumn`,``,`suiAlignment`,`center aligned`],[`suiGridColumn`,``,`suiAlignment`,`right aligned`],[`suiGridColumn`,``,`suiAlignment`,`justified`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2)(3,`div`,3),RC(4,`Cats`),Fu()(),rs(5,`div`,2)(6,`div`,3),RC(7,`Dogs`),Fu()(),rs(8,`div`,2)(9,`div`,3),RC(10,`Monkeys`),Fu()()()(),rs(11,`div`,4)(12,`div`,5)(13,`div`,6)(14,`div`,3),RC(15,`Left aligned column`),Fu()(),rs(16,`div`,7)(17,`div`,3),RC(18,`Center aligned column`),Fu()(),rs(19,`div`,8)(20,`div`,3),RC(21,`Right aligned column`),Fu()()(),rs(22,`div`,1)(23,`div`,9)(24,`div`,3),RC(25,`Justified content fits exactly inside the grid column, taking up the entire width from one side to the other. Justified content fits exactly inside the grid column, taking up the entire width from one side to the other.`),Fu()()()())},dependencies:[ze$1,mi$1,vi$1,zs$1],encapsulation:2,changeDetection:1})}}return n})();var pn=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-grid-vertical-alignment-example`]],standalone:!1,decls:31,vars:0,consts:[[`sui-grid`,``,`suiVerticalAlignment`,`middle aligned`,`suiWidth`,`four`],[`suiGridColumn`,``],[`type`,`image`],[`sui-grid`,``,`suiWidth`,`four`],[`suiGridRow`,``,`suiVerticalAlignment`,`bottom aligned`],[`suiGridRow`,``],[`suiGridColumn`,``,`suiVerticalAlignment`,`top aligned`],[`suiGridColumn`,``,`suiVerticalAlignment`,`middle aligned`],[`suiGridColumn`,``,`suiVerticalAlignment`,`bottom aligned`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1),Hh(2,`doc-wireframe`,2),Fu(),rs(3,`div`,1),Hh(4,`doc-wireframe`,2)(5,`doc-wireframe`,2),Fu(),rs(6,`div`,1),Hh(7,`doc-wireframe`,2),Fu(),rs(8,`div`,1),Hh(9,`doc-wireframe`,2),Fu()(),rs(10,`div`,3)(11,`div`,4)(12,`div`,1),Hh(13,`doc-wireframe`,2),Fu(),rs(14,`div`,1),Hh(15,`doc-wireframe`,2)(16,`doc-wireframe`,2),Fu(),rs(17,`div`,1),Hh(18,`doc-wireframe`,2),Fu(),rs(19,`div`,1),Hh(20,`doc-wireframe`,2),Fu()(),rs(21,`div`,5)(22,`div`,6),Hh(23,`doc-wireframe`,2),Fu(),rs(24,`div`,1),Hh(25,`doc-wireframe`,2)(26,`doc-wireframe`,2),Fu(),rs(27,`div`,7),Hh(28,`doc-wireframe`,2),Fu(),rs(29,`div`,8),Hh(30,`doc-wireframe`,2),Fu()()())},dependencies:[Dr,mi$1,vi$1,zs$1],encapsulation:2,changeDetection:1})}}return n})();var un=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-grid-doubling-example`]],standalone:!1,decls:11,vars:0,consts:[[`sui-grid`,``,`suiDoubling`,``,`suiWidth`,`five`],[`suiGridColumn`,``],[`type`,`image`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1),Hh(2,`doc-wireframe`,2),Fu(),rs(3,`div`,1),Hh(4,`doc-wireframe`,2),Fu(),rs(5,`div`,1),Hh(6,`doc-wireframe`,2),Fu(),rs(7,`div`,1),Hh(8,`doc-wireframe`,2),Fu(),rs(9,`div`,1),Hh(10,`doc-wireframe`,2),Fu()())},dependencies:[Dr,mi$1,vi$1],encapsulation:2,changeDetection:1})}}return n})();var vn=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-grid-stackable-example`]],standalone:!1,decls:7,vars:0,consts:[[`sui-grid`,``,`suiStackable`,``,`suiWidth`,`two`],[`suiGridColumn`,``],[`sui-segment`,``],[`type`,`paragraph`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2),Hh(3,`doc-wireframe`,3),Fu()(),rs(4,`div`,1)(5,`div`,2),Hh(6,`doc-wireframe`,3),Fu()()())},dependencies:[Dr,ze$1,mi$1,vi$1],encapsulation:2,changeDetection:1})}}return n})();var xn=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-grid-reversed-example`]],standalone:!1,decls:28,vars:2,consts:[[`sui-grid`,``,`suiWidth`,`four`,`suiDivided`,`divided`,`suiReversed`,`computer reversed`],[`suiGridRow`,``],[`suiGridColumn`,``],[`sui-grid`,``,`suiWidth`,`three`,`suiDivided`,`divided`],[`suiGridRow`,``,3,`suiReversed`],[`sui-grid`,``,`suiWidth`,`one`,`suiDivided`,`vertically divided`,`suiReversed`,`computer vertically reversed`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2),RC(3,` Computer First `),Fu(),rs(4,`div`,2),RC(5,` Computer Second `),Fu(),rs(6,`div`,2),RC(7,` Computer Third `),Fu(),rs(8,`div`,2),RC(9,` Computer Fourth `),Fu()()(),rs(10,`div`,3)(11,`div`,4)(12,`div`,2),RC(13,` Tablet & Mobile First `),Fu(),rs(14,`div`,2),RC(15,` Tablet & Mobile Second `),Fu(),rs(16,`div`,2),RC(17,` Tablet & Mobile Third `),Fu()()(),rs(18,`div`,5)(19,`div`,1)(20,`div`,2),RC(21,` Computer Row 1 `),Fu()(),rs(22,`div`,1)(23,`div`,2),RC(24,` Computer Row 2 `),Fu()(),rs(25,`div`,1)(26,`div`,2),RC(27,` Computer Row 3 `),Fu()()()),l&2&&(HD(11),Bh(`suiReversed`,HC(1,ro)))},dependencies:[mi$1,vi$1,zs$1],encapsulation:2,changeDetection:1})}}return n})();var Sn=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-grid-device-visibility-example`]],standalone:!1,decls:39,vars:0,consts:[[`sui-grid`,``],[`suiGridRow`,``,`suiWidth`,`two`],[`suiGridColumn`,``,`suiDeviceVisibility`,`large screen only`],[`sui-segment`,``],[`suiGridColumn`,``,`suiDeviceVisibility`,`widescreen only`],[`suiGridRow`,``,`suiWidth`,`two`,`suiDeviceVisibility`,`mobile only`],[`suiGridColumn`,``],[`suiGridRow`,``,`suiWidth`,`two`,`suiDeviceVisibility`,`tablet only`],[`suiGridRow`,``,`suiWidth`,`three`,`suiDeviceVisibility`,`computer only`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2)(3,`div`,3),RC(4,`Large Screen`),Fu()(),rs(5,`div`,4)(6,`div`,3),RC(7,`Widescreen`),Fu()()(),rs(8,`div`,5)(9,`div`,6)(10,`div`,3),RC(11,`Mobile`),Fu()(),rs(12,`div`,6)(13,`div`,3),RC(14,`Mobile`),Fu()()(),rs(15,`div`,7)(16,`div`,6)(17,`div`,3),RC(18,`Tablet`),Fu()(),rs(19,`div`,6)(20,`div`,3),RC(21,`Tablet`),Fu()()(),rs(22,`div`,8)(23,`div`,6)(24,`div`,3),RC(25,`Computer`),Fu()(),rs(26,`div`,6)(27,`div`,3),RC(28,`Computer`),Fu()(),rs(29,`div`,6)(30,`div`,3),RC(31,`Computer`),Fu()()(),rs(32,`div`,1)(33,`div`,6)(34,`div`,3),RC(35,`All Sizes`),Fu()(),rs(36,`div`,6)(37,`div`,3),RC(38,`All Sizes`),Fu()()()())},dependencies:[ze$1,mi$1,vi$1,zs$1],encapsulation:2,changeDetection:1})}}return n})();var hn=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-grid-responsive-width-example`]],standalone:!1,decls:9,vars:0,consts:[[`sui-grid`,``],[`suiGridColumn`,``,`suiMobileWidth`,`sixteen`,`suiTabletWidth`,`eight`,`suiComputerWidth`,`four`],[`type`,`paragraph`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1),Hh(2,`doc-wireframe`,2),Fu(),rs(3,`div`,1),Hh(4,`doc-wireframe`,2),Fu(),rs(5,`div`,1),Hh(6,`doc-wireframe`,2),Fu(),rs(7,`div`,1),Hh(8,`doc-wireframe`,2),Fu()())},dependencies:[Dr,mi$1,vi$1],encapsulation:2,changeDetection:1})}}return n})();function oo(n,s){n&1&&(rs(0,`div`,9),Hh(1,`doc-grid-grid-example`),Fu())}function so(n,s){n&1&&(rs(0,`div`,9),Hh(1,`doc-grid-divided-example`),Fu())}function co(n,s){n&1&&(rs(0,`div`,9),Hh(1,`doc-grid-vertically-divided-example`),Fu())}function po(n,s){n&1&&(rs(0,`div`,9),Hh(1,`doc-grid-celled-example`),Fu())}function uo(n,s){n&1&&(rs(0,`div`,9),Hh(1,`doc-grid-internally-celled-example`),Fu())}function vo(n,s){n&1&&(rs(0,`div`,9),Hh(1,`doc-grid-rows-example`),Fu())}function xo(n,s){n&1&&(rs(0,`div`,9),Hh(1,`doc-grid-columns-example`),Fu())}function So(n,s){n&1&&(rs(0,`div`,9),Hh(1,`doc-grid-floated-example`),Fu())}function ho(n,s){n&1&&(rs(0,`div`,9),Hh(1,`doc-grid-column-width-example`),Fu())}function fo(n,s){n&1&&(rs(0,`div`,9),Hh(1,`doc-grid-column-count-example`),Fu())}function Eo(n,s){n&1&&(rs(0,`div`,9),Hh(1,`doc-grid-equal-width-example`),Fu())}function go(n,s){n&1&&(rs(0,`div`,9),Hh(1,`doc-grid-stretched-example`),Fu())}function bo(n,s){n&1&&(rs(0,`div`,9),Hh(1,`doc-grid-padded-example`),Fu())}function yo(n,s){n&1&&(rs(0,`div`,9),Hh(1,`doc-grid-relaxed-example`),Fu())}function Co(n,s){n&1&&(rs(0,`div`,9),Hh(1,`doc-grid-colored-example`),Fu())}function Fo(n,s){n&1&&(rs(0,`div`,9),Hh(1,`doc-grid-centered-example`),Fu())}function Do(n,s){n&1&&(rs(0,`div`,9),Hh(1,`doc-grid-text-alignment-example`),Fu())}function Mo(n,s){n&1&&(rs(0,`div`,9),Hh(1,`doc-grid-vertical-alignment-example`),Fu())}function _o(n,s){n&1&&(rs(0,`div`,9),Hh(1,`doc-grid-doubling-example`),Fu())}function wo(n,s){n&1&&(rs(0,`div`,9),Hh(1,`doc-grid-stackable-example`),Fu())}function To(n,s){n&1&&(rs(0,`div`,9),Hh(1,`doc-grid-reversed-example`),Fu())}function Io(n,s){n&1&&(rs(0,`div`,9),Hh(1,`doc-grid-device-visibility-example`),Fu())}function Ao(n,s){n&1&&(rs(0,`div`,9),Hh(1,`doc-grid-responsive-width-example`),Fu())}function ko(n,s){if(n&1&&(rs(0,`div`)(1,`h2`,2),RC(2,`Types`),Fu(),rs(3,`doc-code-sample`,3)(4,`h3`,4),RC(5,`Grid`),Fu(),rs(6,`p`),RC(7,`A basic grid`),Fu(),rs(8,`div`,5),RC(9,` Grids divide horizontal space into `),rs(10,`b`),RC(11,`16 columns`),Fu(),RC(12,`. Four `),rs(13,`code`),RC(14,`four wide`),Fu(),RC(15,` columns fit in a single row, `),rs(16,`code`),RC(17,`16 / 4 = 4`),Fu(),RC(18,`. `),Fu(),Lh(19,oo,2,0,`ng-template`,6),Fu(),rs(20,`doc-code-sample`,3)(21,`h3`,4),RC(22,` Divided `),rs(23,`div`,7),RC(24,`Requires Rows`),Fu()(),rs(25,`p`),RC(26,`A grid can have dividers between its columns`),Fu(),Lh(27,so,2,0,`ng-template`,6),Fu(),rs(28,`doc-code-sample`,3)(29,`h3`,4),RC(30,` Vertically Divided `),rs(31,`div`,7),RC(32,`Requires Rows`),Fu()(),rs(33,`p`),RC(34,`A grid can have dividers between rows`),Fu(),Lh(35,co,2,0,`ng-template`,6),Fu(),rs(36,`doc-code-sample`,3)(37,`h3`,4),RC(38,` Celled `),rs(39,`div`,7),RC(40,`Requires Rows`),Fu()(),rs(41,`p`),RC(42,`A grid can have rows divided into cells`),Fu(),Lh(43,po,2,0,`ng-template`,6),Fu(),rs(44,`doc-code-sample`,3)(45,`h3`,4),RC(46,` Internally Celled `),rs(47,`div`,7),RC(48,`Requires Rows`),Fu()(),rs(49,`p`),RC(50,`A grid can have rows divisions only between internal rows`),Fu(),Lh(51,uo,2,0,`ng-template`,6),Fu(),Hh(52,`br`),rs(53,`h2`,2),RC(54,`Content`),Fu(),rs(55,`doc-code-sample`,3)(56,`h3`,4),RC(57,`Rows`),Fu(),rs(58,`p`),RC(59,`A row is a horizontal grouping of columns`),Fu(),rs(60,`div`,5),RC(61,` Row wrappers automatically clear previous columns and allow you to apply variations to a group of columns. `),Fu(),Lh(62,vo,2,0,`ng-template`,6),Fu(),rs(63,`doc-code-sample`,3)(64,`h3`,4),RC(65,`Columns`),Fu(),rs(66,`p`),RC(67,`Columns each contain gutters giving them equal spacing from other columns`),Fu(),rs(68,`div`,8),RC(69,` Since columns use padding to create gutters, content stylings should not be applied directly to columns, but to elements inside of columns. `),Fu(),Lh(70,xo,2,0,`ng-template`,6),Fu(),Hh(71,`br`),rs(72,`h2`,2),RC(73,`Variations`),Fu(),rs(74,`doc-code-sample`,3)(75,`h3`,4),RC(76,`Floated`),Fu(),rs(77,`p`),RC(78,`A column can sit flush against the left or right edge of a row`),Fu(),Lh(79,So,2,0,`ng-template`,6),Fu(),rs(80,`doc-code-sample`,3)(81,`h3`,4),RC(82,`Column Width`),Fu(),rs(83,`p`),RC(84,`A column can vary in width taking up more than a single grid column`),Fu(),rs(85,`div`,5),RC(86,` If a column cannot fit in a row it will automatically flow to the next row. `),Fu(),Lh(87,ho,2,0,`ng-template`,6),Fu(),rs(88,`doc-code-sample`,3)(89,`h3`,4),RC(90,`Column Count`),Fu(),rs(91,`p`),RC(92,`A grid can have a different number of columns per row`),Fu(),Lh(93,fo,2,0,`ng-template`,6),Fu(),rs(94,`doc-code-sample`,3)(95,`h3`,4),RC(96,`Equal Width`),Fu(),rs(97,`p`),RC(98,`A grid can automatically resize all elements to split the available width evenly`),Fu(),Lh(99,Eo,2,0,`ng-template`,6),Fu(),rs(100,`doc-code-sample`,3)(101,`h3`,4),RC(102,`Stretched`),Fu(),rs(103,`p`),RC(104,`A row can stretch its contents to take up the entire column height`),Fu(),Lh(105,go,2,0,`ng-template`,6),Fu(),rs(106,`doc-code-sample`,3)(107,`h3`,4),RC(108,`Padded`),Fu(),rs(109,`p`),RC(110,`A grid can preserve its vertical and horizontal gutters on first and last columns`),Fu(),Lh(111,bo,2,0,`ng-template`,6),Fu(),rs(112,`doc-code-sample`,3)(113,`h3`,4),RC(114,`Relaxed`),Fu(),rs(115,`p`),RC(116,`A grid can increase its gutters to allow for more negative space`),Fu(),Lh(117,yo,2,0,`ng-template`,6),Fu(),rs(118,`doc-code-sample`,3)(119,`h3`,4),RC(120,`Colored`),Fu(),rs(121,`p`),RC(122,`A row or column can be colored`),Fu(),rs(123,`div`,8),RC(124,` Colored rows or columns should be used with a `),rs(125,`code`),RC(126,`padded`),Fu(),RC(127,` grid, which does not include negative margins. `),Fu(),Lh(128,Co,2,0,`ng-template`,6),Fu(),rs(129,`doc-code-sample`,3)(130,`h3`,4),RC(131,`Centered`),Fu(),rs(132,`p`),RC(133,`A grid can have its columns centered`),Fu(),Lh(134,Fo,2,0,`ng-template`,6),Fu(),rs(135,`doc-code-sample`,3)(136,`h3`,4),RC(137,`Text Alignment`),Fu(),rs(138,`p`),RC(139,`A grid, row, or column can specify its text alignment`),Fu(),Lh(140,Do,2,0,`ng-template`,6),Fu(),rs(141,`doc-code-sample`,3)(142,`h3`,4),RC(143,`Vertical Alignment`),Fu(),rs(144,`p`),RC(145,`A grid, row, or column can specify its vertical alignment to have all its columns vertically centered`),Fu(),rs(146,`div`,5),RC(147,` Use `),rs(148,`code`),RC(149,`suiVerticalAlignment`),Fu(),RC(150,` when you need to combine a vertical alignment with a text alignment set through `),rs(151,`code`),RC(152,`suiAlignment`),Fu(),RC(153,`. `),Fu(),Lh(154,Mo,2,0,`ng-template`,6),Fu(),Hh(155,`br`),rs(156,`h2`,2),RC(157,`Responsive Variations`),Fu(),rs(158,`doc-code-sample`,3)(159,`h3`,4),RC(160,`Doubling`),Fu(),rs(161,`p`),RC(162,`A grid can double its column width on tablet and mobile sizes`),Fu(),rs(163,`div`,5),RC(164,` A grid will round its columns to the closest reasonable value when doubling, for example a `),rs(165,`code`),RC(166,`five column grid`),Fu(),RC(167,` will use `),rs(168,`code`),RC(169,`2 mobile, 3 tablet, 5 desktop`),Fu(),RC(170,`. To force 1 column on mobile you can add `),rs(171,`code`),RC(172,`suiStackable`),Fu(),RC(173,`. `),Fu(),Lh(174,_o,2,0,`ng-template`,6),Fu(),rs(175,`doc-code-sample`,3)(176,`h3`,4),RC(177,`Stackable`),Fu(),rs(178,`p`),RC(179,`A grid can have its columns stack on-top of each other after reaching mobile breakpoints`),Fu(),rs(180,`div`,5),RC(181,` To see a grid stack, try resizing your browser to a small width. `),Fu(),Lh(182,wo,2,0,`ng-template`,6),Fu(),rs(183,`doc-code-sample`,3)(184,`h3`,4),RC(185,`Reversed`),Fu(),rs(186,`p`),RC(187,`A grid or row can specify that its columns should reverse order at different device sizes`),Fu(),rs(188,`div`,5),RC(189,` Reversed grids are compatible with `),rs(190,`code`),RC(191,`divided`),Fu(),RC(192,` grids and other complex grid types. Bind an array to `),rs(193,`code`),RC(194,`suiReversed`),Fu(),RC(195,` to reverse on more than one device. `),Fu(),Lh(196,To,2,0,`ng-template`,6),Fu(),rs(197,`doc-code-sample`,3)(198,`h3`,4),RC(199,`Device Visibility`),Fu(),rs(200,`p`),RC(201,`A column or row can appear only for a specific device, or screen sizes`),Fu(),rs(202,`div`,5),RC(203,` See the container documentation for information on breakpoint calculations. `),Fu(),Lh(204,Io,2,0,`ng-template`,6),Fu(),rs(205,`doc-code-sample`,3)(206,`h3`,4),RC(207,`Responsive Width`),Fu(),rs(208,`p`),RC(209,`A column can specify a width for a specific device`),Fu(),rs(210,`div`,8),RC(211,` It's recommended to use a responsive pattern like `),rs(212,`code`),RC(213,`doubling`),Fu(),RC(214,` or `),rs(215,`code`),RC(216,`stackable`),Fu(),RC(217,` to reduce complexity when designing responsively, however in some circumstances specifying exact widths for screen sizes may be necessary. `),Fu(),Lh(218,Ao,2,0,`ng-template`,6),Fu()()),n&2){let a=tC();HD(3),Bh(`templateCode`,a.snippetGrid),HD(17),Bh(`templateCode`,a.snippetDivided),HD(8),Bh(`templateCode`,a.snippetVerticallyDivided),HD(8),Bh(`templateCode`,a.snippetCelled),HD(8),Bh(`templateCode`,a.snippetInternallyCelled),HD(11),Bh(`templateCode`,a.snippetRows),HD(8),Bh(`templateCode`,a.snippetColumns),HD(11),Bh(`templateCode`,a.snippetFloated),HD(6),Bh(`templateCode`,a.snippetColumnWidth),HD(8),Bh(`templateCode`,a.snippetColumnCount),HD(6),Bh(`templateCode`,a.snippetEqualWidth),HD(6),Bh(`templateCode`,a.snippetStretched),HD(6),Bh(`templateCode`,a.snippetPadded),HD(6),Bh(`templateCode`,a.snippetRelaxed),HD(6),Bh(`templateCode`,a.snippetColored),HD(11),Bh(`templateCode`,a.snippetCentered),HD(6),Bh(`templateCode`,a.snippetTextAlignment),HD(6),Bh(`templateCode`,a.snippetVerticalAlignment),HD(17),Bh(`templateCode`,a.snippetDoubling),HD(17),Bh(`templateCode`,a.snippetStackable),HD(8),Bh(`templateCode`,a.snippetReversed),HD(14),Bh(`templateCode`,a.snippetDeviceVisibility),HD(8),Bh(`templateCode`,a.snippetResponsiveWidth)}}function Bo(n,s){n&1&&(rs(0,`div`)(1,`h2`,2),RC(2,`sui-grid`),Fu(),rs(3,`h4`,4),RC(4,`Properties`),Fu(),rs(5,`table`,10)(6,`thead`)(7,`tr`)(8,`th`),RC(9,`Property`),Fu(),rs(10,`th`),RC(11,`Description`),Fu(),rs(12,`th`),RC(13,`Type`),Fu(),rs(14,`th`),RC(15,`Default`),Fu()()(),rs(16,`tbody`)(17,`tr`)(18,`td`),RC(19,`suiWidth`),Fu(),rs(20,`td`),RC(21,` Set the number of columns in the grid. Allowed values are `),rs(22,`span`,11),RC(23,`'one'`),Fu(),RC(24,` through `),rs(25,`span`,11),RC(26,`'sixteen'`),Fu(),RC(27,` | `),rs(28,`span`,11),RC(29,`null`),Fu()(),rs(30,`td`)(31,`div`,12),RC(32,` string `),Fu()(),rs(33,`td`)(34,`div`,13),RC(35,` null `),Fu()()(),rs(36,`tr`)(37,`td`),RC(38,`suiAlignment`),Fu(),rs(39,`td`),RC(40,` Set the text alignment of the grid. Allowed values are `),rs(41,`span`,11),RC(42,`'left aligned'`),Fu(),RC(43,` | `),rs(44,`span`,11),RC(45,`'center aligned'`),Fu(),RC(46,` | `),rs(47,`span`,11),RC(48,`'right aligned'`),Fu(),RC(49,` | `),rs(50,`span`,11),RC(51,`'justified'`),Fu(),RC(52,` | `),rs(53,`span`,11),RC(54,`null`),Fu()(),rs(55,`td`)(56,`div`,12),RC(57,` string `),Fu()(),rs(58,`td`)(59,`div`,13),RC(60,` null `),Fu()()(),rs(61,`tr`)(62,`td`),RC(63,`suiVerticalAlignment`),Fu(),rs(64,`td`),RC(65,` Set the vertical alignment of the grid. Allowed values are `),rs(66,`span`,11),RC(67,`'top aligned'`),Fu(),RC(68,` | `),rs(69,`span`,11),RC(70,`'middle aligned'`),Fu(),RC(71,` | `),rs(72,`span`,11),RC(73,`'bottom aligned'`),Fu(),RC(74,` | `),rs(75,`span`,11),RC(76,`null`),Fu()(),rs(77,`td`)(78,`div`,12),RC(79,` string `),Fu()(),rs(80,`td`)(81,`div`,13),RC(82,` null `),Fu()()(),rs(83,`tr`)(84,`td`),RC(85,`suiDivided`),Fu(),rs(86,`td`),RC(87,` Set dividers between columns or rows. Allowed values are `),rs(88,`span`,11),RC(89,`'divided'`),Fu(),RC(90,` | `),rs(91,`span`,11),RC(92,`'vertically divided'`),Fu(),RC(93,` | `),rs(94,`span`,11),RC(95,`null`),Fu()(),rs(96,`td`)(97,`div`,12),RC(98,` string `),Fu()(),rs(99,`td`)(100,`div`,13),RC(101,` null `),Fu()()(),rs(102,`tr`)(103,`td`),RC(104,`suiCelled`),Fu(),rs(105,`td`),RC(106,` Divide rows into cells. Allowed values are `),rs(107,`span`,11),RC(108,`'celled'`),Fu(),RC(109,` | `),rs(110,`span`,11),RC(111,`'internally celled'`),Fu(),RC(112,` | `),rs(113,`span`,11),RC(114,`null`),Fu()(),rs(115,`td`)(116,`div`,12),RC(117,` string `),Fu()(),rs(118,`td`)(119,`div`,13),RC(120,` null `),Fu()()(),rs(121,`tr`)(122,`td`),RC(123,`suiPadded`),Fu(),rs(124,`td`),RC(125,` Preserve gutters on first and last columns. Allowed values are `),rs(126,`span`,11),RC(127,`'padded'`),Fu(),RC(128,` | `),rs(129,`span`,11),RC(130,`'vertically padded'`),Fu(),RC(131,` | `),rs(132,`span`,11),RC(133,`'horizontally padded'`),Fu(),RC(134,` | `),rs(135,`span`,11),RC(136,`null`),Fu()(),rs(137,`td`)(138,`div`,12),RC(139,` string `),Fu()(),rs(140,`td`)(141,`div`,13),RC(142,` null `),Fu()()(),rs(143,`tr`)(144,`td`),RC(145,`suiRelaxation`),Fu(),rs(146,`td`),RC(147,` Increase the size of the gutters. Allowed values are `),rs(148,`span`,11),RC(149,`'relaxed'`),Fu(),RC(150,` | `),rs(151,`span`,11),RC(152,`'very relaxed'`),Fu(),RC(153,` | `),rs(154,`span`,11),RC(155,`null`),Fu()(),rs(156,`td`)(157,`div`,12),RC(158,` string `),Fu()(),rs(159,`td`)(160,`div`,13),RC(161,` null `),Fu()()(),rs(162,`tr`)(163,`td`),RC(164,`suiReversed`),Fu(),rs(165,`td`),RC(166,` Reverse the order of columns or rows by device. Accepts one value or an array of `),rs(167,`span`,11),RC(168,`'computer reversed'`),Fu(),RC(169,` | `),rs(170,`span`,11),RC(171,`'tablet reversed'`),Fu(),RC(172,` | `),rs(173,`span`,11),RC(174,`'mobile reversed'`),Fu(),RC(175,` | `),rs(176,`span`,11),RC(177,`'computer vertically reversed'`),Fu(),RC(178,` | `),rs(179,`span`,11),RC(180,`'tablet vertically reversed'`),Fu(),RC(181,` | `),rs(182,`span`,11),RC(183,`'mobile vertically reversed'`),Fu(),RC(184,` | `),rs(185,`span`,11),RC(186,`null`),Fu()(),rs(187,`td`)(188,`div`,12),RC(189,` string | string[] `),Fu()(),rs(190,`td`)(191,`div`,13),RC(192,` null `),Fu()()(),rs(193,`tr`)(194,`td`),RC(195,`suiEqual`),Fu(),rs(196,`td`),RC(197,` Set whether columns should automatically split the available width evenly `),Fu(),rs(198,`td`)(199,`div`,12),RC(200,` boolean `),Fu()(),rs(201,`td`)(202,`div`,13),RC(203,` false `),Fu()()(),rs(204,`tr`)(205,`td`),RC(206,`suiCentered`),Fu(),rs(207,`td`),RC(208,` Set whether the columns should be centered `),Fu(),rs(209,`td`)(210,`div`,12),RC(211,` boolean `),Fu()(),rs(212,`td`)(213,`div`,13),RC(214,` false `),Fu()()(),rs(215,`tr`)(216,`td`),RC(217,`suiStretched`),Fu(),rs(218,`td`),RC(219,` Set whether columns should stretch to take up the entire row height `),Fu(),rs(220,`td`)(221,`div`,12),RC(222,` boolean `),Fu()(),rs(223,`td`)(224,`div`,13),RC(225,` false `),Fu()()(),rs(226,`tr`)(227,`td`),RC(228,`suiStackable`),Fu(),rs(229,`td`),RC(230,` Set whether columns should stack on mobile devices `),Fu(),rs(231,`td`)(232,`div`,12),RC(233,` boolean `),Fu()(),rs(234,`td`)(235,`div`,13),RC(236,` false `),Fu()()(),rs(237,`tr`)(238,`td`),RC(239,`suiDoubling`),Fu(),rs(240,`td`),RC(241,` Set whether column widths should double for each device jump `),Fu(),rs(242,`td`)(243,`div`,12),RC(244,` boolean `),Fu()(),rs(245,`td`)(246,`div`,13),RC(247,` false `),Fu()()(),rs(248,`tr`)(249,`td`),RC(250,`suiContainer`),Fu(),rs(251,`td`),RC(252,` Set whether the grid should also be a responsive container `),Fu(),rs(253,`td`)(254,`div`,12),RC(255,` boolean `),Fu()(),rs(256,`td`)(257,`div`,13),RC(258,` false `),Fu()()()()(),rs(259,`h2`,2),RC(260,`suiGridRow`),Fu(),rs(261,`h4`,4),RC(262,`Properties`),Fu(),rs(263,`table`,10)(264,`thead`)(265,`tr`)(266,`th`),RC(267,`Property`),Fu(),rs(268,`th`),RC(269,`Description`),Fu(),rs(270,`th`),RC(271,`Type`),Fu(),rs(272,`th`),RC(273,`Default`),Fu()()(),rs(274,`tbody`)(275,`tr`)(276,`td`),RC(277,`suiWidth`),Fu(),rs(278,`td`),RC(279,` Set the number of columns in the row. Allowed values are `),rs(280,`span`,11),RC(281,`'one'`),Fu(),RC(282,` through `),rs(283,`span`,11),RC(284,`'sixteen'`),Fu(),RC(285,` | `),rs(286,`span`,11),RC(287,`null`),Fu()(),rs(288,`td`)(289,`div`,12),RC(290,` string `),Fu()(),rs(291,`td`)(292,`div`,13),RC(293,` null `),Fu()()(),rs(294,`tr`)(295,`td`),RC(296,`suiAlignment`),Fu(),rs(297,`td`),RC(298,` Set the text (or vertical) alignment of the row. Allowed values are `),rs(299,`span`,11),RC(300,`'left aligned'`),Fu(),RC(301,` | `),rs(302,`span`,11),RC(303,`'center aligned'`),Fu(),RC(304,` | `),rs(305,`span`,11),RC(306,`'right aligned'`),Fu(),RC(307,` | `),rs(308,`span`,11),RC(309,`'justified'`),Fu(),RC(310,` | `),rs(311,`span`,11),RC(312,`'top aligned'`),Fu(),RC(313,` | `),rs(314,`span`,11),RC(315,`'middle aligned'`),Fu(),RC(316,` | `),rs(317,`span`,11),RC(318,`'bottom aligned'`),Fu(),RC(319,` | `),rs(320,`span`,11),RC(321,`null`),Fu()(),rs(322,`td`)(323,`div`,12),RC(324,` string `),Fu()(),rs(325,`td`)(326,`div`,13),RC(327,` null `),Fu()()(),rs(328,`tr`)(329,`td`),RC(330,`suiVerticalAlignment`),Fu(),rs(331,`td`),RC(332,` Set the vertical alignment of the row. Allowed values are `),rs(333,`span`,11),RC(334,`'top aligned'`),Fu(),RC(335,` | `),rs(336,`span`,11),RC(337,`'middle aligned'`),Fu(),RC(338,` | `),rs(339,`span`,11),RC(340,`'bottom aligned'`),Fu(),RC(341,` | `),rs(342,`span`,11),RC(343,`null`),Fu()(),rs(344,`td`)(345,`div`,12),RC(346,` string `),Fu()(),rs(347,`td`)(348,`div`,13),RC(349,` null `),Fu()()(),rs(350,`tr`)(351,`td`),RC(352,`suiColour`),Fu(),rs(353,`td`),RC(354,` Set the background colour of the row. Allowed values are `),rs(355,`span`,11),RC(356,`'red'`),Fu(),RC(357,` | `),rs(358,`span`,11),RC(359,`'orange'`),Fu(),RC(360,` | `),rs(361,`span`,11),RC(362,`'yellow'`),Fu(),RC(363,` | `),rs(364,`span`,11),RC(365,`'olive'`),Fu(),RC(366,` | `),rs(367,`span`,11),RC(368,`'green'`),Fu(),RC(369,` | `),rs(370,`span`,11),RC(371,`'teal'`),Fu(),RC(372,` | `),rs(373,`span`,11),RC(374,`'blue'`),Fu(),RC(375,` | `),rs(376,`span`,11),RC(377,`'violet'`),Fu(),RC(378,` | `),rs(379,`span`,11),RC(380,`'purple'`),Fu(),RC(381,` | `),rs(382,`span`,11),RC(383,`'pink'`),Fu(),RC(384,` | `),rs(385,`span`,11),RC(386,`'brown'`),Fu(),RC(387,` | `),rs(388,`span`,11),RC(389,`'grey'`),Fu(),RC(390,` | `),rs(391,`span`,11),RC(392,`'black'`),Fu(),RC(393,` | `),rs(394,`span`,11),RC(395,`null`),Fu()(),rs(396,`td`)(397,`div`,12),RC(398,` string `),Fu()(),rs(399,`td`)(400,`div`,13),RC(401,` null `),Fu()()(),rs(402,`tr`)(403,`td`),RC(404,`suiReversed`),Fu(),rs(405,`td`),RC(406,` Reverse the order of columns by device. Accepts one value or an array of `),rs(407,`span`,11),RC(408,`'computer reversed'`),Fu(),RC(409,` | `),rs(410,`span`,11),RC(411,`'tablet reversed'`),Fu(),RC(412,` | `),rs(413,`span`,11),RC(414,`'mobile reversed'`),Fu(),RC(415,` | `),rs(416,`span`,11),RC(417,`'computer vertically reversed'`),Fu(),RC(418,` | `),rs(419,`span`,11),RC(420,`'tablet vertically reversed'`),Fu(),RC(421,` | `),rs(422,`span`,11),RC(423,`'mobile vertically reversed'`),Fu(),RC(424,` | `),rs(425,`span`,11),RC(426,`null`),Fu()(),rs(427,`td`)(428,`div`,12),RC(429,` string | string[] `),Fu()(),rs(430,`td`)(431,`div`,13),RC(432,` null `),Fu()()(),rs(433,`tr`)(434,`td`),RC(435,`suiDeviceVisibility`),Fu(),rs(436,`td`),RC(437,` Only show the row on specific devices. Allowed values are `),rs(438,`span`,11),RC(439,`'mobile only'`),Fu(),RC(440,` | `),rs(441,`span`,11),RC(442,`'tablet only'`),Fu(),RC(443,` | `),rs(444,`span`,11),RC(445,`'computer only'`),Fu(),RC(446,` | `),rs(447,`span`,11),RC(448,`'large screen only'`),Fu(),RC(449,` | `),rs(450,`span`,11),RC(451,`'widescreen only'`),Fu(),RC(452,` | `),rs(453,`span`,11),RC(454,`'tablet mobile only'`),Fu(),RC(455,` | `),rs(456,`span`,11),RC(457,`null`),Fu()(),rs(458,`td`)(459,`div`,12),RC(460,` string `),Fu()(),rs(461,`td`)(462,`div`,13),RC(463,` null `),Fu()()(),rs(464,`tr`)(465,`td`),RC(466,`suiEqual`),Fu(),rs(467,`td`),RC(468,` Set whether columns should automatically split the available width evenly `),Fu(),rs(469,`td`)(470,`div`,12),RC(471,` boolean `),Fu()(),rs(472,`td`)(473,`div`,13),RC(474,` false `),Fu()()(),rs(475,`tr`)(476,`td`),RC(477,`suiCentered`),Fu(),rs(478,`td`),RC(479,` Set whether the columns should be centered `),Fu(),rs(480,`td`)(481,`div`,12),RC(482,` boolean `),Fu()(),rs(483,`td`)(484,`div`,13),RC(485,` false `),Fu()()(),rs(486,`tr`)(487,`td`),RC(488,`suiStretched`),Fu(),rs(489,`td`),RC(490,` Set whether columns should stretch to take up the entire row height `),Fu(),rs(491,`td`)(492,`div`,12),RC(493,` boolean `),Fu()(),rs(494,`td`)(495,`div`,13),RC(496,` false `),Fu()()(),rs(497,`tr`)(498,`td`),RC(499,`suiDoubling`),Fu(),rs(500,`td`),RC(501,` Set whether column widths should double for each device jump `),Fu(),rs(502,`td`)(503,`div`,12),RC(504,` boolean `),Fu()(),rs(505,`td`)(506,`div`,13),RC(507,` false `),Fu()()()()(),rs(508,`h2`,2),RC(509,`suiGridColumn`),Fu(),rs(510,`h4`,4),RC(511,`Properties`),Fu(),rs(512,`table`,10)(513,`thead`)(514,`tr`)(515,`th`),RC(516,`Property`),Fu(),rs(517,`th`),RC(518,`Description`),Fu(),rs(519,`th`),RC(520,`Type`),Fu(),rs(521,`th`),RC(522,`Default`),Fu()()(),rs(523,`tbody`)(524,`tr`)(525,`td`),RC(526,`suiWidth`),Fu(),rs(527,`td`),RC(528,` Set the width of the column. Allowed values are `),rs(529,`span`,11),RC(530,`'one'`),Fu(),RC(531,` through `),rs(532,`span`,11),RC(533,`'sixteen'`),Fu(),RC(534,` | `),rs(535,`span`,11),RC(536,`null`),Fu()(),rs(537,`td`)(538,`div`,12),RC(539,` string `),Fu()(),rs(540,`td`)(541,`div`,13),RC(542,` null `),Fu()()(),rs(543,`tr`)(544,`td`),RC(545,`suiMobileWidth`),Fu(),rs(546,`td`),RC(547,` Set the width of the column on mobile devices. Allowed values are `),rs(548,`span`,11),RC(549,`'one'`),Fu(),RC(550,` through `),rs(551,`span`,11),RC(552,`'sixteen'`),Fu(),RC(553,` | `),rs(554,`span`,11),RC(555,`null`),Fu()(),rs(556,`td`)(557,`div`,12),RC(558,` string `),Fu()(),rs(559,`td`)(560,`div`,13),RC(561,` null `),Fu()()(),rs(562,`tr`)(563,`td`),RC(564,`suiTabletWidth`),Fu(),rs(565,`td`),RC(566,` Set the width of the column on tablets. Allowed values are `),rs(567,`span`,11),RC(568,`'one'`),Fu(),RC(569,` through `),rs(570,`span`,11),RC(571,`'sixteen'`),Fu(),RC(572,` | `),rs(573,`span`,11),RC(574,`null`),Fu()(),rs(575,`td`)(576,`div`,12),RC(577,` string `),Fu()(),rs(578,`td`)(579,`div`,13),RC(580,` null `),Fu()()(),rs(581,`tr`)(582,`td`),RC(583,`suiComputerWidth`),Fu(),rs(584,`td`),RC(585,` Set the width of the column on computers. Allowed values are `),rs(586,`span`,11),RC(587,`'one'`),Fu(),RC(588,` through `),rs(589,`span`,11),RC(590,`'sixteen'`),Fu(),RC(591,` | `),rs(592,`span`,11),RC(593,`null`),Fu()(),rs(594,`td`)(595,`div`,12),RC(596,` string `),Fu()(),rs(597,`td`)(598,`div`,13),RC(599,` null `),Fu()()(),rs(600,`tr`)(601,`td`),RC(602,`suiLargeScreenWidth`),Fu(),rs(603,`td`),RC(604,` Set the width of the column on large screens. Allowed values are `),rs(605,`span`,11),RC(606,`'one'`),Fu(),RC(607,` through `),rs(608,`span`,11),RC(609,`'sixteen'`),Fu(),RC(610,` | `),rs(611,`span`,11),RC(612,`null`),Fu()(),rs(613,`td`)(614,`div`,12),RC(615,` string `),Fu()(),rs(616,`td`)(617,`div`,13),RC(618,` null `),Fu()()(),rs(619,`tr`)(620,`td`),RC(621,`suiWidescreenWidth`),Fu(),rs(622,`td`),RC(623,` Set the width of the column on widescreens. Allowed values are `),rs(624,`span`,11),RC(625,`'one'`),Fu(),RC(626,` through `),rs(627,`span`,11),RC(628,`'sixteen'`),Fu(),RC(629,` | `),rs(630,`span`,11),RC(631,`null`),Fu()(),rs(632,`td`)(633,`div`,12),RC(634,` string `),Fu()(),rs(635,`td`)(636,`div`,13),RC(637,` null `),Fu()()(),rs(638,`tr`)(639,`td`),RC(640,`suiFloated`),Fu(),rs(641,`td`),RC(642,` Float the column to the edge of the row. Allowed values are `),rs(643,`span`,11),RC(644,`'left floated'`),Fu(),RC(645,` | `),rs(646,`span`,11),RC(647,`'right floated'`),Fu(),RC(648,` | `),rs(649,`span`,11),RC(650,`null`),Fu()(),rs(651,`td`)(652,`div`,12),RC(653,` string `),Fu()(),rs(654,`td`)(655,`div`,13),RC(656,` null `),Fu()()(),rs(657,`tr`)(658,`td`),RC(659,`suiAlignment`),Fu(),rs(660,`td`),RC(661,` Set the text (or vertical) alignment of the column. Allowed values are `),rs(662,`span`,11),RC(663,`'left aligned'`),Fu(),RC(664,` | `),rs(665,`span`,11),RC(666,`'center aligned'`),Fu(),RC(667,` | `),rs(668,`span`,11),RC(669,`'right aligned'`),Fu(),RC(670,` | `),rs(671,`span`,11),RC(672,`'justified'`),Fu(),RC(673,` | `),rs(674,`span`,11),RC(675,`'top aligned'`),Fu(),RC(676,` | `),rs(677,`span`,11),RC(678,`'middle aligned'`),Fu(),RC(679,` | `),rs(680,`span`,11),RC(681,`'bottom aligned'`),Fu(),RC(682,` | `),rs(683,`span`,11),RC(684,`null`),Fu()(),rs(685,`td`)(686,`div`,12),RC(687,` string `),Fu()(),rs(688,`td`)(689,`div`,13),RC(690,` null `),Fu()()(),rs(691,`tr`)(692,`td`),RC(693,`suiVerticalAlignment`),Fu(),rs(694,`td`),RC(695,` Set the vertical alignment of the column. Allowed values are `),rs(696,`span`,11),RC(697,`'top aligned'`),Fu(),RC(698,` | `),rs(699,`span`,11),RC(700,`'middle aligned'`),Fu(),RC(701,` | `),rs(702,`span`,11),RC(703,`'bottom aligned'`),Fu(),RC(704,` | `),rs(705,`span`,11),RC(706,`null`),Fu()(),rs(707,`td`)(708,`div`,12),RC(709,` string `),Fu()(),rs(710,`td`)(711,`div`,13),RC(712,` null `),Fu()()(),rs(713,`tr`)(714,`td`),RC(715,`suiColour`),Fu(),rs(716,`td`),RC(717,` Set the background colour of the column. Allowed values are `),rs(718,`span`,11),RC(719,`'red'`),Fu(),RC(720,` | `),rs(721,`span`,11),RC(722,`'orange'`),Fu(),RC(723,` | `),rs(724,`span`,11),RC(725,`'yellow'`),Fu(),RC(726,` | `),rs(727,`span`,11),RC(728,`'olive'`),Fu(),RC(729,` | `),rs(730,`span`,11),RC(731,`'green'`),Fu(),RC(732,` | `),rs(733,`span`,11),RC(734,`'teal'`),Fu(),RC(735,` | `),rs(736,`span`,11),RC(737,`'blue'`),Fu(),RC(738,` | `),rs(739,`span`,11),RC(740,`'violet'`),Fu(),RC(741,` | `),rs(742,`span`,11),RC(743,`'purple'`),Fu(),RC(744,` | `),rs(745,`span`,11),RC(746,`'pink'`),Fu(),RC(747,` | `),rs(748,`span`,11),RC(749,`'brown'`),Fu(),RC(750,` | `),rs(751,`span`,11),RC(752,`'grey'`),Fu(),RC(753,` | `),rs(754,`span`,11),RC(755,`'black'`),Fu(),RC(756,` | `),rs(757,`span`,11),RC(758,`null`),Fu()(),rs(759,`td`)(760,`div`,12),RC(761,` string `),Fu()(),rs(762,`td`)(763,`div`,13),RC(764,` null `),Fu()()(),rs(765,`tr`)(766,`td`),RC(767,`suiDeviceVisibility`),Fu(),rs(768,`td`),RC(769,` Only show the column on specific devices. Allowed values are `),rs(770,`span`,11),RC(771,`'mobile only'`),Fu(),RC(772,` | `),rs(773,`span`,11),RC(774,`'tablet only'`),Fu(),RC(775,` | `),rs(776,`span`,11),RC(777,`'computer only'`),Fu(),RC(778,` | `),rs(779,`span`,11),RC(780,`'large screen only'`),Fu(),RC(781,` | `),rs(782,`span`,11),RC(783,`'widescreen only'`),Fu(),RC(784,` | `),rs(785,`span`,11),RC(786,`'tablet mobile only'`),Fu(),RC(787,` | `),rs(788,`span`,11),RC(789,`null`),Fu()(),rs(790,`td`)(791,`div`,12),RC(792,` string `),Fu()(),rs(793,`td`)(794,`div`,13),RC(795,` null `),Fu()()(),rs(796,`tr`)(797,`td`),RC(798,`suiStretched`),Fu(),rs(799,`td`),RC(800,` Set whether the column contents should stretch to the column height `),Fu(),rs(801,`td`)(802,`div`,12),RC(803,` boolean `),Fu()(),rs(804,`td`)(805,`div`,13),RC(806,` false `),Fu()()()()()())}var fn=(()=>{class n{constructor(a){this.snippetGrid=Di,this.snippetDivided=Mi,this.snippetVerticallyDivided=_i,this.snippetCelled=wi,this.snippetInternallyCelled=Ti,this.snippetRows=Ii,this.snippetColumns=Ai,this.snippetFloated=ki,this.snippetColumnWidth=Bi,this.snippetColumnCount=Gi,this.snippetEqualWidth=Ni,this.snippetStretched=Wi,this.snippetPadded=Ri,this.snippetRelaxed=Pi,this.snippetColored=zi,this.snippetCentered=Ji,this.snippetTextAlignment=Li,this.snippetVerticalAlignment=Hi,this.snippetDoubling=Vi,this.snippetStackable=qi,this.snippetReversed=Oi,this.snippetDeviceVisibility=Ui,this.snippetResponsiveWidth=ji,a.setTitle(`Grid | Ngx Semantic`)}static{this.ɵfac=function(l){return new(l||n)(Ce(tV))}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-grid`]],standalone:!1,decls:3,vars:2,consts:[[`header`,`Grid`,`subHeader`,`A grid is used to harmonize negative space in a layout`,`semanticUrl`,`https://semantic-ui.com/collections/grid.html`],[4,`docPageContent`],[`sui-header`,``,`suiDividing`,``],[3,`templateCode`],[`sui-header`,``],[`sui-message`,``,`suiState`,`info`],[`docDemo`,``],[`sui-label`,``,`suiColour`,`teal`,`suiSize`,`tiny`],[`sui-message`,``,`suiState`,`warning`],[1,`grid-demo`],[`sui-table`,``,`suiCelled`,``,`suiDefinition`,``],[`sui-label`,``],[`sui-label`,``,`suiColour`,`teal`],[`sui-label`,``,`suiColour`,`grey`]],template:function(l,d){l&1&&(rs(0,`doc-page`,0),Lh(1,ko,219,23,`div`,1)(2,Bo,807,0,`div`,1),Fu()),l&2&&(HD(),Bh(`docPageContent`,`definition`),HD(),Bh(`docPageContent`,`api`))},dependencies:[wr,vr,Ri$1,Oi$2,Ys$1,li$1,U$1,fi$2,Yi,Xi,$i,Ki,Qi,Zi,en,tn,nn,an,ln,dn,rn,mn,on,sn,cn,pn,un,vn,xn,Sn,hn],styles:[`[_nghost-%COMP%]     .grid-demo .ui.grid:not(.divided):not(.celled):not(.padded)>.column:not(.row), [_nghost-%COMP%]     .grid-demo .ui.grid:not(.divided):not(.celled):not(.padded)>.row>.column{box-shadow:inset 0 0 0 1px #2224261a}[_nghost-%COMP%]     .grid-demo .ui.grid+.ui.grid, [_nghost-%COMP%]     .grid-demo .ui.grid+p{margin-top:1.5rem}`],changeDetection:1})}}return n})();var En=`<div sui-menu>
  <div suiMenuItem suiHeader>Our Company</div>
  <a suiMenuItem>About Us</a>
  <a suiMenuItem>Jobs</a>
  <a suiMenuItem>Locations</a>
</div>
`;var gn=`<div sui-menu
     suiWidth="three">
  <a suiMenuItem
     [suiActive]="activeItem === 'home'"
     (click)="select('home')">
    Home
  </a>
  <a suiMenuItem
     [suiActive]="activeItem === 'messages'"
     (click)="select('messages')">
    Messages
  </a>
  <a suiMenuItem
     [suiActive]="activeItem === 'friends'"
     (click)="select('friends')">
    Friends
  </a>
</div>
`;var bn=`import { Component } from '@angular/core';

@Component({
  selector: 'app-menu-example',
  templateUrl: './menu-example.component.html'
})
export class MenuExampleComponent {
  activeItem = 'home';

  select(item: string): void {
    this.activeItem = item;
  }
}
`;var yn=`<div sui-menu
     suiSecondary>
  <a suiMenuItem
     [suiActive]="activeItem === 'home'"
     (click)="select('home')">
    Home
  </a>
  <a suiMenuItem
     [suiActive]="activeItem === 'messages'"
     (click)="select('messages')">
    Messages
  </a>
  <a suiMenuItem
     [suiActive]="activeItem === 'friends'"
     (click)="select('friends')">
    Friends
  </a>
  <div suiSubMenu
       suiRight>
    <div suiMenuItem>
      <div sui-input
           suiIcon="icon">
        <input type="text" placeholder="Search...">
        <i sui-icon suiIconType="search link"></i>
      </div>
    </div>
    <a suiMenuItem>Logout</a>
  </div>
</div>
`;var Cn=`import { Component } from '@angular/core';

@Component({
  selector: 'app-menu-example',
  templateUrl: './menu-example.component.html'
})
export class MenuExampleComponent {
  activeItem = 'home';

  select(item: string): void {
    this.activeItem = item;
  }
}
`;var Fn=`<div sui-menu
     suiPointing>
  <a suiMenuItem
     [suiActive]="activeItem === 'home'"
     (click)="select('home')">
    Home
  </a>
  <a suiMenuItem
     [suiActive]="activeItem === 'messages'"
     (click)="select('messages')">
    Messages
  </a>
  <a suiMenuItem
     [suiActive]="activeItem === 'friends'"
     (click)="select('friends')">
    Friends
  </a>
  <div suiSubMenu
       suiRight>
    <div suiMenuItem>
      <div sui-input
           suiIcon="icon"
           suiTransparent>
        <input type="text" placeholder="Search...">
        <i sui-icon suiIconType="search link"></i>
      </div>
    </div>
  </div>
</div>
<div sui-segment>
  <doc-wireframe type="paragraph"></doc-wireframe>
</div>
`;var Dn=`import { Component } from '@angular/core';

@Component({
  selector: 'app-menu-example',
  templateUrl: './menu-example.component.html'
})
export class MenuExampleComponent {
  activeItem = 'home';

  select(item: string): void {
    this.activeItem = item;
  }
}
`;var Mn=`<div sui-menu
     suiSecondary
     suiPointing>
  <a suiMenuItem
     [suiActive]="activeItem === 'home'"
     (click)="select('home')">
    Home
  </a>
  <a suiMenuItem
     [suiActive]="activeItem === 'messages'"
     (click)="select('messages')">
    Messages
  </a>
  <a suiMenuItem
     [suiActive]="activeItem === 'friends'"
     (click)="select('friends')">
    Friends
  </a>
  <div suiSubMenu
       suiRight>
    <a suiMenuItem>Logout</a>
  </div>
</div>
<div sui-segment>
  <doc-wireframe type="paragraph"></doc-wireframe>
</div>
`;var _n=`import { Component } from '@angular/core';

@Component({
  selector: 'app-menu-example',
  templateUrl: './menu-example.component.html'
})
export class MenuExampleComponent {
  activeItem = 'home';

  select(item: string): void {
    this.activeItem = item;
  }
}
`;var wn=`<div sui-menu
     suiTabular>
  <a suiMenuItem
     [suiActive]="activeItem === 'bio'"
     (click)="select('bio')">
    Bio
  </a>
  <a suiMenuItem
     [suiActive]="activeItem === 'photos'"
     (click)="select('photos')">
    Photos
  </a>
</div>
`;var Tn=`import { Component } from '@angular/core';

@Component({
  selector: 'app-menu-example',
  templateUrl: './menu-example.component.html'
})
export class MenuExampleComponent {
  activeItem = 'home';

  select(item: string): void {
    this.activeItem = item;
  }
}
`;var In=`<div sui-menu
     suiTabular
     suiAttached="top">
  <a suiMenuItem
     [suiActive]="activeItem === 'bio'"
     (click)="select('bio')">
    Bio
  </a>
  <a suiMenuItem
     [suiActive]="activeItem === 'photos'"
     (click)="select('photos')">
    Photos
  </a>
  <div suiSubMenu
       suiRight>
    <div suiMenuItem>
      <div sui-input
           suiIcon="icon"
           suiTransparent>
        <input type="text" placeholder="Search users...">
        <i sui-icon suiIconType="search link"></i>
      </div>
    </div>
  </div>
</div>
<div sui-segment
     suiAttached="bottom attached">
  <doc-wireframe type="paragraph"></doc-wireframe>
</div>
`;var An=`import { Component } from '@angular/core';

@Component({
  selector: 'app-menu-example',
  templateUrl: './menu-example.component.html'
})
export class MenuExampleComponent {
  activeItem = 'home';

  select(item: string): void {
    this.activeItem = item;
  }
}
`;var kn=`<div sui-menu
     suiText>
  <div suiMenuItem suiHeader>Sort By</div>
  <a suiMenuItem
     [suiActive]="activeItem === 'closest'"
     (click)="select('closest')">
    Closest
  </a>
  <a suiMenuItem
     [suiActive]="activeItem === 'most-comments'"
     (click)="select('most-comments')">
    Most Comments
  </a>
  <a suiMenuItem
     [suiActive]="activeItem === 'most-popular'"
     (click)="select('most-popular')">
    Most Popular
  </a>
</div>
`;var Bn=`import { Component } from '@angular/core';

@Component({
  selector: 'app-menu-example',
  templateUrl: './menu-example.component.html'
})
export class MenuExampleComponent {
  activeItem = 'home';

  select(item: string): void {
    this.activeItem = item;
  }
}
`;var Gn=`<div sui-menu
     suiVertical>
  <a suiMenuItem
     suiActive
     suiColour="teal">
    Inbox
    <div sui-label
         suiColour="teal"
         suiPointing="left">1</div>
  </a>
  <a suiMenuItem>
    Spam
    <div sui-label>51</div>
  </a>
  <a suiMenuItem>
    Updates
    <div sui-label>1</div>
  </a>
  <div suiMenuItem>
    <div sui-input
         suiIcon="icon"
         suiTransparent>
      <input type="text" placeholder="Search mail...">
      <i sui-icon suiIconType="search"></i>
    </div>
  </div>
</div>
`;var Nn=`<div sui-menu
     suiVertical
     suiSecondary>
  <a suiMenuItem
     [suiActive]="activeItem === 'account'"
     (click)="select('account')">
    Account
  </a>
  <a suiMenuItem
     [suiActive]="activeItem === 'settings'"
     (click)="select('settings')">
    Settings
  </a>
  <a suiMenuItem
     [suiActive]="activeItem === 'display-options'"
     (click)="select('display-options')">
    Display Options
  </a>
</div>
<div sui-menu
     suiVertical
     suiPointing>
  <a suiMenuItem
     [suiActive]="activeItem === 'home'"
     (click)="select('home')">
    Home
  </a>
  <a suiMenuItem
     [suiActive]="activeItem === 'messages'"
     (click)="select('messages')">
    Messages
  </a>
  <a suiMenuItem
     [suiActive]="activeItem === 'friends'"
     (click)="select('friends')">
    Friends
  </a>
</div>
`;var Wn=`import { Component } from '@angular/core';

@Component({
  selector: 'app-menu-example',
  templateUrl: './menu-example.component.html'
})
export class MenuExampleComponent {
  activeItem = 'home';

  select(item: string): void {
    this.activeItem = item;
  }
}
`;var Rn=`<div sui-menu
     suiPagination>
  <a suiMenuItem suiActive>1</a>
  <div suiMenuItem disabled>...</div>
  <a suiMenuItem>10</a>
  <a suiMenuItem>11</a>
  <a suiMenuItem>12</a>
</div>
`;var Pn=`<div sui-menu>
  <div suiMenuItem suiHeader>Our Company</div>
  <a suiMenuItem>About Us</a>
  <a suiMenuItem>Jobs</a>
</div>
<div sui-menu
     suiVertical>
  <div suiMenuItem>
    <div suiMenuHeader>Products</div>
    <div suiSubMenu>
      <a suiMenuItem>Enterprise</a>
      <a suiMenuItem>Consumer</a>
    </div>
  </div>
  <div suiMenuItem>
    <div suiMenuHeader>Hosting</div>
    <div suiSubMenu>
      <a suiMenuItem>Shared</a>
      <a suiMenuItem>Dedicated</a>
    </div>
  </div>
</div>
`;var zn=`<div sui-menu
     suiVertical>
  <div suiMenuItem>
    <h4 sui-header>Promotions</h4>
    <p>Check out our new promotions</p>
  </div>
  <div suiMenuItem>
    <h4 sui-header>Coupons</h4>
    <p>Check out our collection of coupons</p>
  </div>
</div>
`;var Jn=`<div sui-menu>
  <div suiMenuItem>
    <div sui-input
         suiIcon="icon">
      <input type="text" placeholder="Search...">
      <i sui-icon suiIconType="search"></i>
    </div>
  </div>
  <div suiSubMenu
       suiRight>
    <div suiMenuItem>
      <div sui-input
           suiAction="action">
        <input type="text" placeholder="Navigate to...">
        <div sui-button suiColour="blue">Go</div>
      </div>
    </div>
  </div>
</div>
`;var Ln=`<div sui-menu>
  <div suiMenuItem>
    <div sui-button suiEmphasis="primary">Sign up</div>
  </div>
  <div suiMenuItem>
    <div sui-button>Log-in</div>
  </div>
</div>
`;var Hn=`<div sui-menu
     suiVertical>
  <a suiMenuItem href="https://www.google.com" target="_blank">Visit Google</a>
  <div suiMenuItem suiLink>Link via class</div>
  <div suiMenuItem>Not a link</div>
</div>
`;var Vn=`<div sui-menu>
  <a suiMenuItem>Home</a>
  <sui-dropdown suiMenuItem>
    <span class="text">More</span>
    <i sui-icon suiIconType="dropdown"></i>
    <div suiDropdownMenu>
      <div suiDropdownMenuItem>Edit Profile</div>
      <div suiDropdownMenuItem>Choose Language</div>
      <div suiDropdownMenuItem>Account Settings</div>
    </div>
  </sui-dropdown>
</div>
`;var qn=`<div sui-menu>
  <a suiMenuItem>Browse</a>
  <a suiMenuItem>Submit</a>
  <div suiSubMenu
       suiRight>
    <a suiMenuItem>Sign Up</a>
    <a suiMenuItem>Help</a>
  </div>
</div>
`;var On=`<div sui-menu
     suiCompact>
  <a suiMenuItem>A link</a>
  <div suiMenuItem suiLink>div Link</div>
</div>
`;var Un=`<div sui-menu
     suiCompact>
  <a suiMenuItem suiActive>Link</a>
</div>
`;var jn=`<div sui-menu
     suiCompact>
  <div suiMenuItem disabled>Link</div>
</div>
`;var Yn=`<div sui-menu
     suiStackable>
  <div suiMenuItem>
    <img src="assets/images/logo.png">
  </div>
  <a suiMenuItem>Features</a>
  <a suiMenuItem>Testimonials</a>
  <a suiMenuItem>Sign-in</a>
</div>
`;var Xn=`<div sui-menu
     suiInverted>
  <a suiMenuItem
     [suiActive]="activeItem === 'home'"
     (click)="select('home')">
    Home
  </a>
  <a suiMenuItem
     [suiActive]="activeItem === 'messages'"
     (click)="select('messages')">
    Messages
  </a>
  <a suiMenuItem
     [suiActive]="activeItem === 'friends'"
     (click)="select('friends')">
    Friends
  </a>
</div>
<div sui-menu
     suiInverted
     suiVertical>
  <a suiMenuItem
     [suiActive]="activeItem === 'home'"
     (click)="select('home')">
    Home
  </a>
  <a suiMenuItem
     [suiActive]="activeItem === 'messages'"
     (click)="select('messages')">
    Messages
  </a>
  <a suiMenuItem
     [suiActive]="activeItem === 'friends'"
     (click)="select('friends')">
    Friends
  </a>
</div>
`;var $n=`import { Component } from '@angular/core';

@Component({
  selector: 'app-menu-example',
  templateUrl: './menu-example.component.html'
})
export class MenuExampleComponent {
  activeItem = 'home';

  select(item: string): void {
    this.activeItem = item;
  }
}
`;var Kn=`<div sui-menu
     suiWidth="thirteen">
  <a suiMenuItem
     suiColour="red"
     [suiActive]="activeItem === 'red'"
     (click)="select('red')">Red</a>
  <a suiMenuItem
     suiColour="orange"
     [suiActive]="activeItem === 'orange'"
     (click)="select('orange')">Orange</a>
  <a suiMenuItem
     suiColour="yellow"
     [suiActive]="activeItem === 'yellow'"
     (click)="select('yellow')">Yellow</a>
  <a suiMenuItem
     suiColour="olive"
     [suiActive]="activeItem === 'olive'"
     (click)="select('olive')">Olive</a>
  <a suiMenuItem
     suiColour="green"
     [suiActive]="activeItem === 'green'"
     (click)="select('green')">Green</a>
  <a suiMenuItem
     suiColour="teal"
     [suiActive]="activeItem === 'teal'"
     (click)="select('teal')">Teal</a>
  <a suiMenuItem
     suiColour="blue"
     [suiActive]="activeItem === 'blue'"
     (click)="select('blue')">Blue</a>
  <a suiMenuItem
     suiColour="violet"
     [suiActive]="activeItem === 'violet'"
     (click)="select('violet')">Violet</a>
  <a suiMenuItem
     suiColour="purple"
     [suiActive]="activeItem === 'purple'"
     (click)="select('purple')">Purple</a>
  <a suiMenuItem
     suiColour="pink"
     [suiActive]="activeItem === 'pink'"
     (click)="select('pink')">Pink</a>
  <a suiMenuItem
     suiColour="brown"
     [suiActive]="activeItem === 'brown'"
     (click)="select('brown')">Brown</a>
  <a suiMenuItem
     suiColour="grey"
     [suiActive]="activeItem === 'grey'"
     (click)="select('grey')">Grey</a>
  <a suiMenuItem
     suiColour="black"
     [suiActive]="activeItem === 'black'"
     (click)="select('black')">Black</a>
</div>
`;var Qn=`import { Component } from '@angular/core';

@Component({
  selector: 'app-menu-example',
  templateUrl: './menu-example.component.html'
})
export class MenuExampleComponent {
  activeItem = 'home';

  select(item: string): void {
    this.activeItem = item;
  }
}
`;var Zn=`<div sui-menu
     suiColour="blue"
     suiWidth="three">
  <a suiMenuItem
     [suiActive]="activeItem === 'home'"
     (click)="select('home')">
    Home
  </a>
  <a suiMenuItem
     [suiActive]="activeItem === 'messages'"
     (click)="select('messages')">
    Messages
  </a>
  <a suiMenuItem
     [suiActive]="activeItem === 'friends'"
     (click)="select('friends')">
    Friends
  </a>
</div>
<div sui-menu
     suiColour="teal"
     suiInverted
     suiWidth="three">
  <a suiMenuItem
     [suiActive]="activeItem === 'home'"
     (click)="select('home')">
    Home
  </a>
  <a suiMenuItem
     [suiActive]="activeItem === 'messages'"
     (click)="select('messages')">
    Messages
  </a>
  <a suiMenuItem
     [suiActive]="activeItem === 'friends'"
     (click)="select('friends')">
    Friends
  </a>
</div>
`;var ea=`import { Component } from '@angular/core';

@Component({
  selector: 'app-menu-example',
  templateUrl: './menu-example.component.html'
})
export class MenuExampleComponent {
  activeItem = 'home';

  select(item: string): void {
    this.activeItem = item;
  }
}
`;var ta=`<div sui-menu
     suiIcon="icon">
  <a suiMenuItem><i sui-icon suiIconType="gamepad"></i></a>
  <a suiMenuItem><i sui-icon suiIconType="video camera"></i></a>
  <a suiMenuItem><i sui-icon suiIconType="video play"></i></a>
</div>
<div sui-menu
     suiIcon="icon"
     suiVertical
     suiCompact>
  <a suiMenuItem><i sui-icon suiIconType="gamepad"></i></a>
  <a suiMenuItem><i sui-icon suiIconType="video camera"></i></a>
  <a suiMenuItem><i sui-icon suiIconType="video play"></i></a>
</div>
`;var ia=`<div sui-menu
     suiIcon="labeled icon">
  <a suiMenuItem><i sui-icon suiIconType="gamepad"></i>Games</a>
  <a suiMenuItem><i sui-icon suiIconType="video camera"></i>Channels</a>
  <a suiMenuItem><i sui-icon suiIconType="video play"></i>Videos</a>
</div>
`;var na=`<div sui-menu
     suiVertical
     suiFluid>
  <a suiMenuItem>Run</a>
  <a suiMenuItem>Walk</a>
  <a suiMenuItem>Bike</a>
</div>
`;var aa=`<div sui-menu
     suiCompact
     suiIcon="labeled icon">
  <a suiMenuItem><i sui-icon suiIconType="gamepad"></i>Games</a>
  <a suiMenuItem><i sui-icon suiIconType="video camera"></i>Channels</a>
</div>
`;var la=`<div sui-menu
     suiWidth="three">
  <a suiMenuItem>Buy</a>
  <a suiMenuItem>Sell</a>
  <a suiMenuItem>Rent</a>
</div>
`;var da=`<div sui-menu
     suiAttached="top">
  <div suiMenuItem>Top attached</div>
</div>
<div sui-segment
     suiAttached="attached">
  <doc-wireframe type="paragraph"></doc-wireframe>
</div>
<div sui-menu
     suiAttached="attached">
  <div suiMenuItem>Attached</div>
</div>
<div sui-segment
     suiAttached="attached">
  <doc-wireframe type="short-paragraph"></doc-wireframe>
</div>
<div sui-menu
     suiAttached="bottom">
  <div suiMenuItem>Bottom attached</div>
</div>
`;var ra=`<div sui-menu
     suiSize="mini"
     suiCompact>
  <a suiMenuItem suiActive>Mini</a>
  <a suiMenuItem>Messages</a>
</div>
<div sui-menu
     suiSize="tiny"
     suiCompact>
  <a suiMenuItem suiActive>Tiny</a>
  <a suiMenuItem>Messages</a>
</div>
<div sui-menu
     suiSize="small"
     suiCompact>
  <a suiMenuItem suiActive>Small</a>
  <a suiMenuItem>Messages</a>
</div>
<div sui-menu
     suiSize="large"
     suiCompact>
  <a suiMenuItem suiActive>Large</a>
  <a suiMenuItem>Messages</a>
</div>
<div sui-menu
     suiSize="huge"
     suiCompact>
  <a suiMenuItem suiActive>Huge</a>
  <a suiMenuItem>Messages</a>
</div>
<div sui-menu
     suiSize="massive"
     suiCompact>
  <a suiMenuItem suiActive>Massive</a>
  <a suiMenuItem>Messages</a>
</div>
`;var ma=`<div sui-menu>
  <a suiMenuItem suiFitted="fitted">No padding whatsoever</a>
  <a suiMenuItem suiFitted="horizontally fitted">No horizontal padding</a>
  <a suiMenuItem suiFitted="vertically fitted">No vertical padding</a>
</div>
`;var oa=`<div sui-menu
     suiBorderless
     suiWidth="five">
  <a suiMenuItem>1</a>
  <a suiMenuItem>2</a>
  <a suiMenuItem>3</a>
  <a suiMenuItem>4</a>
  <a suiMenuItem>5</a>
</div>
`;var C=class{constructor(){this.activeItem=`home`}select(s){this.activeItem=s}};var sa=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-menu-example`]],standalone:!1,features:[uo$1],decls:9,vars:0,consts:[[`sui-menu`,``],[`suiMenuItem`,``,`suiHeader`,``],[`suiMenuItem`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1),RC(2,`Our Company`),Fu(),rs(3,`a`,2),RC(4,`About Us`),Fu(),rs(5,`a`,2),RC(6,`Jobs`),Fu(),rs(7,`a`,2),RC(8,`Locations`),Fu()())},dependencies:[Ft$1,Tt$1],encapsulation:2,changeDetection:1})}}return n})();var ca=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-menu-evenly-example`]],standalone:!1,features:[uo$1],decls:7,vars:3,consts:[[`sui-menu`,``,`suiWidth`,`three`],[`suiMenuItem`,``,3,`click`,`suiActive`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),Wh(`click`,function(){return d.select(`home`)}),RC(2,` Home `),Fu(),rs(3,`a`,1),Wh(`click`,function(){return d.select(`messages`)}),RC(4,` Messages `),Fu(),rs(5,`a`,1),Wh(`click`,function(){return d.select(`friends`)}),RC(6,` Friends `),Fu()()),l&2&&(HD(),Bh(`suiActive`,d.activeItem===`home`),HD(2),Bh(`suiActive`,d.activeItem===`messages`),HD(2),Bh(`suiActive`,d.activeItem===`friends`))},dependencies:[Ft$1,Tt$1],encapsulation:2,changeDetection:1})}}return n})();var pa=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-secondary-example`]],standalone:!1,features:[uo$1],decls:14,vars:3,consts:[[`sui-menu`,``,`suiSecondary`,``],[`suiMenuItem`,``,3,`click`,`suiActive`],[`suiSubMenu`,``,`suiRight`,``],[`suiMenuItem`,``],[`sui-input`,``,`suiIcon`,`icon`],[`type`,`text`,`placeholder`,`Search...`],[`sui-icon`,``,`suiIconType`,`search link`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),Wh(`click`,function(){return d.select(`home`)}),RC(2,` Home `),Fu(),rs(3,`a`,1),Wh(`click`,function(){return d.select(`messages`)}),RC(4,` Messages `),Fu(),rs(5,`a`,1),Wh(`click`,function(){return d.select(`friends`)}),RC(6,` Friends `),Fu(),rs(7,`div`,2)(8,`div`,3)(9,`div`,4),Hh(10,`input`,5)(11,`i`,6),Fu()(),rs(12,`a`,3),RC(13,`Logout`),Fu()()()),l&2&&(HD(),Bh(`suiActive`,d.activeItem===`home`),HD(2),Bh(`suiActive`,d.activeItem===`messages`),HD(2),Bh(`suiActive`,d.activeItem===`friends`))},dependencies:[we,Ft$1,Tt$1,ln$1,Ee],encapsulation:2,changeDetection:1})}}return n})();var ua=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-pointing-example`]],standalone:!1,features:[uo$1],decls:14,vars:3,consts:[[`sui-menu`,``,`suiPointing`,``],[`suiMenuItem`,``,3,`click`,`suiActive`],[`suiSubMenu`,``,`suiRight`,``],[`suiMenuItem`,``],[`sui-input`,``,`suiIcon`,`icon`,`suiTransparent`,``],[`type`,`text`,`placeholder`,`Search...`],[`sui-icon`,``,`suiIconType`,`search link`],[`sui-segment`,``],[`type`,`paragraph`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),Wh(`click`,function(){return d.select(`home`)}),RC(2,` Home `),Fu(),rs(3,`a`,1),Wh(`click`,function(){return d.select(`messages`)}),RC(4,` Messages `),Fu(),rs(5,`a`,1),Wh(`click`,function(){return d.select(`friends`)}),RC(6,` Friends `),Fu(),rs(7,`div`,2)(8,`div`,3)(9,`div`,4),Hh(10,`input`,5)(11,`i`,6),Fu()()()(),rs(12,`div`,7),Hh(13,`doc-wireframe`,8),Fu()),l&2&&(HD(),Bh(`suiActive`,d.activeItem===`home`),HD(2),Bh(`suiActive`,d.activeItem===`messages`),HD(2),Bh(`suiActive`,d.activeItem===`friends`))},dependencies:[Dr,we,ze$1,Ft$1,Tt$1,ln$1,Ee],encapsulation:2,changeDetection:1})}}return n})();var va=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-secondary-pointing-example`]],standalone:!1,features:[uo$1],decls:12,vars:3,consts:[[`sui-menu`,``,`suiSecondary`,``,`suiPointing`,``],[`suiMenuItem`,``,3,`click`,`suiActive`],[`suiSubMenu`,``,`suiRight`,``],[`suiMenuItem`,``],[`sui-segment`,``],[`type`,`paragraph`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),Wh(`click`,function(){return d.select(`home`)}),RC(2,` Home `),Fu(),rs(3,`a`,1),Wh(`click`,function(){return d.select(`messages`)}),RC(4,` Messages `),Fu(),rs(5,`a`,1),Wh(`click`,function(){return d.select(`friends`)}),RC(6,` Friends `),Fu(),rs(7,`div`,2)(8,`a`,3),RC(9,`Logout`),Fu()()(),rs(10,`div`,4),Hh(11,`doc-wireframe`,5),Fu()),l&2&&(HD(),Bh(`suiActive`,d.activeItem===`home`),HD(2),Bh(`suiActive`,d.activeItem===`messages`),HD(2),Bh(`suiActive`,d.activeItem===`friends`))},dependencies:[Dr,ze$1,Ft$1,Tt$1,ln$1],encapsulation:2,changeDetection:1})}}return n})();var xa=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-tabular-example`]],standalone:!1,features:[uo$1],decls:5,vars:2,consts:[[`sui-menu`,``,`suiTabular`,``],[`suiMenuItem`,``,3,`click`,`suiActive`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),Wh(`click`,function(){return d.select(`bio`)}),RC(2,` Bio `),Fu(),rs(3,`a`,1),Wh(`click`,function(){return d.select(`photos`)}),RC(4,` Photos `),Fu()()),l&2&&(HD(),Bh(`suiActive`,d.activeItem===`bio`),HD(2),Bh(`suiActive`,d.activeItem===`photos`))},dependencies:[Ft$1,Tt$1],encapsulation:2,changeDetection:1})}}return n})();var Sa=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-tabular-attached-example`]],standalone:!1,features:[uo$1],decls:12,vars:2,consts:[[`sui-menu`,``,`suiTabular`,``,`suiAttached`,`top`],[`suiMenuItem`,``,3,`click`,`suiActive`],[`suiSubMenu`,``,`suiRight`,``],[`suiMenuItem`,``],[`sui-input`,``,`suiIcon`,`icon`,`suiTransparent`,``],[`type`,`text`,`placeholder`,`Search users...`],[`sui-icon`,``,`suiIconType`,`search link`],[`sui-segment`,``,`suiAttached`,`bottom attached`],[`type`,`paragraph`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),Wh(`click`,function(){return d.select(`bio`)}),RC(2,` Bio `),Fu(),rs(3,`a`,1),Wh(`click`,function(){return d.select(`photos`)}),RC(4,` Photos `),Fu(),rs(5,`div`,2)(6,`div`,3)(7,`div`,4),Hh(8,`input`,5)(9,`i`,6),Fu()()()(),rs(10,`div`,7),Hh(11,`doc-wireframe`,8),Fu()),l&2&&(HD(),Bh(`suiActive`,d.activeItem===`bio`),HD(2),Bh(`suiActive`,d.activeItem===`photos`))},dependencies:[Dr,we,ze$1,Ft$1,Tt$1,ln$1,Ee],encapsulation:2,changeDetection:1})}}return n})();var ha=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-text-example`]],standalone:!1,features:[uo$1],decls:9,vars:3,consts:[[`sui-menu`,``,`suiText`,``],[`suiMenuItem`,``,`suiHeader`,``],[`suiMenuItem`,``,3,`click`,`suiActive`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1),RC(2,`Sort By`),Fu(),rs(3,`a`,2),Wh(`click`,function(){return d.select(`closest`)}),RC(4,` Closest `),Fu(),rs(5,`a`,2),Wh(`click`,function(){return d.select(`most-comments`)}),RC(6,` Most Comments `),Fu(),rs(7,`a`,2),Wh(`click`,function(){return d.select(`most-popular`)}),RC(8,` Most Popular `),Fu()()),l&2&&(HD(3),Bh(`suiActive`,d.activeItem===`closest`),HD(2),Bh(`suiActive`,d.activeItem===`most-comments`),HD(2),Bh(`suiActive`,d.activeItem===`most-popular`))},dependencies:[Ft$1,Tt$1],encapsulation:2,changeDetection:1})}}return n})();var fa=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-vertical-example`]],standalone:!1,features:[uo$1],decls:17,vars:0,consts:[[`sui-menu`,``,`suiVertical`,``],[`suiMenuItem`,``,`suiActive`,``,`suiColour`,`teal`],[`sui-label`,``,`suiColour`,`teal`,`suiPointing`,`left`],[`suiMenuItem`,``],[`sui-label`,``],[`sui-input`,``,`suiIcon`,`icon`,`suiTransparent`,``],[`type`,`text`,`placeholder`,`Search mail...`],[`sui-icon`,``,`suiIconType`,`search`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),RC(2,` Inbox `),rs(3,`div`,2),RC(4,`1`),Fu()(),rs(5,`a`,3),RC(6,` Spam `),rs(7,`div`,4),RC(8,`51`),Fu()(),rs(9,`a`,3),RC(10,` Updates `),rs(11,`div`,4),RC(12,`1`),Fu()(),rs(13,`div`,3)(14,`div`,5),Hh(15,`input`,6)(16,`i`,7),Fu()()())},dependencies:[we,fi$2,Ft$1,Tt$1,Ee],encapsulation:2,changeDetection:1})}}return n})();var Ea=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-vertical-secondary-example`]],standalone:!1,features:[uo$1],decls:14,vars:6,consts:[[`sui-menu`,``,`suiVertical`,``,`suiSecondary`,``],[`suiMenuItem`,``,3,`click`,`suiActive`],[`sui-menu`,``,`suiVertical`,``,`suiPointing`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),Wh(`click`,function(){return d.select(`account`)}),RC(2,` Account `),Fu(),rs(3,`a`,1),Wh(`click`,function(){return d.select(`settings`)}),RC(4,` Settings `),Fu(),rs(5,`a`,1),Wh(`click`,function(){return d.select(`display-options`)}),RC(6,` Display Options `),Fu()(),rs(7,`div`,2)(8,`a`,1),Wh(`click`,function(){return d.select(`home`)}),RC(9,` Home `),Fu(),rs(10,`a`,1),Wh(`click`,function(){return d.select(`messages`)}),RC(11,` Messages `),Fu(),rs(12,`a`,1),Wh(`click`,function(){return d.select(`friends`)}),RC(13,` Friends `),Fu()()),l&2&&(HD(),Bh(`suiActive`,d.activeItem===`account`),HD(2),Bh(`suiActive`,d.activeItem===`settings`),HD(2),Bh(`suiActive`,d.activeItem===`display-options`),HD(3),Bh(`suiActive`,d.activeItem===`home`),HD(2),Bh(`suiActive`,d.activeItem===`messages`),HD(2),Bh(`suiActive`,d.activeItem===`friends`))},dependencies:[Ft$1,Tt$1],encapsulation:2,changeDetection:1})}}return n})();var ga=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-pagination-example`]],standalone:!1,features:[uo$1],decls:11,vars:0,consts:[[`sui-menu`,``,`suiPagination`,``],[`suiMenuItem`,``,`suiActive`,``],[`suiMenuItem`,``,`disabled`,``],[`suiMenuItem`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),RC(2,`1`),Fu(),rs(3,`div`,2),RC(4,`...`),Fu(),rs(5,`a`,3),RC(6,`10`),Fu(),rs(7,`a`,3),RC(8,`11`),Fu(),rs(9,`a`,3),RC(10,`12`),Fu()())},dependencies:[Ft$1,Tt$1],encapsulation:2,changeDetection:1})}}return n})();var ba=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-header-example`]],standalone:!1,features:[uo$1],decls:24,vars:0,consts:[[`sui-menu`,``],[`suiMenuItem`,``,`suiHeader`,``],[`suiMenuItem`,``],[`sui-menu`,``,`suiVertical`,``],[`suiMenuHeader`,``],[`suiSubMenu`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1),RC(2,`Our Company`),Fu(),rs(3,`a`,2),RC(4,`About Us`),Fu(),rs(5,`a`,2),RC(6,`Jobs`),Fu()(),rs(7,`div`,3)(8,`div`,2)(9,`div`,4),RC(10,`Products`),Fu(),rs(11,`div`,5)(12,`a`,2),RC(13,`Enterprise`),Fu(),rs(14,`a`,2),RC(15,`Consumer`),Fu()()(),rs(16,`div`,2)(17,`div`,4),RC(18,`Hosting`),Fu(),rs(19,`div`,5)(20,`a`,2),RC(21,`Shared`),Fu(),rs(22,`a`,2),RC(23,`Dedicated`),Fu()()()())},dependencies:[Ft$1,Tt$1,ln$1,cn$1],encapsulation:2,changeDetection:1})}}return n})();var ya=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-text-content-example`]],standalone:!1,features:[uo$1],decls:11,vars:0,consts:[[`sui-menu`,``,`suiVertical`,``],[`suiMenuItem`,``],[`sui-header`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`h4`,2),RC(3,`Promotions`),Fu(),rs(4,`p`),RC(5,`Check out our new promotions`),Fu()(),rs(6,`div`,1)(7,`h4`,2),RC(8,`Coupons`),Fu(),rs(9,`p`),RC(10,`Check out our collection of coupons`),Fu()()())},dependencies:[Ys$1,Ft$1,Tt$1],encapsulation:2,changeDetection:1})}}return n})();var Ca=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-input-example`]],standalone:!1,features:[uo$1],decls:11,vars:0,consts:[[`sui-menu`,``],[`suiMenuItem`,``],[`sui-input`,``,`suiIcon`,`icon`],[`type`,`text`,`placeholder`,`Search...`],[`sui-icon`,``,`suiIconType`,`search`],[`suiSubMenu`,``,`suiRight`,``],[`sui-input`,``,`suiAction`,`action`],[`type`,`text`,`placeholder`,`Navigate to...`],[`sui-button`,``,`suiColour`,`blue`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2),Hh(3,`input`,3)(4,`i`,4),Fu()(),rs(5,`div`,5)(6,`div`,1)(7,`div`,6),Hh(8,`input`,7),rs(9,`div`,8),RC(10,`Go`),Fu()()()()())},dependencies:[we,Ii$1,Ft$1,Tt$1,ln$1,Ee],encapsulation:2,changeDetection:1})}}return n})();var Fa=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-button-example`]],standalone:!1,features:[uo$1],decls:7,vars:0,consts:[[`sui-menu`,``],[`suiMenuItem`,``],[`sui-button`,``,`suiEmphasis`,`primary`],[`sui-button`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1)(2,`div`,2),RC(3,`Sign up`),Fu()(),rs(4,`div`,1)(5,`div`,3),RC(6,`Log-in`),Fu()()())},dependencies:[Ii$1,Ft$1,Tt$1],encapsulation:2,changeDetection:1})}}return n})();var Da=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-link-item-example`]],standalone:!1,features:[uo$1],decls:7,vars:0,consts:[[`sui-menu`,``,`suiVertical`,``],[`suiMenuItem`,``,`href`,`https://www.google.com`,`target`,`_blank`],[`suiMenuItem`,``,`suiLink`,``],[`suiMenuItem`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),RC(2,`Visit Google`),Fu(),rs(3,`div`,2),RC(4,`Link via class`),Fu(),rs(5,`div`,3),RC(6,`Not a link`),Fu()())},dependencies:[Ft$1,Tt$1],encapsulation:2,changeDetection:1})}}return n})();var Ma=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-dropdown-item-example`]],standalone:!1,features:[uo$1],decls:14,vars:0,consts:[[`sui-menu`,``],[`suiMenuItem`,``],[1,`text`],[`sui-icon`,``,`suiIconType`,`dropdown`],[`suiDropdownMenu`,``],[`suiDropdownMenuItem`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),RC(2,`Home`),Fu(),rs(3,`sui-dropdown`,1)(4,`span`,2),RC(5,`More`),Fu(),Hh(6,`i`,3),rs(7,`div`,4)(8,`div`,5),RC(9,`Edit Profile`),Fu(),rs(10,`div`,5),RC(11,`Choose Language`),Fu(),rs(12,`div`,5),RC(13,`Account Settings`),Fu()()()())},dependencies:[we,Ft$1,Tt$1,qe,me,ze],encapsulation:2,changeDetection:1})}}return n})();var _a=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-sub-menu-example`]],standalone:!1,features:[uo$1],decls:10,vars:0,consts:[[`sui-menu`,``],[`suiMenuItem`,``],[`suiSubMenu`,``,`suiRight`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),RC(2,`Browse`),Fu(),rs(3,`a`,1),RC(4,`Submit`),Fu(),rs(5,`div`,2)(6,`a`,1),RC(7,`Sign Up`),Fu(),rs(8,`a`,1),RC(9,`Help`),Fu()()())},dependencies:[Ft$1,Tt$1,ln$1],encapsulation:2,changeDetection:1})}}return n})();var wa=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-hover-example`]],standalone:!1,features:[uo$1],decls:5,vars:0,consts:[[`sui-menu`,``,`suiCompact`,``],[`suiMenuItem`,``],[`suiMenuItem`,``,`suiLink`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),RC(2,`A link`),Fu(),rs(3,`div`,2),RC(4,`div Link`),Fu()())},dependencies:[Ft$1,Tt$1],encapsulation:2,changeDetection:1})}}return n})();var Ta=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-active-example`]],standalone:!1,features:[uo$1],decls:3,vars:0,consts:[[`sui-menu`,``,`suiCompact`,``],[`suiMenuItem`,``,`suiActive`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),RC(2,`Link`),Fu()())},dependencies:[Ft$1,Tt$1],encapsulation:2,changeDetection:1})}}return n})();var Ia=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-disabled-example`]],standalone:!1,features:[uo$1],decls:3,vars:0,consts:[[`sui-menu`,``,`suiCompact`,``],[`suiMenuItem`,``,`disabled`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1),RC(2,`Link`),Fu()())},dependencies:[Ft$1,Tt$1],encapsulation:2,changeDetection:1})}}return n})();var Aa=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-stackable-example`]],standalone:!1,features:[uo$1],decls:9,vars:0,consts:[[`sui-menu`,``,`suiStackable`,``],[`suiMenuItem`,``],[`src`,`assets/images/logo.png`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1),Hh(2,`img`,2),Fu(),rs(3,`a`,1),RC(4,`Features`),Fu(),rs(5,`a`,1),RC(6,`Testimonials`),Fu(),rs(7,`a`,1),RC(8,`Sign-in`),Fu()())},dependencies:[Ft$1,Tt$1],encapsulation:2,changeDetection:1})}}return n})();var ka=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-inverted-example`]],standalone:!1,features:[uo$1],decls:14,vars:6,consts:[[`sui-menu`,``,`suiInverted`,``],[`suiMenuItem`,``,3,`click`,`suiActive`],[`sui-menu`,``,`suiInverted`,``,`suiVertical`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),Wh(`click`,function(){return d.select(`home`)}),RC(2,` Home `),Fu(),rs(3,`a`,1),Wh(`click`,function(){return d.select(`messages`)}),RC(4,` Messages `),Fu(),rs(5,`a`,1),Wh(`click`,function(){return d.select(`friends`)}),RC(6,` Friends `),Fu()(),rs(7,`div`,2)(8,`a`,1),Wh(`click`,function(){return d.select(`home`)}),RC(9,` Home `),Fu(),rs(10,`a`,1),Wh(`click`,function(){return d.select(`messages`)}),RC(11,` Messages `),Fu(),rs(12,`a`,1),Wh(`click`,function(){return d.select(`friends`)}),RC(13,` Friends `),Fu()()),l&2&&(HD(),Bh(`suiActive`,d.activeItem===`home`),HD(2),Bh(`suiActive`,d.activeItem===`messages`),HD(2),Bh(`suiActive`,d.activeItem===`friends`),HD(3),Bh(`suiActive`,d.activeItem===`home`),HD(2),Bh(`suiActive`,d.activeItem===`messages`),HD(2),Bh(`suiActive`,d.activeItem===`friends`))},dependencies:[Ft$1,Tt$1],encapsulation:2,changeDetection:1})}}return n})();var Ba=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-colored-example`]],standalone:!1,features:[uo$1],decls:27,vars:13,consts:[[`sui-menu`,``,`suiWidth`,`thirteen`],[`suiMenuItem`,``,`suiColour`,`red`,3,`click`,`suiActive`],[`suiMenuItem`,``,`suiColour`,`orange`,3,`click`,`suiActive`],[`suiMenuItem`,``,`suiColour`,`yellow`,3,`click`,`suiActive`],[`suiMenuItem`,``,`suiColour`,`olive`,3,`click`,`suiActive`],[`suiMenuItem`,``,`suiColour`,`green`,3,`click`,`suiActive`],[`suiMenuItem`,``,`suiColour`,`teal`,3,`click`,`suiActive`],[`suiMenuItem`,``,`suiColour`,`blue`,3,`click`,`suiActive`],[`suiMenuItem`,``,`suiColour`,`violet`,3,`click`,`suiActive`],[`suiMenuItem`,``,`suiColour`,`purple`,3,`click`,`suiActive`],[`suiMenuItem`,``,`suiColour`,`pink`,3,`click`,`suiActive`],[`suiMenuItem`,``,`suiColour`,`brown`,3,`click`,`suiActive`],[`suiMenuItem`,``,`suiColour`,`grey`,3,`click`,`suiActive`],[`suiMenuItem`,``,`suiColour`,`black`,3,`click`,`suiActive`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),Wh(`click`,function(){return d.select(`red`)}),RC(2,`Red`),Fu(),rs(3,`a`,2),Wh(`click`,function(){return d.select(`orange`)}),RC(4,`Orange`),Fu(),rs(5,`a`,3),Wh(`click`,function(){return d.select(`yellow`)}),RC(6,`Yellow`),Fu(),rs(7,`a`,4),Wh(`click`,function(){return d.select(`olive`)}),RC(8,`Olive`),Fu(),rs(9,`a`,5),Wh(`click`,function(){return d.select(`green`)}),RC(10,`Green`),Fu(),rs(11,`a`,6),Wh(`click`,function(){return d.select(`teal`)}),RC(12,`Teal`),Fu(),rs(13,`a`,7),Wh(`click`,function(){return d.select(`blue`)}),RC(14,`Blue`),Fu(),rs(15,`a`,8),Wh(`click`,function(){return d.select(`violet`)}),RC(16,`Violet`),Fu(),rs(17,`a`,9),Wh(`click`,function(){return d.select(`purple`)}),RC(18,`Purple`),Fu(),rs(19,`a`,10),Wh(`click`,function(){return d.select(`pink`)}),RC(20,`Pink`),Fu(),rs(21,`a`,11),Wh(`click`,function(){return d.select(`brown`)}),RC(22,`Brown`),Fu(),rs(23,`a`,12),Wh(`click`,function(){return d.select(`grey`)}),RC(24,`Grey`),Fu(),rs(25,`a`,13),Wh(`click`,function(){return d.select(`black`)}),RC(26,`Black`),Fu()()),l&2&&(HD(),Bh(`suiActive`,d.activeItem===`red`),HD(2),Bh(`suiActive`,d.activeItem===`orange`),HD(2),Bh(`suiActive`,d.activeItem===`yellow`),HD(2),Bh(`suiActive`,d.activeItem===`olive`),HD(2),Bh(`suiActive`,d.activeItem===`green`),HD(2),Bh(`suiActive`,d.activeItem===`teal`),HD(2),Bh(`suiActive`,d.activeItem===`blue`),HD(2),Bh(`suiActive`,d.activeItem===`violet`),HD(2),Bh(`suiActive`,d.activeItem===`purple`),HD(2),Bh(`suiActive`,d.activeItem===`pink`),HD(2),Bh(`suiActive`,d.activeItem===`brown`),HD(2),Bh(`suiActive`,d.activeItem===`grey`),HD(2),Bh(`suiActive`,d.activeItem===`black`))},dependencies:[Ft$1,Tt$1],encapsulation:2,changeDetection:1})}}return n})();var Ga=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-colored-menu-example`]],standalone:!1,features:[uo$1],decls:14,vars:6,consts:[[`sui-menu`,``,`suiColour`,`blue`,`suiWidth`,`three`],[`suiMenuItem`,``,3,`click`,`suiActive`],[`sui-menu`,``,`suiColour`,`teal`,`suiInverted`,``,`suiWidth`,`three`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),Wh(`click`,function(){return d.select(`home`)}),RC(2,` Home `),Fu(),rs(3,`a`,1),Wh(`click`,function(){return d.select(`messages`)}),RC(4,` Messages `),Fu(),rs(5,`a`,1),Wh(`click`,function(){return d.select(`friends`)}),RC(6,` Friends `),Fu()(),rs(7,`div`,2)(8,`a`,1),Wh(`click`,function(){return d.select(`home`)}),RC(9,` Home `),Fu(),rs(10,`a`,1),Wh(`click`,function(){return d.select(`messages`)}),RC(11,` Messages `),Fu(),rs(12,`a`,1),Wh(`click`,function(){return d.select(`friends`)}),RC(13,` Friends `),Fu()()),l&2&&(HD(),Bh(`suiActive`,d.activeItem===`home`),HD(2),Bh(`suiActive`,d.activeItem===`messages`),HD(2),Bh(`suiActive`,d.activeItem===`friends`),HD(3),Bh(`suiActive`,d.activeItem===`home`),HD(2),Bh(`suiActive`,d.activeItem===`messages`),HD(2),Bh(`suiActive`,d.activeItem===`friends`))},dependencies:[Ft$1,Tt$1],encapsulation:2,changeDetection:1})}}return n})();var Na=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-icons-example`]],standalone:!1,features:[uo$1],decls:14,vars:0,consts:[[`sui-menu`,``,`suiIcon`,`icon`],[`suiMenuItem`,``],[`sui-icon`,``,`suiIconType`,`gamepad`],[`sui-icon`,``,`suiIconType`,`video camera`],[`sui-icon`,``,`suiIconType`,`video play`],[`sui-menu`,``,`suiIcon`,`icon`,`suiVertical`,``,`suiCompact`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),Hh(2,`i`,2),Fu(),rs(3,`a`,1),Hh(4,`i`,3),Fu(),rs(5,`a`,1),Hh(6,`i`,4),Fu()(),rs(7,`div`,5)(8,`a`,1),Hh(9,`i`,2),Fu(),rs(10,`a`,1),Hh(11,`i`,3),Fu(),rs(12,`a`,1),Hh(13,`i`,4),Fu()())},dependencies:[we,Ft$1,Tt$1],encapsulation:2,changeDetection:1})}}return n})();var Wa=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-labeled-icon-example`]],standalone:!1,features:[uo$1],decls:10,vars:0,consts:[[`sui-menu`,``,`suiIcon`,`labeled icon`],[`suiMenuItem`,``],[`sui-icon`,``,`suiIconType`,`gamepad`],[`sui-icon`,``,`suiIconType`,`video camera`],[`sui-icon`,``,`suiIconType`,`video play`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),Hh(2,`i`,2),RC(3,`Games`),Fu(),rs(4,`a`,1),Hh(5,`i`,3),RC(6,`Channels`),Fu(),rs(7,`a`,1),Hh(8,`i`,4),RC(9,`Videos`),Fu()())},dependencies:[we,Ft$1,Tt$1],encapsulation:2,changeDetection:1})}}return n})();var Ra=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-fluid-example`]],standalone:!1,features:[uo$1],decls:7,vars:0,consts:[[`sui-menu`,``,`suiVertical`,``,`suiFluid`,``],[`suiMenuItem`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),RC(2,`Run`),Fu(),rs(3,`a`,1),RC(4,`Walk`),Fu(),rs(5,`a`,1),RC(6,`Bike`),Fu()())},dependencies:[Ft$1,Tt$1],encapsulation:2,changeDetection:1})}}return n})();var Pa=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-compact-example`]],standalone:!1,features:[uo$1],decls:7,vars:0,consts:[[`sui-menu`,``,`suiCompact`,``,`suiIcon`,`labeled icon`],[`suiMenuItem`,``],[`sui-icon`,``,`suiIconType`,`gamepad`],[`sui-icon`,``,`suiIconType`,`video camera`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),Hh(2,`i`,2),RC(3,`Games`),Fu(),rs(4,`a`,1),Hh(5,`i`,3),RC(6,`Channels`),Fu()())},dependencies:[we,Ft$1,Tt$1],encapsulation:2,changeDetection:1})}}return n})();var za=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-evenly-divided-example`]],standalone:!1,features:[uo$1],decls:7,vars:0,consts:[[`sui-menu`,``,`suiWidth`,`three`],[`suiMenuItem`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),RC(2,`Buy`),Fu(),rs(3,`a`,1),RC(4,`Sell`),Fu(),rs(5,`a`,1),RC(6,`Rent`),Fu()())},dependencies:[Ft$1,Tt$1],encapsulation:2,changeDetection:1})}}return n})();var Ja=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-attached-example`]],standalone:!1,features:[uo$1],decls:13,vars:0,consts:[[`sui-menu`,``,`suiAttached`,`top`],[`suiMenuItem`,``],[`sui-segment`,``,`suiAttached`,`attached`],[`type`,`paragraph`],[`sui-menu`,``,`suiAttached`,`attached`],[`type`,`short-paragraph`],[`sui-menu`,``,`suiAttached`,`bottom`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1),RC(2,`Top attached`),Fu()(),rs(3,`div`,2),Hh(4,`doc-wireframe`,3),Fu(),rs(5,`div`,4)(6,`div`,1),RC(7,`Attached`),Fu()(),rs(8,`div`,2),Hh(9,`doc-wireframe`,5),Fu(),rs(10,`div`,6)(11,`div`,1),RC(12,`Bottom attached`),Fu()())},dependencies:[Dr,ze$1,Ft$1,Tt$1],encapsulation:2,changeDetection:1})}}return n})();var La=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-size-example`]],standalone:!1,features:[uo$1],decls:30,vars:0,consts:[[`sui-menu`,``,`suiSize`,`mini`,`suiCompact`,``],[`suiMenuItem`,``,`suiActive`,``],[`suiMenuItem`,``],[`sui-menu`,``,`suiSize`,`tiny`,`suiCompact`,``],[`sui-menu`,``,`suiSize`,`small`,`suiCompact`,``],[`sui-menu`,``,`suiSize`,`large`,`suiCompact`,``],[`sui-menu`,``,`suiSize`,`huge`,`suiCompact`,``],[`sui-menu`,``,`suiSize`,`massive`,`suiCompact`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),RC(2,`Mini`),Fu(),rs(3,`a`,2),RC(4,`Messages`),Fu()(),rs(5,`div`,3)(6,`a`,1),RC(7,`Tiny`),Fu(),rs(8,`a`,2),RC(9,`Messages`),Fu()(),rs(10,`div`,4)(11,`a`,1),RC(12,`Small`),Fu(),rs(13,`a`,2),RC(14,`Messages`),Fu()(),rs(15,`div`,5)(16,`a`,1),RC(17,`Large`),Fu(),rs(18,`a`,2),RC(19,`Messages`),Fu()(),rs(20,`div`,6)(21,`a`,1),RC(22,`Huge`),Fu(),rs(23,`a`,2),RC(24,`Messages`),Fu()(),rs(25,`div`,7)(26,`a`,1),RC(27,`Massive`),Fu(),rs(28,`a`,2),RC(29,`Messages`),Fu()())},dependencies:[Ft$1,Tt$1],encapsulation:2,changeDetection:1})}}return n})();var Ha=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-fitted-example`]],standalone:!1,features:[uo$1],decls:7,vars:0,consts:[[`sui-menu`,``],[`suiMenuItem`,``,`suiFitted`,`fitted`],[`suiMenuItem`,``,`suiFitted`,`horizontally fitted`],[`suiMenuItem`,``,`suiFitted`,`vertically fitted`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),RC(2,`No padding whatsoever`),Fu(),rs(3,`a`,2),RC(4,`No horizontal padding`),Fu(),rs(5,`a`,3),RC(6,`No vertical padding`),Fu()())},dependencies:[Ft$1,Tt$1],encapsulation:2,changeDetection:1})}}return n})();var Va=(()=>{class n extends C{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu-borderless-example`]],standalone:!1,features:[uo$1],decls:11,vars:0,consts:[[`sui-menu`,``,`suiBorderless`,``,`suiWidth`,`five`],[`suiMenuItem`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),RC(2,`1`),Fu(),rs(3,`a`,1),RC(4,`2`),Fu(),rs(5,`a`,1),RC(6,`3`),Fu(),rs(7,`a`,1),RC(8,`4`),Fu(),rs(9,`a`,1),RC(10,`5`),Fu()())},dependencies:[Ft$1,Tt$1],encapsulation:2,changeDetection:1})}}return n})();function _s(n,s){n&1&&Hh(0,`doc-menu-menu-example`)}function ws(n,s){n&1&&Hh(0,`doc-menu-menu-evenly-example`)}function Ts(n,s){n&1&&Hh(0,`doc-menu-secondary-example`)}function Is(n,s){n&1&&Hh(0,`doc-menu-pointing-example`)}function As(n,s){n&1&&Hh(0,`doc-menu-secondary-pointing-example`)}function ks(n,s){n&1&&Hh(0,`doc-menu-tabular-example`)}function Bs(n,s){n&1&&Hh(0,`doc-menu-tabular-attached-example`)}function Gs(n,s){n&1&&Hh(0,`doc-menu-text-example`)}function Ns(n,s){n&1&&Hh(0,`doc-menu-vertical-example`)}function Ws(n,s){n&1&&Hh(0,`doc-menu-vertical-secondary-example`)}function Rs(n,s){n&1&&Hh(0,`doc-menu-pagination-example`)}function Ps(n,s){n&1&&Hh(0,`doc-menu-header-example`)}function zs(n,s){n&1&&Hh(0,`doc-menu-text-content-example`)}function Js(n,s){n&1&&Hh(0,`doc-menu-input-example`)}function Ls(n,s){n&1&&Hh(0,`doc-menu-button-example`)}function Hs(n,s){n&1&&Hh(0,`doc-menu-link-item-example`)}function Vs(n,s){n&1&&Hh(0,`doc-menu-dropdown-item-example`)}function qs(n,s){n&1&&Hh(0,`doc-menu-sub-menu-example`)}function Os(n,s){n&1&&Hh(0,`doc-menu-hover-example`)}function Us(n,s){n&1&&Hh(0,`doc-menu-active-example`)}function js(n,s){n&1&&Hh(0,`doc-menu-disabled-example`)}function Ys(n,s){n&1&&Hh(0,`doc-menu-stackable-example`)}function Xs(n,s){n&1&&Hh(0,`doc-menu-inverted-example`)}function $s(n,s){n&1&&Hh(0,`doc-menu-colored-example`)}function Ks(n,s){n&1&&Hh(0,`doc-menu-colored-menu-example`)}function Qs(n,s){n&1&&Hh(0,`doc-menu-icons-example`)}function Zs(n,s){n&1&&Hh(0,`doc-menu-labeled-icon-example`)}function e0(n,s){n&1&&Hh(0,`doc-menu-fluid-example`)}function t0(n,s){n&1&&Hh(0,`doc-menu-compact-example`)}function i0(n,s){n&1&&Hh(0,`doc-menu-evenly-divided-example`)}function n0(n,s){n&1&&Hh(0,`doc-menu-attached-example`)}function a0(n,s){n&1&&Hh(0,`doc-menu-size-example`)}function l0(n,s){n&1&&Hh(0,`doc-menu-fitted-example`)}function d0(n,s){n&1&&Hh(0,`doc-menu-borderless-example`)}function r0(n,s){if(n&1&&(rs(0,`div`)(1,`h2`,2),RC(2,`Types`),Fu(),rs(3,`doc-code-sample`,3)(4,`h3`,4),RC(5,`Menu`),Fu(),rs(6,`p`),RC(7,`A menu`),Fu(),Lh(8,_s,1,0,`ng-template`,5),Fu(),rs(9,`doc-code-sample`,6)(10,`p`),RC(11,`A menu can have its items divided evenly`),Fu(),Lh(12,ws,1,0,`ng-template`,5),Fu(),rs(13,`doc-code-sample`,6)(14,`h3`,4),RC(15,`Secondary Menu`),Fu(),rs(16,`p`),RC(17,`A menu can adjust its appearance to de-emphasize its contents`),Fu(),Lh(18,Ts,1,0,`ng-template`,5),Fu(),rs(19,`doc-code-sample`,6)(20,`h3`,4),RC(21,`Pointing`),Fu(),rs(22,`p`),RC(23,`A menu can point to show its relationship to nearby content`),Fu(),Lh(24,Is,1,0,`ng-template`,5),Fu(),rs(25,`doc-code-sample`,6)(26,`p`),RC(27,`A secondary menu can also point`),Fu(),Lh(28,As,1,0,`ng-template`,5),Fu(),rs(29,`doc-code-sample`,6)(30,`h3`,4),RC(31,`Tabular`),Fu(),rs(32,`p`),RC(33,`A menu can be formatted to show tabs of information`),Fu(),Lh(34,ks,1,0,`ng-template`,5),Fu(),rs(35,`doc-code-sample`,6)(36,`p`),RC(37,`A tabular menu can be attached to a segment`),Fu(),Lh(38,Bs,1,0,`ng-template`,5),Fu(),rs(39,`doc-code-sample`,6)(40,`h3`,4),RC(41,`Text`),Fu(),rs(42,`p`),RC(43,`A menu can be formatted for text content`),Fu(),Lh(44,Gs,1,0,`ng-template`,5),Fu(),rs(45,`doc-code-sample`,3)(46,`h3`,4),RC(47,`Vertical Menu`),Fu(),rs(48,`p`),RC(49,`A vertical menu displays elements vertically`),Fu(),Lh(50,Ns,1,0,`ng-template`,5),Fu(),rs(51,`doc-code-sample`,6)(52,`p`),RC(53,`Vertical menus can be secondary, pointing or text menus`),Fu(),Lh(54,Ws,1,0,`ng-template`,5),Fu(),rs(55,`doc-code-sample`,3)(56,`h3`,4),RC(57,`Pagination`),Fu(),rs(58,`p`),RC(59,`A pagination menu is specially formatted to present links to pages of content`),Fu(),Lh(60,Rs,1,0,`ng-template`,5),Fu(),Hh(61,`br`),rs(62,`h2`,2),RC(63,`Content`),Fu(),rs(64,`doc-code-sample`,3)(65,`h3`,4),RC(66,`Header`),Fu(),rs(67,`p`),RC(68,`A menu item may include a header or may itself be a header`),Fu(),rs(69,`div`,7),RC(70,` Use `),rs(71,`code`),RC(72,`suiHeader`),Fu(),RC(73,` on an item, or `),rs(74,`code`),RC(75,`suiMenuHeader`),Fu(),RC(76,` inside an item, to add a header. `),Fu(),Lh(77,Ps,1,0,`ng-template`,5),Fu(),rs(78,`doc-code-sample`,3)(79,`h3`,4),RC(80,`Text`),Fu(),rs(81,`p`),RC(82,`A vertical menu item can include any type of text content`),Fu(),Lh(83,zs,1,0,`ng-template`,5),Fu(),rs(84,`doc-code-sample`,3)(85,`h3`,4),RC(86,`Input`),Fu(),rs(87,`p`),RC(88,`A menu item can contain an input inside of it`),Fu(),Lh(89,Js,1,0,`ng-template`,5),Fu(),rs(90,`doc-code-sample`,3)(91,`h3`,4),RC(92,`Button`),Fu(),rs(93,`p`),RC(94,`A menu item can contain a button inside of it`),Fu(),Lh(95,Ls,1,0,`ng-template`,5),Fu(),rs(96,`doc-code-sample`,3)(97,`h3`,4),RC(98,`Link Item`),Fu(),rs(99,`p`),RC(100,`A menu may contain a link item, or an item formatted as if it is a link`),Fu(),Lh(101,Hs,1,0,`ng-template`,5),Fu(),rs(102,`doc-code-sample`,3)(103,`h3`,4),RC(104,`Dropdown Item`),Fu(),rs(105,`p`),RC(106,`An item may contain a nested menu in a dropdown`),Fu(),Lh(107,Vs,1,0,`ng-template`,5),Fu(),rs(108,`doc-code-sample`,3)(109,`h3`,4),RC(110,`Menu`),Fu(),rs(111,`p`),RC(112,`A menu may contain another menu group in the same level as menu items`),Fu(),rs(113,`div`,7),RC(114,` Use `),rs(115,`code`),RC(116,`suiSubMenu`),Fu(),RC(117,` with `),rs(118,`code`),RC(119,`suiRight`),Fu(),RC(120,` to float a group of items to the right of the menu. `),Fu(),Lh(121,qs,1,0,`ng-template`,5),Fu(),Hh(122,`br`),rs(123,`h2`,2),RC(124,`States`),Fu(),rs(125,`doc-code-sample`,3)(126,`h3`,4),RC(127,`Hover`),Fu(),rs(128,`p`),RC(129,`A menu item can be hovered`),Fu(),rs(130,`div`,7),RC(131,` Menu items are only hoverable if they are links, `),rs(132,`code`),RC(133,`<a>`),Fu(),RC(134,` or `),rs(135,`code`),RC(136,`suiLink`),Fu(),RC(137,`. `),Fu(),Lh(138,Os,1,0,`ng-template`,5),Fu(),rs(139,`doc-code-sample`,3)(140,`h3`,4),RC(141,`Active`),Fu(),rs(142,`p`),RC(143,`A menu item can be active`),Fu(),Lh(144,Us,1,0,`ng-template`,5),Fu(),rs(145,`doc-code-sample`,3)(146,`h3`,4),RC(147,`Disabled`),Fu(),rs(148,`p`),RC(149,`A menu item can be disabled`),Fu(),Lh(150,js,1,0,`ng-template`,5),Fu(),Hh(151,`br`),rs(152,`h2`,2),RC(153,`Variations`),Fu(),rs(154,`doc-code-sample`,3)(155,`h3`,4),RC(156,`Stackable`),Fu(),rs(157,`p`),RC(158,`A menu can stack at mobile resolutions`),Fu(),Lh(159,Ys,1,0,`ng-template`,5),Fu(),rs(160,`doc-code-sample`,6)(161,`h3`,4),RC(162,`Inverted`),Fu(),rs(163,`p`),RC(164,`A menu may have its colors inverted to show greater contrast`),Fu(),Lh(165,Xs,1,0,`ng-template`,5),Fu(),rs(166,`doc-code-sample`,6)(167,`h3`,4),RC(168,`Colored`),Fu(),rs(169,`p`),RC(170,`Additional colors can be specified`),Fu(),Lh(171,$s,1,0,`ng-template`,5),Fu(),rs(172,`doc-code-sample`,6)(173,`p`),RC(174,`A whole menu can also be coloured, or coloured and inverted`),Fu(),Lh(175,Ks,1,0,`ng-template`,5),Fu(),rs(176,`doc-code-sample`,3)(177,`h3`,4),RC(178,`Icons`),Fu(),rs(179,`p`),RC(180,`A menu may have just icons`),Fu(),Lh(181,Qs,1,0,`ng-template`,5),Fu(),rs(182,`doc-code-sample`,3)(183,`h3`,4),RC(184,`Labeled Icon`),Fu(),rs(185,`p`),RC(186,`A menu may have labeled icons`),Fu(),Lh(187,Zs,1,0,`ng-template`,5),Fu(),rs(188,`doc-code-sample`,3)(189,`h3`,4),RC(190,`Fluid`),Fu(),rs(191,`p`),RC(192,`A vertical menu may take the size of its container`),Fu(),rs(193,`div`,7),RC(194,` A horizontal menu will be fluid by default. `),Fu(),Lh(195,e0,1,0,`ng-template`,5),Fu(),rs(196,`doc-code-sample`,3)(197,`h3`,4),RC(198,`Compact`),Fu(),rs(199,`p`),RC(200,`A menu can take up only the space necessary to fit its content`),Fu(),Lh(201,t0,1,0,`ng-template`,5),Fu(),rs(202,`doc-code-sample`,3)(203,`h3`,4),RC(204,`Evenly Divided`),Fu(),rs(205,`p`),RC(206,`A menu can have its items divided evenly`),Fu(),Lh(207,i0,1,0,`ng-template`,5),Fu(),rs(208,`doc-code-sample`,3)(209,`h3`,4),RC(210,`Attached`),Fu(),rs(211,`p`),RC(212,`A menu may be attached to other content segments`),Fu(),Lh(213,n0,1,0,`ng-template`,5),Fu(),rs(214,`doc-code-sample`,3)(215,`h3`,4),RC(216,`Size`),Fu(),rs(217,`p`),RC(218,`A menu can vary in size`),Fu(),Lh(219,a0,1,0,`ng-template`,5),Fu(),rs(220,`doc-code-sample`,3)(221,`h3`,4),RC(222,`Fitted`),Fu(),rs(223,`p`),RC(224,`A menu item or menu can remove element padding, vertically or horizontally`),Fu(),Lh(225,l0,1,0,`ng-template`,5),Fu(),rs(226,`doc-code-sample`,3)(227,`h3`,4),RC(228,`Borderless`),Fu(),rs(229,`p`),RC(230,`A menu item or menu can have no borders`),Fu(),Lh(231,d0,1,0,`ng-template`,5),Fu()()),n&2){let a=tC();HD(3),Bh(`templateCode`,a.snippetMenu),HD(6),Bh(`templateCode`,a.snippetMenuEvenly)(`componentCode`,a.snippetMenuEvenlyTs),HD(4),Bh(`templateCode`,a.snippetSecondary)(`componentCode`,a.snippetSecondaryTs),HD(6),Bh(`templateCode`,a.snippetPointing)(`componentCode`,a.snippetPointingTs),HD(6),Bh(`templateCode`,a.snippetSecondaryPointing)(`componentCode`,a.snippetSecondaryPointingTs),HD(4),Bh(`templateCode`,a.snippetTabular)(`componentCode`,a.snippetTabularTs),HD(6),Bh(`templateCode`,a.snippetTabularAttached)(`componentCode`,a.snippetTabularAttachedTs),HD(4),Bh(`templateCode`,a.snippetText)(`componentCode`,a.snippetTextTs),HD(6),Bh(`templateCode`,a.snippetVertical),HD(6),Bh(`templateCode`,a.snippetVerticalSecondary)(`componentCode`,a.snippetVerticalSecondaryTs),HD(4),Bh(`templateCode`,a.snippetPagination),HD(9),Bh(`templateCode`,a.snippetHeader),HD(14),Bh(`templateCode`,a.snippetTextContent),HD(6),Bh(`templateCode`,a.snippetInput),HD(6),Bh(`templateCode`,a.snippetButton),HD(6),Bh(`templateCode`,a.snippetLinkItem),HD(6),Bh(`templateCode`,a.snippetDropdownItem),HD(6),Bh(`templateCode`,a.snippetSubMenu),HD(17),Bh(`templateCode`,a.snippetHover),HD(14),Bh(`templateCode`,a.snippetActive),HD(6),Bh(`templateCode`,a.snippetDisabled),HD(9),Bh(`templateCode`,a.snippetStackable),HD(6),Bh(`templateCode`,a.snippetInverted)(`componentCode`,a.snippetInvertedTs),HD(6),Bh(`templateCode`,a.snippetColored)(`componentCode`,a.snippetColoredTs),HD(6),Bh(`templateCode`,a.snippetColoredMenu)(`componentCode`,a.snippetColoredMenuTs),HD(4),Bh(`templateCode`,a.snippetIcons),HD(6),Bh(`templateCode`,a.snippetLabeledIcon),HD(6),Bh(`templateCode`,a.snippetFluid),HD(8),Bh(`templateCode`,a.snippetCompact),HD(6),Bh(`templateCode`,a.snippetEvenlyDivided),HD(6),Bh(`templateCode`,a.snippetAttached),HD(6),Bh(`templateCode`,a.snippetSize),HD(6),Bh(`templateCode`,a.snippetFitted),HD(6),Bh(`templateCode`,a.snippetBorderless)}}function m0(n,s){n&1&&(rs(0,`div`)(1,`h2`,2),RC(2,`sui-menu`),Fu(),rs(3,`h4`,4),RC(4,`Properties`),Fu(),rs(5,`table`,8)(6,`thead`)(7,`tr`)(8,`th`),RC(9,`Property`),Fu(),rs(10,`th`),RC(11,`Description`),Fu(),rs(12,`th`),RC(13,`Type`),Fu(),rs(14,`th`),RC(15,`Default`),Fu()()(),rs(16,`tbody`)(17,`tr`)(18,`td`),RC(19,` suiWidth `),Fu(),rs(20,`td`),RC(21,` Divide the menu into a number of evenly sized items. Allowed values are `),rs(22,`span`,9),RC(23,`'one'`),Fu(),RC(24,` through `),rs(25,`span`,9),RC(26,`'sixteen'`),Fu(),RC(27,` | `),rs(28,`span`,9),RC(29,`null`),Fu()(),rs(30,`td`)(31,`div`,10),RC(32,` string `),Fu()(),rs(33,`td`)(34,`div`,11),RC(35,` null `),Fu()()(),rs(36,`tr`)(37,`td`),RC(38,` suiColour `),Fu(),rs(39,`td`),RC(40,` Set the colour of the menu. Allowed values are `),rs(41,`span`,9),RC(42,`'red'`),Fu(),RC(43,` | `),rs(44,`span`,9),RC(45,`'orange'`),Fu(),RC(46,` | `),rs(47,`span`,9),RC(48,`'yellow'`),Fu(),RC(49,` | `),rs(50,`span`,9),RC(51,`'olive'`),Fu(),RC(52,` | `),rs(53,`span`,9),RC(54,`'green'`),Fu(),RC(55,` | `),rs(56,`span`,9),RC(57,`'teal'`),Fu(),RC(58,` | `),rs(59,`span`,9),RC(60,`'blue'`),Fu(),RC(61,` | `),rs(62,`span`,9),RC(63,`'violet'`),Fu(),RC(64,` | `),rs(65,`span`,9),RC(66,`'purple'`),Fu(),RC(67,` | `),rs(68,`span`,9),RC(69,`'pink'`),Fu(),RC(70,` | `),rs(71,`span`,9),RC(72,`'brown'`),Fu(),RC(73,` | `),rs(74,`span`,9),RC(75,`'grey'`),Fu(),RC(76,` | `),rs(77,`span`,9),RC(78,`'black'`),Fu(),RC(79,` | `),rs(80,`span`,9),RC(81,`null`),Fu()(),rs(82,`td`)(83,`div`,10),RC(84,` string `),Fu()(),rs(85,`td`)(86,`div`,11),RC(87,` null `),Fu()()(),rs(88,`tr`)(89,`td`),RC(90,` suiSize `),Fu(),rs(91,`td`),RC(92,` Set the size of the menu. Allowed values are `),rs(93,`span`,9),RC(94,`'mini'`),Fu(),RC(95,` | `),rs(96,`span`,9),RC(97,`'tiny'`),Fu(),RC(98,` | `),rs(99,`span`,9),RC(100,`'small'`),Fu(),RC(101,` | `),rs(102,`span`,9),RC(103,`'large'`),Fu(),RC(104,` | `),rs(105,`span`,9),RC(106,`'huge'`),Fu(),RC(107,` | `),rs(108,`span`,9),RC(109,`'massive'`),Fu(),RC(110,` | `),rs(111,`span`,9),RC(112,`null`),Fu()(),rs(113,`td`)(114,`div`,10),RC(115,` string `),Fu()(),rs(116,`td`)(117,`div`,11),RC(118,` null `),Fu()()(),rs(119,`tr`)(120,`td`),RC(121,` suiAttached `),Fu(),rs(122,`td`),RC(123,` Attach the menu to other content. Allowed values are `),rs(124,`span`,9),RC(125,`'top'`),Fu(),RC(126,` | `),rs(127,`span`,9),RC(128,`'bottom'`),Fu(),RC(129,` | `),rs(130,`span`,9),RC(131,`'attached'`),Fu(),RC(132,` | `),rs(133,`span`,9),RC(134,`null`),Fu()(),rs(135,`td`)(136,`div`,10),RC(137,` string `),Fu()(),rs(138,`td`)(139,`div`,11),RC(140,` null `),Fu()()(),rs(141,`tr`)(142,`td`),RC(143,` suiFixed `),Fu(),rs(144,`td`),RC(145,` Fix the menu to a side of the viewport. Allowed values are `),rs(146,`span`,9),RC(147,`'top'`),Fu(),RC(148,` | `),rs(149,`span`,9),RC(150,`'bottom'`),Fu(),RC(151,` | `),rs(152,`span`,9),RC(153,`'left'`),Fu(),RC(154,` | `),rs(155,`span`,9),RC(156,`'right'`),Fu(),RC(157,` | `),rs(158,`span`,9),RC(159,`null`),Fu()(),rs(160,`td`)(161,`div`,10),RC(162,` string `),Fu()(),rs(163,`td`)(164,`div`,11),RC(165,` null `),Fu()()(),rs(166,`tr`)(167,`td`),RC(168,` suiIcon `),Fu(),rs(169,`td`),RC(170,` Format the menu for icon items. Allowed values are `),rs(171,`span`,9),RC(172,`'icon'`),Fu(),RC(173,` | `),rs(174,`span`,9),RC(175,`'labeled icon'`),Fu(),RC(176,` | `),rs(177,`span`,9),RC(178,`null`),Fu()(),rs(179,`td`)(180,`div`,10),RC(181,` string `),Fu()(),rs(182,`td`)(183,`div`,11),RC(184,` null `),Fu()()(),rs(185,`tr`)(186,`td`),RC(187,` suiSecondary `),Fu(),rs(188,`td`),RC(189,` De-emphasize the contents of the menu `),Fu(),rs(190,`td`)(191,`div`,10),RC(192,` boolean `),Fu()(),rs(193,`td`)(194,`div`,11),RC(195,` false `),Fu()()(),rs(196,`tr`)(197,`td`),RC(198,` suiPointing `),Fu(),rs(199,`td`),RC(200,` Point to show the relationship to nearby content `),Fu(),rs(201,`td`)(202,`div`,10),RC(203,` boolean `),Fu()(),rs(204,`td`)(205,`div`,11),RC(206,` false `),Fu()()(),rs(207,`tr`)(208,`td`),RC(209,` suiTabular `),Fu(),rs(210,`td`),RC(211,` Format the menu as tabs `),Fu(),rs(212,`td`)(213,`div`,10),RC(214,` boolean `),Fu()(),rs(215,`td`)(216,`div`,11),RC(217,` false `),Fu()()(),rs(218,`tr`)(219,`td`),RC(220,` suiText `),Fu(),rs(221,`td`),RC(222,` Format the menu for text content `),Fu(),rs(223,`td`)(224,`div`,10),RC(225,` boolean `),Fu()(),rs(226,`td`)(227,`div`,11),RC(228,` false `),Fu()()(),rs(229,`tr`)(230,`td`),RC(231,` suiVertical `),Fu(),rs(232,`td`),RC(233,` Display the items vertically `),Fu(),rs(234,`td`)(235,`div`,10),RC(236,` boolean `),Fu()(),rs(237,`td`)(238,`div`,11),RC(239,` false `),Fu()()(),rs(240,`tr`)(241,`td`),RC(242,` suiPagination `),Fu(),rs(243,`td`),RC(244,` Format the menu for pagination links `),Fu(),rs(245,`td`)(246,`div`,10),RC(247,` boolean `),Fu()(),rs(248,`td`)(249,`div`,11),RC(250,` false `),Fu()()(),rs(251,`tr`)(252,`td`),RC(253,` suiInverted `),Fu(),rs(254,`td`),RC(255,` Invert the colours of the menu `),Fu(),rs(256,`td`)(257,`div`,10),RC(258,` boolean `),Fu()(),rs(259,`td`)(260,`div`,11),RC(261,` false `),Fu()()(),rs(262,`tr`)(263,`td`),RC(264,` suiFluid `),Fu(),rs(265,`td`),RC(266,` Make a vertical menu take the width of its container `),Fu(),rs(267,`td`)(268,`div`,10),RC(269,` boolean `),Fu()(),rs(270,`td`)(271,`div`,11),RC(272,` false `),Fu()()(),rs(273,`tr`)(274,`td`),RC(275,` suiCompact `),Fu(),rs(276,`td`),RC(277,` Only take up the space needed to fit the items `),Fu(),rs(278,`td`)(279,`div`,10),RC(280,` boolean `),Fu()(),rs(281,`td`)(282,`div`,11),RC(283,` false `),Fu()()(),rs(284,`tr`)(285,`td`),RC(286,` suiStackable `),Fu(),rs(287,`td`),RC(288,` Stack the items at mobile resolutions `),Fu(),rs(289,`td`)(290,`div`,10),RC(291,` boolean `),Fu()(),rs(292,`td`)(293,`div`,11),RC(294,` false `),Fu()()(),rs(295,`tr`)(296,`td`),RC(297,` suiBorderless `),Fu(),rs(298,`td`),RC(299,` Remove the item borders `),Fu(),rs(300,`td`)(301,`div`,10),RC(302,` boolean `),Fu()(),rs(303,`td`)(304,`div`,11),RC(305,` false `),Fu()()(),rs(306,`tr`)(307,`td`),RC(308,` suiRight `),Fu(),rs(309,`td`),RC(310,` Position the menu on the right `),Fu(),rs(311,`td`)(312,`div`,10),RC(313,` boolean `),Fu()(),rs(314,`td`)(315,`div`,11),RC(316,` false `),Fu()()()()(),rs(317,`h2`,2),RC(318,`suiMenuItem`),Fu(),rs(319,`h4`,4),RC(320,`Properties`),Fu(),rs(321,`table`,8)(322,`thead`)(323,`tr`)(324,`th`),RC(325,`Property`),Fu(),rs(326,`th`),RC(327,`Description`),Fu(),rs(328,`th`),RC(329,`Type`),Fu(),rs(330,`th`),RC(331,`Default`),Fu()()(),rs(332,`tbody`)(333,`tr`)(334,`td`),RC(335,` suiColour `),Fu(),rs(336,`td`),RC(337,` Set the colour of the item. Allowed values are `),rs(338,`span`,9),RC(339,`'red'`),Fu(),RC(340,` | `),rs(341,`span`,9),RC(342,`'orange'`),Fu(),RC(343,` | `),rs(344,`span`,9),RC(345,`'yellow'`),Fu(),RC(346,` | `),rs(347,`span`,9),RC(348,`'olive'`),Fu(),RC(349,` | `),rs(350,`span`,9),RC(351,`'green'`),Fu(),RC(352,` | `),rs(353,`span`,9),RC(354,`'teal'`),Fu(),RC(355,` | `),rs(356,`span`,9),RC(357,`'blue'`),Fu(),RC(358,` | `),rs(359,`span`,9),RC(360,`'violet'`),Fu(),RC(361,` | `),rs(362,`span`,9),RC(363,`'purple'`),Fu(),RC(364,` | `),rs(365,`span`,9),RC(366,`'pink'`),Fu(),RC(367,` | `),rs(368,`span`,9),RC(369,`'brown'`),Fu(),RC(370,` | `),rs(371,`span`,9),RC(372,`'grey'`),Fu(),RC(373,` | `),rs(374,`span`,9),RC(375,`'black'`),Fu(),RC(376,` | `),rs(377,`span`,9),RC(378,`null`),Fu()(),rs(379,`td`)(380,`div`,10),RC(381,` string `),Fu()(),rs(382,`td`)(383,`div`,11),RC(384,` null `),Fu()()(),rs(385,`tr`)(386,`td`),RC(387,` suiFitted `),Fu(),rs(388,`td`),RC(389,` Remove the padding from the item. Allowed values are `),rs(390,`span`,9),RC(391,`'fitted'`),Fu(),RC(392,` | `),rs(393,`span`,9),RC(394,`'horizontally fitted'`),Fu(),RC(395,` | `),rs(396,`span`,9),RC(397,`'vertically fitted'`),Fu(),RC(398,` | `),rs(399,`span`,9),RC(400,`null`),Fu()(),rs(401,`td`)(402,`div`,10),RC(403,` string `),Fu()(),rs(404,`td`)(405,`div`,11),RC(406,` null `),Fu()()(),rs(407,`tr`)(408,`td`),RC(409,` suiActive `),Fu(),rs(410,`td`),RC(411,` Mark the item as active `),Fu(),rs(412,`td`)(413,`div`,10),RC(414,` boolean `),Fu()(),rs(415,`td`)(416,`div`,11),RC(417,` false `),Fu()()(),rs(418,`tr`)(419,`td`),RC(420,` suiHeader `),Fu(),rs(421,`td`),RC(422,` Format the item as a header `),Fu(),rs(423,`td`)(424,`div`,10),RC(425,` boolean `),Fu()(),rs(426,`td`)(427,`div`,11),RC(428,` false `),Fu()()(),rs(429,`tr`)(430,`td`),RC(431,` suiLink `),Fu(),rs(432,`td`),RC(433,` Format the item as a link `),Fu(),rs(434,`td`)(435,`div`,10),RC(436,` boolean `),Fu()(),rs(437,`td`)(438,`div`,11),RC(439,` false `),Fu()()(),rs(440,`tr`)(441,`td`),RC(442,` suiBrowser `),Fu(),rs(443,`td`),RC(444,` Format the item as a browser item `),Fu(),rs(445,`td`)(446,`div`,10),RC(447,` boolean `),Fu()(),rs(448,`td`)(449,`div`,11),RC(450,` false `),Fu()()(),rs(451,`tr`)(452,`td`),RC(453,` disabled `),Fu(),rs(454,`td`),RC(455,` Disable the item `),Fu(),rs(456,`td`)(457,`div`,10),RC(458,` boolean `),Fu()(),rs(459,`td`)(460,`div`,11),RC(461,` false `),Fu()()()()(),rs(462,`h2`,2),RC(463,`suiSubMenu`),Fu(),rs(464,`h4`,4),RC(465,`Properties`),Fu(),rs(466,`table`,8)(467,`thead`)(468,`tr`)(469,`th`),RC(470,`Property`),Fu(),rs(471,`th`),RC(472,`Description`),Fu(),rs(473,`th`),RC(474,`Type`),Fu(),rs(475,`th`),RC(476,`Default`),Fu()()(),rs(477,`tbody`)(478,`tr`)(479,`td`),RC(480,` suiRight `),Fu(),rs(481,`td`),RC(482,` Float the group of items to the right of the parent menu `),Fu(),rs(483,`td`)(484,`div`,10),RC(485,` boolean `),Fu()(),rs(486,`td`)(487,`div`,11),RC(488,` false `),Fu()()()()()())}var qa=(()=>{class n{constructor(a){this.snippetMenu=En,this.snippetMenuEvenly=gn,this.snippetMenuEvenlyTs=bn,this.snippetSecondary=yn,this.snippetSecondaryTs=Cn,this.snippetPointing=Fn,this.snippetPointingTs=Dn,this.snippetSecondaryPointing=Mn,this.snippetSecondaryPointingTs=_n,this.snippetTabular=wn,this.snippetTabularTs=Tn,this.snippetTabularAttached=In,this.snippetTabularAttachedTs=An,this.snippetText=kn,this.snippetTextTs=Bn,this.snippetVertical=Gn,this.snippetVerticalSecondary=Nn,this.snippetVerticalSecondaryTs=Wn,this.snippetPagination=Rn,this.snippetHeader=Pn,this.snippetTextContent=zn,this.snippetInput=Jn,this.snippetButton=Ln,this.snippetLinkItem=Hn,this.snippetDropdownItem=Vn,this.snippetSubMenu=qn,this.snippetHover=On,this.snippetActive=Un,this.snippetDisabled=jn,this.snippetStackable=Yn,this.snippetInverted=Xn,this.snippetInvertedTs=$n,this.snippetColored=Kn,this.snippetColoredTs=Qn,this.snippetColoredMenu=Zn,this.snippetColoredMenuTs=ea,this.snippetIcons=ta,this.snippetLabeledIcon=ia,this.snippetFluid=na,this.snippetCompact=aa,this.snippetEvenlyDivided=la,this.snippetAttached=da,this.snippetSize=ra,this.snippetFitted=ma,this.snippetBorderless=oa,a.setTitle(`Menu | Ngx Semantic`)}static{this.ɵfac=function(l){return new(l||n)(Ce(tV))}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-menu`]],standalone:!1,decls:3,vars:2,consts:[[`header`,`Menu`,`subHeader`,`A menu displays grouped navigation actions`,`semanticUrl`,`https://semantic-ui.com/collections/menu.html`],[4,`docPageContent`],[`sui-header`,``,`suiDividing`,``],[3,`templateCode`],[`sui-header`,``],[`docDemo`,``],[3,`templateCode`,`componentCode`],[`sui-message`,``,`suiState`,`info`],[`sui-table`,``,`suiCelled`,``,`suiDefinition`,``],[`sui-label`,``],[`sui-label`,``,`suiColour`,`teal`],[`sui-label`,``,`suiColour`,`grey`]],template:function(l,d){l&1&&(rs(0,`doc-page`,0),Lh(1,r0,232,45,`div`,1)(2,m0,489,0,`div`,1),Fu()),l&2&&(HD(),Bh(`docPageContent`,`definition`),HD(),Bh(`docPageContent`,`api`))},dependencies:[wr,vr,Ri$1,Oi$2,Ys$1,li$1,U$1,fi$2,sa,ca,pa,ua,va,xa,Sa,ha,fa,Ea,ga,ba,ya,Ca,Fa,Da,Ma,_a,wa,Ta,Ia,Aa,ka,Ba,Ga,Na,Wa,Ra,Pa,za,Ja,La,Ha,Va],encapsulation:2,changeDetection:1})}}return n})();var Oa=`<table sui-table
       suiCelled>
  <thead>
  <tr>
    <th>Header</th>
    <th>Header</th>
    <th>Header</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>Cell</td>
    <td>Cell</td>
    <td>Cell</td>
  </tr>
  <tr>
    <td>Cell</td>
    <td>Cell</td>
    <td>Cell</td>
  </tr>
  <tr>
    <td>Cell</td>
    <td>Cell</td>
    <td>Cell</td>
  </tr>
  </tbody>
  <tfoot>
  <tr>
    <th colspan="3">
      <div sui-menu
           suiPagination
           class="right floated">
        <a suiMenuItem><i sui-icon suiIconType="chevron left"></i></a>
        <a suiMenuItem>1</a>
        <a suiMenuItem>2</a>
        <a suiMenuItem>3</a>
        <a suiMenuItem><i sui-icon suiIconType="chevron right"></i></a>
      </div>
    </th>
  </tr>
  </tfoot>
</table>
`;var Ua=`<table sui-table
       suiDefinition>
  <thead>
  <tr>
    <th></th>
    <th>Arguments</th>
    <th>Description</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>reset rating</td>
    <td>None</td>
    <td>Resets rating to default value</td>
  </tr>
  <tr>
    <td>set rating</td>
    <td>rating (integer)</td>
    <td>Sets the current star rating to specified value</td>
  </tr>
  </tbody>
</table>
`;var ja=`<table sui-table
       suiCelled
       suiStructured>
  <thead>
  <tr>
    <th rowspan="2">Name</th>
    <th rowspan="2">Type</th>
    <th rowspan="2">Files</th>
    <th colspan="3">Languages</th>
  </tr>
  <tr>
    <th>Ruby</th>
    <th>JavaScript</th>
    <th>Python</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>Alpha Team</td>
    <td>Project 1</td>
    <td suiTableCell suiTextAlignment="right">2</td>
    <td suiTableCell suiTextAlignment="center"><i sui-icon suiIconType="large green checkmark"></i></td>
    <td></td>
    <td></td>
  </tr>
  <tr>
    <td rowspan="2">Beta Team</td>
    <td>Project 1</td>
    <td suiTableCell suiTextAlignment="right">52</td>
    <td suiTableCell suiTextAlignment="center"><i sui-icon suiIconType="large green checkmark"></i></td>
    <td></td>
    <td></td>
  </tr>
  <tr>
    <td>Project 2</td>
    <td suiTableCell suiTextAlignment="right">12</td>
    <td></td>
    <td suiTableCell suiTextAlignment="center"><i sui-icon suiIconType="large green checkmark"></i></td>
    <td></td>
  </tr>
  </tbody>
</table>
`;var Ya=`<table sui-table
       suiCelled>
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>No Name Specified</td>
    <td>Unknown</td>
    <td>None</td>
  </tr>
  <tr suiTableRow suiState="positive">
    <td>Jimmy</td>
    <td>Approved</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td suiTableCell suiState="negative">Unknown</td>
    <td>Requires call</td>
  </tr>
  <tr suiTableRow suiState="negative">
    <td>Jill</td>
    <td>Unknown</td>
    <td>None</td>
  </tr>
  </tbody>
</table>
`;var Xa=`<table sui-table
       suiCelled>
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr suiTableRow suiState="error">
    <td>No Name Specified</td>
    <td>Unknown</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jimmy</td>
    <td suiTableCell suiState="error">Cannot pull data</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Unknown</td>
    <td>Requires call</td>
  </tr>
  </tbody>
</table>
`;var $a=`<table sui-table
       suiCelled>
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr suiTableRow suiState="warning">
    <td>No Name Specified</td>
    <td>Unknown</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jimmy</td>
    <td>Approved</td>
    <td suiTableCell suiState="warning">Requires call</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Unknown</td>
    <td>None</td>
  </tr>
  </tbody>
</table>
`;var Ka=`<table sui-table
       suiCelled>
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr suiTableRow suiActive>
    <td>John</td>
    <td>Selected</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Approved</td>
    <td>Requires call</td>
  </tr>
  <tr>
    <td>Jill</td>
    <td suiTableCell suiActive>Approved</td>
    <td>None</td>
  </tr>
  </tbody>
</table>
`;var Qa=`<table sui-table
       suiCelled>
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr suiTableRow disabled>
    <td>Jamie</td>
    <td>Approved</td>
    <td>Requires call</td>
  </tr>
  <tr>
    <td>John</td>
    <td>Selected</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jill</td>
    <td suiTableCell disabled>Approved</td>
    <td>None</td>
  </tr>
  </tbody>
</table>
`;var Za=`<table sui-table
       suiCelled
       suiSingleLine>
  <thead>
  <tr>
    <th>Name</th>
    <th>Registration Date</th>
    <th>E-mail address</th>
    <th>Premium Plan</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John Lilki</td>
    <td>September 14, 2013</td>
    <td>jhlilk22@yahoo.com</td>
    <td>No</td>
  </tr>
  <tr>
    <td>Jamie Harington</td>
    <td>January 11, 2014</td>
    <td>jamieharingonton@yahoo.com</td>
    <td>Yes</td>
  </tr>
  </tbody>
</table>
`;var el=`<table sui-table
       suiCelled
       suiFixed>
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Description</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>Approved</td>
    <td>John is an interesting boy but sometimes you don't really have enough room to describe everything you'd like</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Approved</td>
    <td>Jamie is a kind girl but sometimes you don't really have enough room to describe everything you'd like</td>
  </tr>
  </tbody>
</table>
`;var tl=`<table sui-table
       suiCelled
       suiStacking="unstackable">
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>Approved</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Approved</td>
    <td>Requires call</td>
  </tr>
  <tr>
    <td>Jill</td>
    <td>Denied</td>
    <td>None</td>
  </tr>
  </tbody>
</table>
<table sui-table
       suiCelled
       suiStacking="tablet stackable">
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>Approved</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Approved</td>
    <td>Requires call</td>
  </tr>
  <tr>
    <td>Jill</td>
    <td>Denied</td>
    <td>None</td>
  </tr>
  </tbody>
</table>
`;var il=`<table sui-table
       suiCelled
       suiSelectable>
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>Approved</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Approved</td>
    <td>Requires call</td>
  </tr>
  <tr>
    <td>Jill</td>
    <td>Denied</td>
    <td>None</td>
  </tr>
  </tbody>
</table>
`;var nl=`<table sui-table
       suiCelled>
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>No Action</td>
    <td suiTableCell suiSelectable><a href="#">Edit</a></td>
  </tr>
  <tr suiTableRow suiState="warning">
    <td>Jimmy</td>
    <td>Requires Action</td>
    <td suiTableCell suiSelectable><a href="#">Edit</a></td>
  </tr>
  </tbody>
</table>
`;var al=`<table sui-table
       suiStriped>
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>Approved</td>
    <td suiTableCell suiVerticalAlignment="top">Notes<br>1<br>2<br></td>
  </tr>
  <tr suiTableRow suiVerticalAlignment="bottom">
    <td>Jamie</td>
    <td>Approved</td>
    <td>Notes<br>1<br>2<br></td>
  </tr>
  </tbody>
</table>
`;var ll=`<table sui-table
       suiCelled>
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th suiTableHeaderCell suiTextAlignment="right">Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>Approved</td>
    <td suiTableCell suiTextAlignment="right">None</td>
  </tr>
  <tr suiTableRow suiTextAlignment="center">
    <td>Jamie</td>
    <td>Approved</td>
    <td suiTableCell suiTextAlignment="right">Requires call</td>
  </tr>
  </tbody>
</table>
`;var dl=`<table sui-table
       suiCelled
       suiStriped>
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>Approved</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Approved</td>
    <td>Requires call</td>
  </tr>
  <tr>
    <td>Jill</td>
    <td>Denied</td>
    <td>None</td>
  </tr>
  <tr>
    <td>John</td>
    <td>Approved</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Approved</td>
    <td>Requires call</td>
  </tr>
  <tr>
    <td>Jill</td>
    <td>Denied</td>
    <td>None</td>
  </tr>
  </tbody>
</table>
`;var rl=`<table sui-table
       suiCelled>
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>Approved</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Approved</td>
    <td>Requires call</td>
  </tr>
  <tr>
    <td>Jill</td>
    <td>Denied</td>
    <td>None</td>
  </tr>
  </tbody>
</table>
`;var ml=`<table sui-table
       suiBasic="basic">
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>Approved</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Approved</td>
    <td>Requires call</td>
  </tr>
  <tr>
    <td>Jill</td>
    <td>Denied</td>
    <td>None</td>
  </tr>
  </tbody>
</table>
<table sui-table
       suiBasic="very basic">
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>Approved</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Approved</td>
    <td>Requires call</td>
  </tr>
  <tr>
    <td>Jill</td>
    <td>Denied</td>
    <td>None</td>
  </tr>
  </tbody>
</table>
`;var ol=`<table sui-table
       suiCelled>
  <thead>
  <tr>
    <th>Name</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td suiTableCell suiCollapsing><i sui-icon suiIconType="folder"></i> node_modules</td>
    <td>Initial commit</td>
  </tr>
  <tr>
    <td suiTableCell suiCollapsing><i sui-icon suiIconType="folder"></i> test</td>
    <td>Initial commit</td>
  </tr>
  <tr>
    <td suiTableCell suiCollapsing><i sui-icon suiIconType="file outline"></i> Makefile</td>
    <td>Initial commit</td>
  </tr>
  </tbody>
</table>
`;var sl=`<table sui-table
       suiCelled>
  <thead>
  <tr>
    <th suiTableHeaderCell suiWidth="ten">Name</th>
    <th suiTableHeaderCell suiWidth="six">Status</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>Approved</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Approved</td>
  </tr>
  <tr>
    <td>Jill</td>
    <td>Denied</td>
  </tr>
  </tbody>
</table>
`;var cl=`<table sui-table
       suiCelled
       suiWidth="three">
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>Approved</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Approved</td>
    <td>Requires call</td>
  </tr>
  <tr>
    <td>Jill</td>
    <td>Denied</td>
    <td>None</td>
  </tr>
  </tbody>
</table>
`;var pl=`<table sui-table
       suiCelled
       suiCollapsing>
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>Approved</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Approved</td>
    <td>Requires call</td>
  </tr>
  <tr>
    <td>Jill</td>
    <td>Denied</td>
    <td>None</td>
  </tr>
  </tbody>
</table>
`;var ul=`<table sui-table
       suiColour="red">
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>Approved</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Approved</td>
    <td>Requires call</td>
  </tr>
  </tbody>
</table>
<table sui-table
       suiColour="orange">
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>Approved</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Approved</td>
    <td>Requires call</td>
  </tr>
  </tbody>
</table>
<table sui-table
       suiColour="yellow">
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>Approved</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Approved</td>
    <td>Requires call</td>
  </tr>
  </tbody>
</table>
<table sui-table
       suiColour="green">
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>Approved</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Approved</td>
    <td>Requires call</td>
  </tr>
  </tbody>
</table>
<table sui-table
       suiColour="teal">
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>Approved</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Approved</td>
    <td>Requires call</td>
  </tr>
  </tbody>
</table>
<table sui-table
       suiColour="blue">
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>Approved</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Approved</td>
    <td>Requires call</td>
  </tr>
  </tbody>
</table>
`;var vl=`<table sui-table
       suiInverted>
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>Approved</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Approved</td>
    <td>Requires call</td>
  </tr>
  <tr>
    <td>Jill</td>
    <td>Denied</td>
    <td>None</td>
  </tr>
  </tbody>
</table>
<table sui-table
       suiInverted
       suiColour="teal">
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>Approved</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Approved</td>
    <td>Requires call</td>
  </tr>
  <tr>
    <td>Jill</td>
    <td>Denied</td>
    <td>None</td>
  </tr>
  </tbody>
</table>
`;var xl=`<table sui-table
       suiCelled
       suiSortable>
  <thead>
  <tr>
    <th suiTableHeaderCell
        [suiSorted]="sortedBy('name')"
        (click)="sort('name')">Name</th>
    <th suiTableHeaderCell
        [suiSorted]="sortedBy('age')"
        (click)="sort('age')">Age</th>
    <th suiTableHeaderCell
        [suiSorted]="sortedBy('job')"
        (click)="sort('job')">Job</th>
  </tr>
  </thead>
  <tbody>
  @for (person of people; track person.name) {
    <tr>
      <td>{{ person.name }}</td>
      <td>{{ person.age }}</td>
      <td>{{ person.job }}</td>
    </tr>
  }
  </tbody>
</table>
`;var Sl=`import { Component } from '@angular/core';

interface Person {
  name: string;
  age: number;
  job: string;
}

@Component({
  selector: 'app-sortable-table',
  templateUrl: './sortable-table.component.html'
})
export class SortableTableComponent {
  people: Person[] = [
    { name: 'John', age: 15, job: 'Student' },
    { name: 'Jamie', age: 42, job: 'Engineer' },
    { name: 'Jill', age: 29, job: 'Designer' },
    { name: 'Ahmed', age: 34, job: 'Accountant' }
  ];
  sortColumn: keyof Person | null = null;
  sortDirection: 'ascending' | 'descending' = 'ascending';

  sort(column: keyof Person): void {
    this.sortDirection = this.sortColumn === column && this.sortDirection === 'ascending' ? 'descending' : 'ascending';
    this.sortColumn = column;
    const factor = this.sortDirection === 'ascending' ? 1 : -1;
    this.people = [...this.people].sort((a, b) => (a[column] > b[column] ? 1 : a[column] < b[column] ? -1 : 0) * factor);
  }

  sortedBy(column: keyof Person): 'ascending' | 'descending' | null {
    return this.sortColumn === column ? this.sortDirection : null;
  }
}
`;var hl=`<table sui-table
       suiCelled
       suiDefinition
       suiCompact="compact">
  <thead class="full-width">
  <tr>
    <th></th>
    <th>Name</th>
    <th>Registration Date</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td suiTableCell suiCollapsing>1</td>
    <td>John Lilki</td>
    <td>September 14, 2013</td>
  </tr>
  <tr>
    <td suiTableCell suiCollapsing>2</td>
    <td>Jamie Harington</td>
    <td>January 11, 2014</td>
  </tr>
  </tbody>
  <tfoot class="full-width">
  <tr>
    <th></th>
    <th colspan="2">
      <div sui-button
           suiSize="small"
           suiEmphasis="primary">Approve</div>
    </th>
  </tr>
  </tfoot>
</table>
`;var fl=`<table sui-table
       suiCelled
       suiPadded="padded">
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>Approved</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Approved</td>
    <td>Requires call</td>
  </tr>
  <tr>
    <td>Jill</td>
    <td>Denied</td>
    <td>None</td>
  </tr>
  </tbody>
</table>
<table sui-table
       suiCelled
       suiPadded="very padded">
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>Approved</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Approved</td>
    <td>Requires call</td>
  </tr>
  <tr>
    <td>Jill</td>
    <td>Denied</td>
    <td>None</td>
  </tr>
  </tbody>
</table>
`;var El=`<table sui-table
       suiCelled
       suiCompact="compact">
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>Approved</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Approved</td>
    <td>Requires call</td>
  </tr>
  <tr>
    <td>Jill</td>
    <td>Denied</td>
    <td>None</td>
  </tr>
  </tbody>
</table>
<table sui-table
       suiCelled
       suiCompact="very compact">
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>Approved</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Approved</td>
    <td>Requires call</td>
  </tr>
  <tr>
    <td>Jill</td>
    <td>Denied</td>
    <td>None</td>
  </tr>
  </tbody>
</table>
`;var gl=`<table sui-table
       suiSize="small">
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>Approved</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Approved</td>
    <td>Requires call</td>
  </tr>
  <tr>
    <td>Jill</td>
    <td>Denied</td>
    <td>None</td>
  </tr>
  </tbody>
</table>
<table sui-table
       suiSize="large">
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>Approved</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Jamie</td>
    <td>Approved</td>
    <td>Requires call</td>
  </tr>
  <tr>
    <td>Jill</td>
    <td>Denied</td>
    <td>None</td>
  </tr>
  </tbody>
</table>
`;var bl=`<table sui-table
       suiAttached="top attached">
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>John</td>
    <td>Approved</td>
    <td>None</td>
  </tr>
  </tbody>
</table>
<table sui-table
       suiAttached="attached">
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>Jamie</td>
    <td>Approved</td>
    <td>Requires call</td>
  </tr>
  </tbody>
</table>
<table sui-table
       suiAttached="bottom attached">
  <thead>
  <tr>
    <th>Name</th>
    <th>Status</th>
    <th>Notes</th>
  </tr>
  </thead>
  <tbody>
  <tr>
    <td>Jill</td>
    <td>Denied</td>
    <td>None</td>
  </tr>
  </tbody>
</table>
`;var J0=(n,s)=>s.name;function L0(n,s){if(n&1&&(rs(0,`tr`)(1,`td`),RC(2),Fu(),rs(3,`td`),RC(4),Fu(),rs(5,`td`),RC(6),Fu()()),n&2){let a=s.$implicit;HD(2),lg(a.name),HD(2),lg(a.age),HD(2),lg(a.job)}}var F=class{constructor(){this.people=[{name:`John`,age:15,job:`Student`},{name:`Jamie`,age:42,job:`Engineer`},{name:`Jill`,age:29,job:`Designer`},{name:`Ahmed`,age:34,job:`Accountant`}],this.sortColumn=null,this.sortDirection=`ascending`}sort(s){this.sortDirection=this.sortColumn===s&&this.sortDirection===`ascending`?`descending`:`ascending`,this.sortColumn=s;let a=this.sortDirection===`ascending`?1:-1;this.people=[...this.people].sort((l,d)=>(l[s]>d[s]?1:l[s]<d[s]?-1:0)*a)}sortedBy(s){return this.sortColumn===s?this.sortDirection:null}};var yl=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-table-example`]],standalone:!1,features:[uo$1],decls:45,vars:0,consts:[[`sui-table`,``,`suiCelled`,``],[`colspan`,`3`],[`sui-menu`,``,`suiPagination`,``,1,`right`,`floated`],[`suiMenuItem`,``],[`sui-icon`,``,`suiIconType`,`chevron left`],[`sui-icon`,``,`suiIconType`,`chevron right`]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`)(3,`th`),RC(4,`Header`),Fu(),rs(5,`th`),RC(6,`Header`),Fu(),rs(7,`th`),RC(8,`Header`),Fu()()(),rs(9,`tbody`)(10,`tr`)(11,`td`),RC(12,`Cell`),Fu(),rs(13,`td`),RC(14,`Cell`),Fu(),rs(15,`td`),RC(16,`Cell`),Fu()(),rs(17,`tr`)(18,`td`),RC(19,`Cell`),Fu(),rs(20,`td`),RC(21,`Cell`),Fu(),rs(22,`td`),RC(23,`Cell`),Fu()(),rs(24,`tr`)(25,`td`),RC(26,`Cell`),Fu(),rs(27,`td`),RC(28,`Cell`),Fu(),rs(29,`td`),RC(30,`Cell`),Fu()()(),rs(31,`tfoot`)(32,`tr`)(33,`th`,1)(34,`div`,2)(35,`a`,3),Hh(36,`i`,4),Fu(),rs(37,`a`,3),RC(38,`1`),Fu(),rs(39,`a`,3),RC(40,`2`),Fu(),rs(41,`a`,3),RC(42,`3`),Fu(),rs(43,`a`,3),Hh(44,`i`,5),Fu()()()()()())},dependencies:[we,U$1,Ft$1,Tt$1],encapsulation:2,changeDetection:1})}}return n})();var Cl=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-definition-example`]],standalone:!1,features:[uo$1],decls:23,vars:0,consts:[[`sui-table`,``,`suiDefinition`,``]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`),Hh(3,`th`),rs(4,`th`),RC(5,`Arguments`),Fu(),rs(6,`th`),RC(7,`Description`),Fu()()(),rs(8,`tbody`)(9,`tr`)(10,`td`),RC(11,`reset rating`),Fu(),rs(12,`td`),RC(13,`None`),Fu(),rs(14,`td`),RC(15,`Resets rating to default value`),Fu()(),rs(16,`tr`)(17,`td`),RC(18,`set rating`),Fu(),rs(19,`td`),RC(20,`rating (integer)`),Fu(),rs(21,`td`),RC(22,`Sets the current star rating to specified value`),Fu()()()())},dependencies:[U$1],encapsulation:2,changeDetection:1})}}return n})();var Fl=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-structured-example`]],standalone:!1,features:[uo$1],decls:50,vars:0,consts:[[`sui-table`,``,`suiCelled`,``,`suiStructured`,``],[`rowspan`,`2`],[`colspan`,`3`],[`suiTableCell`,``,`suiTextAlignment`,`right`],[`suiTableCell`,``,`suiTextAlignment`,`center`],[`sui-icon`,``,`suiIconType`,`large green checkmark`]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`)(3,`th`,1),RC(4,`Name`),Fu(),rs(5,`th`,1),RC(6,`Type`),Fu(),rs(7,`th`,1),RC(8,`Files`),Fu(),rs(9,`th`,2),RC(10,`Languages`),Fu()(),rs(11,`tr`)(12,`th`),RC(13,`Ruby`),Fu(),rs(14,`th`),RC(15,`JavaScript`),Fu(),rs(16,`th`),RC(17,`Python`),Fu()()(),rs(18,`tbody`)(19,`tr`)(20,`td`),RC(21,`Alpha Team`),Fu(),rs(22,`td`),RC(23,`Project 1`),Fu(),rs(24,`td`,3),RC(25,`2`),Fu(),rs(26,`td`,4),Hh(27,`i`,5),Fu(),Hh(28,`td`)(29,`td`),Fu(),rs(30,`tr`)(31,`td`,1),RC(32,`Beta Team`),Fu(),rs(33,`td`),RC(34,`Project 1`),Fu(),rs(35,`td`,3),RC(36,`52`),Fu(),rs(37,`td`,4),Hh(38,`i`,5),Fu(),Hh(39,`td`)(40,`td`),Fu(),rs(41,`tr`)(42,`td`),RC(43,`Project 2`),Fu(),rs(44,`td`,3),RC(45,`12`),Fu(),Hh(46,`td`),rs(47,`td`,4),Hh(48,`i`,5),Fu(),Hh(49,`td`),Fu()()())},dependencies:[we,U$1,G],encapsulation:2,changeDetection:1})}}return n})();var Dl=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-positive-negative-example`]],standalone:!1,features:[uo$1],decls:38,vars:0,consts:[[`sui-table`,``,`suiCelled`,``],[`suiTableRow`,``,`suiState`,`positive`],[`suiTableCell`,``,`suiState`,`negative`],[`suiTableRow`,``,`suiState`,`negative`]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`)(3,`th`),RC(4,`Name`),Fu(),rs(5,`th`),RC(6,`Status`),Fu(),rs(7,`th`),RC(8,`Notes`),Fu()()(),rs(9,`tbody`)(10,`tr`)(11,`td`),RC(12,`No Name Specified`),Fu(),rs(13,`td`),RC(14,`Unknown`),Fu(),rs(15,`td`),RC(16,`None`),Fu()(),rs(17,`tr`,1)(18,`td`),RC(19,`Jimmy`),Fu(),rs(20,`td`),RC(21,`Approved`),Fu(),rs(22,`td`),RC(23,`None`),Fu()(),rs(24,`tr`)(25,`td`),RC(26,`Jamie`),Fu(),rs(27,`td`,2),RC(28,`Unknown`),Fu(),rs(29,`td`),RC(30,`Requires call`),Fu()(),rs(31,`tr`,3)(32,`td`),RC(33,`Jill`),Fu(),rs(34,`td`),RC(35,`Unknown`),Fu(),rs(36,`td`),RC(37,`None`),Fu()()()())},dependencies:[U$1,q,G],encapsulation:2,changeDetection:1})}}return n})();var Ml=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-error-example`]],standalone:!1,features:[uo$1],decls:31,vars:0,consts:[[`sui-table`,``,`suiCelled`,``],[`suiTableRow`,``,`suiState`,`error`],[`suiTableCell`,``,`suiState`,`error`]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`)(3,`th`),RC(4,`Name`),Fu(),rs(5,`th`),RC(6,`Status`),Fu(),rs(7,`th`),RC(8,`Notes`),Fu()()(),rs(9,`tbody`)(10,`tr`,1)(11,`td`),RC(12,`No Name Specified`),Fu(),rs(13,`td`),RC(14,`Unknown`),Fu(),rs(15,`td`),RC(16,`None`),Fu()(),rs(17,`tr`)(18,`td`),RC(19,`Jimmy`),Fu(),rs(20,`td`,2),RC(21,`Cannot pull data`),Fu(),rs(22,`td`),RC(23,`None`),Fu()(),rs(24,`tr`)(25,`td`),RC(26,`Jamie`),Fu(),rs(27,`td`),RC(28,`Unknown`),Fu(),rs(29,`td`),RC(30,`Requires call`),Fu()()()())},dependencies:[U$1,q,G],encapsulation:2,changeDetection:1})}}return n})();var _l=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-warning-example`]],standalone:!1,features:[uo$1],decls:31,vars:0,consts:[[`sui-table`,``,`suiCelled`,``],[`suiTableRow`,``,`suiState`,`warning`],[`suiTableCell`,``,`suiState`,`warning`]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`)(3,`th`),RC(4,`Name`),Fu(),rs(5,`th`),RC(6,`Status`),Fu(),rs(7,`th`),RC(8,`Notes`),Fu()()(),rs(9,`tbody`)(10,`tr`,1)(11,`td`),RC(12,`No Name Specified`),Fu(),rs(13,`td`),RC(14,`Unknown`),Fu(),rs(15,`td`),RC(16,`None`),Fu()(),rs(17,`tr`)(18,`td`),RC(19,`Jimmy`),Fu(),rs(20,`td`),RC(21,`Approved`),Fu(),rs(22,`td`,2),RC(23,`Requires call`),Fu()(),rs(24,`tr`)(25,`td`),RC(26,`Jamie`),Fu(),rs(27,`td`),RC(28,`Unknown`),Fu(),rs(29,`td`),RC(30,`None`),Fu()()()())},dependencies:[U$1,q,G],encapsulation:2,changeDetection:1})}}return n})();var wl=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-active-example`]],standalone:!1,features:[uo$1],decls:31,vars:0,consts:[[`sui-table`,``,`suiCelled`,``],[`suiTableRow`,``,`suiActive`,``],[`suiTableCell`,``,`suiActive`,``]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`)(3,`th`),RC(4,`Name`),Fu(),rs(5,`th`),RC(6,`Status`),Fu(),rs(7,`th`),RC(8,`Notes`),Fu()()(),rs(9,`tbody`)(10,`tr`,1)(11,`td`),RC(12,`John`),Fu(),rs(13,`td`),RC(14,`Selected`),Fu(),rs(15,`td`),RC(16,`None`),Fu()(),rs(17,`tr`)(18,`td`),RC(19,`Jamie`),Fu(),rs(20,`td`),RC(21,`Approved`),Fu(),rs(22,`td`),RC(23,`Requires call`),Fu()(),rs(24,`tr`)(25,`td`),RC(26,`Jill`),Fu(),rs(27,`td`,2),RC(28,`Approved`),Fu(),rs(29,`td`),RC(30,`None`),Fu()()()())},dependencies:[U$1,q,G],encapsulation:2,changeDetection:1})}}return n})();var Tl=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-disabled-example`]],standalone:!1,features:[uo$1],decls:31,vars:0,consts:[[`sui-table`,``,`suiCelled`,``],[`suiTableRow`,``,`disabled`,``],[`suiTableCell`,``,`disabled`,``]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`)(3,`th`),RC(4,`Name`),Fu(),rs(5,`th`),RC(6,`Status`),Fu(),rs(7,`th`),RC(8,`Notes`),Fu()()(),rs(9,`tbody`)(10,`tr`,1)(11,`td`),RC(12,`Jamie`),Fu(),rs(13,`td`),RC(14,`Approved`),Fu(),rs(15,`td`),RC(16,`Requires call`),Fu()(),rs(17,`tr`)(18,`td`),RC(19,`John`),Fu(),rs(20,`td`),RC(21,`Selected`),Fu(),rs(22,`td`),RC(23,`None`),Fu()(),rs(24,`tr`)(25,`td`),RC(26,`Jill`),Fu(),rs(27,`td`,2),RC(28,`Approved`),Fu(),rs(29,`td`),RC(30,`None`),Fu()()()())},dependencies:[U$1,q,G],encapsulation:2,changeDetection:1})}}return n})();var Il=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-single-line-example`]],standalone:!1,features:[uo$1],decls:30,vars:0,consts:[[`sui-table`,``,`suiCelled`,``,`suiSingleLine`,``]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`)(3,`th`),RC(4,`Name`),Fu(),rs(5,`th`),RC(6,`Registration Date`),Fu(),rs(7,`th`),RC(8,`E-mail address`),Fu(),rs(9,`th`),RC(10,`Premium Plan`),Fu()()(),rs(11,`tbody`)(12,`tr`)(13,`td`),RC(14,`John Lilki`),Fu(),rs(15,`td`),RC(16,`September 14, 2013`),Fu(),rs(17,`td`),RC(18,`jhlilk22@yahoo.com`),Fu(),rs(19,`td`),RC(20,`No`),Fu()(),rs(21,`tr`)(22,`td`),RC(23,`Jamie Harington`),Fu(),rs(24,`td`),RC(25,`January 11, 2014`),Fu(),rs(26,`td`),RC(27,`jamieharingonton@yahoo.com`),Fu(),rs(28,`td`),RC(29,`Yes`),Fu()()()())},dependencies:[U$1],encapsulation:2,changeDetection:1})}}return n})();var Al=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-fixed-example`]],standalone:!1,features:[uo$1],decls:24,vars:0,consts:[[`sui-table`,``,`suiCelled`,``,`suiFixed`,``]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`)(3,`th`),RC(4,`Name`),Fu(),rs(5,`th`),RC(6,`Status`),Fu(),rs(7,`th`),RC(8,`Description`),Fu()()(),rs(9,`tbody`)(10,`tr`)(11,`td`),RC(12,`John`),Fu(),rs(13,`td`),RC(14,`Approved`),Fu(),rs(15,`td`),RC(16,`John is an interesting boy but sometimes you don't really have enough room to describe everything you'd like`),Fu()(),rs(17,`tr`)(18,`td`),RC(19,`Jamie`),Fu(),rs(20,`td`),RC(21,`Approved`),Fu(),rs(22,`td`),RC(23,`Jamie is a kind girl but sometimes you don't really have enough room to describe everything you'd like`),Fu()()()())},dependencies:[U$1],encapsulation:2,changeDetection:1})}}return n})();var kl=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-stacking-example`]],standalone:!1,features:[uo$1],decls:62,vars:0,consts:[[`sui-table`,``,`suiCelled`,``,`suiStacking`,`unstackable`],[`sui-table`,``,`suiCelled`,``,`suiStacking`,`tablet stackable`]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`)(3,`th`),RC(4,`Name`),Fu(),rs(5,`th`),RC(6,`Status`),Fu(),rs(7,`th`),RC(8,`Notes`),Fu()()(),rs(9,`tbody`)(10,`tr`)(11,`td`),RC(12,`John`),Fu(),rs(13,`td`),RC(14,`Approved`),Fu(),rs(15,`td`),RC(16,`None`),Fu()(),rs(17,`tr`)(18,`td`),RC(19,`Jamie`),Fu(),rs(20,`td`),RC(21,`Approved`),Fu(),rs(22,`td`),RC(23,`Requires call`),Fu()(),rs(24,`tr`)(25,`td`),RC(26,`Jill`),Fu(),rs(27,`td`),RC(28,`Denied`),Fu(),rs(29,`td`),RC(30,`None`),Fu()()()(),rs(31,`table`,1)(32,`thead`)(33,`tr`)(34,`th`),RC(35,`Name`),Fu(),rs(36,`th`),RC(37,`Status`),Fu(),rs(38,`th`),RC(39,`Notes`),Fu()()(),rs(40,`tbody`)(41,`tr`)(42,`td`),RC(43,`John`),Fu(),rs(44,`td`),RC(45,`Approved`),Fu(),rs(46,`td`),RC(47,`None`),Fu()(),rs(48,`tr`)(49,`td`),RC(50,`Jamie`),Fu(),rs(51,`td`),RC(52,`Approved`),Fu(),rs(53,`td`),RC(54,`Requires call`),Fu()(),rs(55,`tr`)(56,`td`),RC(57,`Jill`),Fu(),rs(58,`td`),RC(59,`Denied`),Fu(),rs(60,`td`),RC(61,`None`),Fu()()()())},dependencies:[U$1],encapsulation:2,changeDetection:1})}}return n})();var Bl=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-selectable-row-example`]],standalone:!1,features:[uo$1],decls:31,vars:0,consts:[[`sui-table`,``,`suiCelled`,``,`suiSelectable`,``]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`)(3,`th`),RC(4,`Name`),Fu(),rs(5,`th`),RC(6,`Status`),Fu(),rs(7,`th`),RC(8,`Notes`),Fu()()(),rs(9,`tbody`)(10,`tr`)(11,`td`),RC(12,`John`),Fu(),rs(13,`td`),RC(14,`Approved`),Fu(),rs(15,`td`),RC(16,`None`),Fu()(),rs(17,`tr`)(18,`td`),RC(19,`Jamie`),Fu(),rs(20,`td`),RC(21,`Approved`),Fu(),rs(22,`td`),RC(23,`Requires call`),Fu()(),rs(24,`tr`)(25,`td`),RC(26,`Jill`),Fu(),rs(27,`td`),RC(28,`Denied`),Fu(),rs(29,`td`),RC(30,`None`),Fu()()()())},dependencies:[U$1],encapsulation:2,changeDetection:1})}}return n})();var Gl=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-selectable-cell-example`]],standalone:!1,features:[uo$1],decls:26,vars:0,consts:[[`sui-table`,``,`suiCelled`,``],[`suiTableCell`,``,`suiSelectable`,``],[`href`,`#`],[`suiTableRow`,``,`suiState`,`warning`]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`)(3,`th`),RC(4,`Name`),Fu(),rs(5,`th`),RC(6,`Status`),Fu(),rs(7,`th`),RC(8,`Notes`),Fu()()(),rs(9,`tbody`)(10,`tr`)(11,`td`),RC(12,`John`),Fu(),rs(13,`td`),RC(14,`No Action`),Fu(),rs(15,`td`,1)(16,`a`,2),RC(17,`Edit`),Fu()()(),rs(18,`tr`,3)(19,`td`),RC(20,`Jimmy`),Fu(),rs(21,`td`),RC(22,`Requires Action`),Fu(),rs(23,`td`,1)(24,`a`,2),RC(25,`Edit`),Fu()()()()())},dependencies:[U$1,q,G],encapsulation:2,changeDetection:1})}}return n})();var Nl=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-vertical-alignment-example`]],standalone:!1,features:[uo$1],decls:34,vars:0,consts:[[`sui-table`,``,`suiStriped`,``],[`suiTableCell`,``,`suiVerticalAlignment`,`top`],[`suiTableRow`,``,`suiVerticalAlignment`,`bottom`]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`)(3,`th`),RC(4,`Name`),Fu(),rs(5,`th`),RC(6,`Status`),Fu(),rs(7,`th`),RC(8,`Notes`),Fu()()(),rs(9,`tbody`)(10,`tr`)(11,`td`),RC(12,`John`),Fu(),rs(13,`td`),RC(14,`Approved`),Fu(),rs(15,`td`,1),RC(16,`Notes`),Hh(17,`br`),RC(18,`1`),Hh(19,`br`),RC(20,`2`),Hh(21,`br`),Fu()(),rs(22,`tr`,2)(23,`td`),RC(24,`Jamie`),Fu(),rs(25,`td`),RC(26,`Approved`),Fu(),rs(27,`td`),RC(28,`Notes`),Hh(29,`br`),RC(30,`1`),Hh(31,`br`),RC(32,`2`),Hh(33,`br`),Fu()()()())},dependencies:[U$1,q,G],encapsulation:2,changeDetection:1})}}return n})();var Wl=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-text-alignment-example`]],standalone:!1,features:[uo$1],decls:24,vars:0,consts:[[`sui-table`,``,`suiCelled`,``],[`suiTableHeaderCell`,``,`suiTextAlignment`,`right`],[`suiTableCell`,``,`suiTextAlignment`,`right`],[`suiTableRow`,``,`suiTextAlignment`,`center`]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`)(3,`th`),RC(4,`Name`),Fu(),rs(5,`th`),RC(6,`Status`),Fu(),rs(7,`th`,1),RC(8,`Notes`),Fu()()(),rs(9,`tbody`)(10,`tr`)(11,`td`),RC(12,`John`),Fu(),rs(13,`td`),RC(14,`Approved`),Fu(),rs(15,`td`,2),RC(16,`None`),Fu()(),rs(17,`tr`,3)(18,`td`),RC(19,`Jamie`),Fu(),rs(20,`td`),RC(21,`Approved`),Fu(),rs(22,`td`,2),RC(23,`Requires call`),Fu()()()())},dependencies:[U$1,q,G,J],encapsulation:2,changeDetection:1})}}return n})();var Rl=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-striped-example`]],standalone:!1,features:[uo$1],decls:52,vars:0,consts:[[`sui-table`,``,`suiCelled`,``,`suiStriped`,``]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`)(3,`th`),RC(4,`Name`),Fu(),rs(5,`th`),RC(6,`Status`),Fu(),rs(7,`th`),RC(8,`Notes`),Fu()()(),rs(9,`tbody`)(10,`tr`)(11,`td`),RC(12,`John`),Fu(),rs(13,`td`),RC(14,`Approved`),Fu(),rs(15,`td`),RC(16,`None`),Fu()(),rs(17,`tr`)(18,`td`),RC(19,`Jamie`),Fu(),rs(20,`td`),RC(21,`Approved`),Fu(),rs(22,`td`),RC(23,`Requires call`),Fu()(),rs(24,`tr`)(25,`td`),RC(26,`Jill`),Fu(),rs(27,`td`),RC(28,`Denied`),Fu(),rs(29,`td`),RC(30,`None`),Fu()(),rs(31,`tr`)(32,`td`),RC(33,`John`),Fu(),rs(34,`td`),RC(35,`Approved`),Fu(),rs(36,`td`),RC(37,`None`),Fu()(),rs(38,`tr`)(39,`td`),RC(40,`Jamie`),Fu(),rs(41,`td`),RC(42,`Approved`),Fu(),rs(43,`td`),RC(44,`Requires call`),Fu()(),rs(45,`tr`)(46,`td`),RC(47,`Jill`),Fu(),rs(48,`td`),RC(49,`Denied`),Fu(),rs(50,`td`),RC(51,`None`),Fu()()()())},dependencies:[U$1],encapsulation:2,changeDetection:1})}}return n})();var Pl=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-celled-example`]],standalone:!1,features:[uo$1],decls:31,vars:0,consts:[[`sui-table`,``,`suiCelled`,``]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`)(3,`th`),RC(4,`Name`),Fu(),rs(5,`th`),RC(6,`Status`),Fu(),rs(7,`th`),RC(8,`Notes`),Fu()()(),rs(9,`tbody`)(10,`tr`)(11,`td`),RC(12,`John`),Fu(),rs(13,`td`),RC(14,`Approved`),Fu(),rs(15,`td`),RC(16,`None`),Fu()(),rs(17,`tr`)(18,`td`),RC(19,`Jamie`),Fu(),rs(20,`td`),RC(21,`Approved`),Fu(),rs(22,`td`),RC(23,`Requires call`),Fu()(),rs(24,`tr`)(25,`td`),RC(26,`Jill`),Fu(),rs(27,`td`),RC(28,`Denied`),Fu(),rs(29,`td`),RC(30,`None`),Fu()()()())},dependencies:[U$1],encapsulation:2,changeDetection:1})}}return n})();var zl=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-basic-example`]],standalone:!1,features:[uo$1],decls:62,vars:0,consts:[[`sui-table`,``,`suiBasic`,`basic`],[`sui-table`,``,`suiBasic`,`very basic`]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`)(3,`th`),RC(4,`Name`),Fu(),rs(5,`th`),RC(6,`Status`),Fu(),rs(7,`th`),RC(8,`Notes`),Fu()()(),rs(9,`tbody`)(10,`tr`)(11,`td`),RC(12,`John`),Fu(),rs(13,`td`),RC(14,`Approved`),Fu(),rs(15,`td`),RC(16,`None`),Fu()(),rs(17,`tr`)(18,`td`),RC(19,`Jamie`),Fu(),rs(20,`td`),RC(21,`Approved`),Fu(),rs(22,`td`),RC(23,`Requires call`),Fu()(),rs(24,`tr`)(25,`td`),RC(26,`Jill`),Fu(),rs(27,`td`),RC(28,`Denied`),Fu(),rs(29,`td`),RC(30,`None`),Fu()()()(),rs(31,`table`,1)(32,`thead`)(33,`tr`)(34,`th`),RC(35,`Name`),Fu(),rs(36,`th`),RC(37,`Status`),Fu(),rs(38,`th`),RC(39,`Notes`),Fu()()(),rs(40,`tbody`)(41,`tr`)(42,`td`),RC(43,`John`),Fu(),rs(44,`td`),RC(45,`Approved`),Fu(),rs(46,`td`),RC(47,`None`),Fu()(),rs(48,`tr`)(49,`td`),RC(50,`Jamie`),Fu(),rs(51,`td`),RC(52,`Approved`),Fu(),rs(53,`td`),RC(54,`Requires call`),Fu()(),rs(55,`tr`)(56,`td`),RC(57,`Jill`),Fu(),rs(58,`td`),RC(59,`Denied`),Fu(),rs(60,`td`),RC(61,`None`),Fu()()()())},dependencies:[U$1],encapsulation:2,changeDetection:1})}}return n})();var Jl=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-collapsing-cell-example`]],standalone:!1,features:[uo$1],decls:26,vars:0,consts:[[`sui-table`,``,`suiCelled`,``],[`suiTableCell`,``,`suiCollapsing`,``],[`sui-icon`,``,`suiIconType`,`folder`],[`sui-icon`,``,`suiIconType`,`file outline`]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`)(3,`th`),RC(4,`Name`),Fu(),rs(5,`th`),RC(6,`Notes`),Fu()()(),rs(7,`tbody`)(8,`tr`)(9,`td`,1),Hh(10,`i`,2),RC(11,` node_modules`),Fu(),rs(12,`td`),RC(13,`Initial commit`),Fu()(),rs(14,`tr`)(15,`td`,1),Hh(16,`i`,2),RC(17,` test`),Fu(),rs(18,`td`),RC(19,`Initial commit`),Fu()(),rs(20,`tr`)(21,`td`,1),Hh(22,`i`,3),RC(23,` Makefile`),Fu(),rs(24,`td`),RC(25,`Initial commit`),Fu()()()())},dependencies:[we,U$1,G],encapsulation:2,changeDetection:1})}}return n})();var Ll=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-column-width-example`]],standalone:!1,features:[uo$1],decls:23,vars:0,consts:[[`sui-table`,``,`suiCelled`,``],[`suiTableHeaderCell`,``,`suiWidth`,`ten`],[`suiTableHeaderCell`,``,`suiWidth`,`six`]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`)(3,`th`,1),RC(4,`Name`),Fu(),rs(5,`th`,2),RC(6,`Status`),Fu()()(),rs(7,`tbody`)(8,`tr`)(9,`td`),RC(10,`John`),Fu(),rs(11,`td`),RC(12,`Approved`),Fu()(),rs(13,`tr`)(14,`td`),RC(15,`Jamie`),Fu(),rs(16,`td`),RC(17,`Approved`),Fu()(),rs(18,`tr`)(19,`td`),RC(20,`Jill`),Fu(),rs(21,`td`),RC(22,`Denied`),Fu()()()())},dependencies:[U$1,J],encapsulation:2,changeDetection:1})}}return n})();var Hl=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-column-count-example`]],standalone:!1,features:[uo$1],decls:31,vars:0,consts:[[`sui-table`,``,`suiCelled`,``,`suiWidth`,`three`]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`)(3,`th`),RC(4,`Name`),Fu(),rs(5,`th`),RC(6,`Status`),Fu(),rs(7,`th`),RC(8,`Notes`),Fu()()(),rs(9,`tbody`)(10,`tr`)(11,`td`),RC(12,`John`),Fu(),rs(13,`td`),RC(14,`Approved`),Fu(),rs(15,`td`),RC(16,`None`),Fu()(),rs(17,`tr`)(18,`td`),RC(19,`Jamie`),Fu(),rs(20,`td`),RC(21,`Approved`),Fu(),rs(22,`td`),RC(23,`Requires call`),Fu()(),rs(24,`tr`)(25,`td`),RC(26,`Jill`),Fu(),rs(27,`td`),RC(28,`Denied`),Fu(),rs(29,`td`),RC(30,`None`),Fu()()()())},dependencies:[U$1],encapsulation:2,changeDetection:1})}}return n})();var Vl=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-collapsing-example`]],standalone:!1,features:[uo$1],decls:31,vars:0,consts:[[`sui-table`,``,`suiCelled`,``,`suiCollapsing`,``]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`)(3,`th`),RC(4,`Name`),Fu(),rs(5,`th`),RC(6,`Status`),Fu(),rs(7,`th`),RC(8,`Notes`),Fu()()(),rs(9,`tbody`)(10,`tr`)(11,`td`),RC(12,`John`),Fu(),rs(13,`td`),RC(14,`Approved`),Fu(),rs(15,`td`),RC(16,`None`),Fu()(),rs(17,`tr`)(18,`td`),RC(19,`Jamie`),Fu(),rs(20,`td`),RC(21,`Approved`),Fu(),rs(22,`td`),RC(23,`Requires call`),Fu()(),rs(24,`tr`)(25,`td`),RC(26,`Jill`),Fu(),rs(27,`td`),RC(28,`Denied`),Fu(),rs(29,`td`),RC(30,`None`),Fu()()()())},dependencies:[U$1],encapsulation:2,changeDetection:1})}}return n})();var ql=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-colored-example`]],standalone:!1,features:[uo$1],decls:144,vars:0,consts:[[`sui-table`,``,`suiColour`,`red`],[`sui-table`,``,`suiColour`,`orange`],[`sui-table`,``,`suiColour`,`yellow`],[`sui-table`,``,`suiColour`,`green`],[`sui-table`,``,`suiColour`,`teal`],[`sui-table`,``,`suiColour`,`blue`]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`)(3,`th`),RC(4,`Name`),Fu(),rs(5,`th`),RC(6,`Status`),Fu(),rs(7,`th`),RC(8,`Notes`),Fu()()(),rs(9,`tbody`)(10,`tr`)(11,`td`),RC(12,`John`),Fu(),rs(13,`td`),RC(14,`Approved`),Fu(),rs(15,`td`),RC(16,`None`),Fu()(),rs(17,`tr`)(18,`td`),RC(19,`Jamie`),Fu(),rs(20,`td`),RC(21,`Approved`),Fu(),rs(22,`td`),RC(23,`Requires call`),Fu()()()(),rs(24,`table`,1)(25,`thead`)(26,`tr`)(27,`th`),RC(28,`Name`),Fu(),rs(29,`th`),RC(30,`Status`),Fu(),rs(31,`th`),RC(32,`Notes`),Fu()()(),rs(33,`tbody`)(34,`tr`)(35,`td`),RC(36,`John`),Fu(),rs(37,`td`),RC(38,`Approved`),Fu(),rs(39,`td`),RC(40,`None`),Fu()(),rs(41,`tr`)(42,`td`),RC(43,`Jamie`),Fu(),rs(44,`td`),RC(45,`Approved`),Fu(),rs(46,`td`),RC(47,`Requires call`),Fu()()()(),rs(48,`table`,2)(49,`thead`)(50,`tr`)(51,`th`),RC(52,`Name`),Fu(),rs(53,`th`),RC(54,`Status`),Fu(),rs(55,`th`),RC(56,`Notes`),Fu()()(),rs(57,`tbody`)(58,`tr`)(59,`td`),RC(60,`John`),Fu(),rs(61,`td`),RC(62,`Approved`),Fu(),rs(63,`td`),RC(64,`None`),Fu()(),rs(65,`tr`)(66,`td`),RC(67,`Jamie`),Fu(),rs(68,`td`),RC(69,`Approved`),Fu(),rs(70,`td`),RC(71,`Requires call`),Fu()()()(),rs(72,`table`,3)(73,`thead`)(74,`tr`)(75,`th`),RC(76,`Name`),Fu(),rs(77,`th`),RC(78,`Status`),Fu(),rs(79,`th`),RC(80,`Notes`),Fu()()(),rs(81,`tbody`)(82,`tr`)(83,`td`),RC(84,`John`),Fu(),rs(85,`td`),RC(86,`Approved`),Fu(),rs(87,`td`),RC(88,`None`),Fu()(),rs(89,`tr`)(90,`td`),RC(91,`Jamie`),Fu(),rs(92,`td`),RC(93,`Approved`),Fu(),rs(94,`td`),RC(95,`Requires call`),Fu()()()(),rs(96,`table`,4)(97,`thead`)(98,`tr`)(99,`th`),RC(100,`Name`),Fu(),rs(101,`th`),RC(102,`Status`),Fu(),rs(103,`th`),RC(104,`Notes`),Fu()()(),rs(105,`tbody`)(106,`tr`)(107,`td`),RC(108,`John`),Fu(),rs(109,`td`),RC(110,`Approved`),Fu(),rs(111,`td`),RC(112,`None`),Fu()(),rs(113,`tr`)(114,`td`),RC(115,`Jamie`),Fu(),rs(116,`td`),RC(117,`Approved`),Fu(),rs(118,`td`),RC(119,`Requires call`),Fu()()()(),rs(120,`table`,5)(121,`thead`)(122,`tr`)(123,`th`),RC(124,`Name`),Fu(),rs(125,`th`),RC(126,`Status`),Fu(),rs(127,`th`),RC(128,`Notes`),Fu()()(),rs(129,`tbody`)(130,`tr`)(131,`td`),RC(132,`John`),Fu(),rs(133,`td`),RC(134,`Approved`),Fu(),rs(135,`td`),RC(136,`None`),Fu()(),rs(137,`tr`)(138,`td`),RC(139,`Jamie`),Fu(),rs(140,`td`),RC(141,`Approved`),Fu(),rs(142,`td`),RC(143,`Requires call`),Fu()()()())},dependencies:[U$1],encapsulation:2,changeDetection:1})}}return n})();var Ol=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-inverted-example`]],standalone:!1,features:[uo$1],decls:62,vars:0,consts:[[`sui-table`,``,`suiInverted`,``],[`sui-table`,``,`suiInverted`,``,`suiColour`,`teal`]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`)(3,`th`),RC(4,`Name`),Fu(),rs(5,`th`),RC(6,`Status`),Fu(),rs(7,`th`),RC(8,`Notes`),Fu()()(),rs(9,`tbody`)(10,`tr`)(11,`td`),RC(12,`John`),Fu(),rs(13,`td`),RC(14,`Approved`),Fu(),rs(15,`td`),RC(16,`None`),Fu()(),rs(17,`tr`)(18,`td`),RC(19,`Jamie`),Fu(),rs(20,`td`),RC(21,`Approved`),Fu(),rs(22,`td`),RC(23,`Requires call`),Fu()(),rs(24,`tr`)(25,`td`),RC(26,`Jill`),Fu(),rs(27,`td`),RC(28,`Denied`),Fu(),rs(29,`td`),RC(30,`None`),Fu()()()(),rs(31,`table`,1)(32,`thead`)(33,`tr`)(34,`th`),RC(35,`Name`),Fu(),rs(36,`th`),RC(37,`Status`),Fu(),rs(38,`th`),RC(39,`Notes`),Fu()()(),rs(40,`tbody`)(41,`tr`)(42,`td`),RC(43,`John`),Fu(),rs(44,`td`),RC(45,`Approved`),Fu(),rs(46,`td`),RC(47,`None`),Fu()(),rs(48,`tr`)(49,`td`),RC(50,`Jamie`),Fu(),rs(51,`td`),RC(52,`Approved`),Fu(),rs(53,`td`),RC(54,`Requires call`),Fu()(),rs(55,`tr`)(56,`td`),RC(57,`Jill`),Fu(),rs(58,`td`),RC(59,`Denied`),Fu(),rs(60,`td`),RC(61,`None`),Fu()()()())},dependencies:[U$1],encapsulation:2,changeDetection:1})}}return n})();var Ul=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-sortable-example`]],standalone:!1,features:[uo$1],decls:12,vars:3,consts:[[`sui-table`,``,`suiCelled`,``,`suiSortable`,``],[`suiTableHeaderCell`,``,3,`click`,`suiSorted`]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`)(3,`th`,1),Wh(`click`,function(){return d.sort(`name`)}),RC(4,`Name`),Fu(),rs(5,`th`,1),Wh(`click`,function(){return d.sort(`age`)}),RC(6,`Age`),Fu(),rs(7,`th`,1),Wh(`click`,function(){return d.sort(`job`)}),RC(8,`Job`),Fu()()(),rs(9,`tbody`),qI(10,L0,7,3,`tr`,null,J0),Fu()()),l&2&&(HD(3),Bh(`suiSorted`,d.sortedBy(`name`)),HD(2),Bh(`suiSorted`,d.sortedBy(`age`)),HD(2),Bh(`suiSorted`,d.sortedBy(`job`)),HD(3),ZI(d.people))},dependencies:[U$1,J],encapsulation:2,changeDetection:1})}}return n})();var jl=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-full-width-example`]],standalone:!1,features:[uo$1],decls:29,vars:0,consts:[[`sui-table`,``,`suiCelled`,``,`suiDefinition`,``,`suiCompact`,`compact`],[1,`full-width`],[`suiTableCell`,``,`suiCollapsing`,``],[`colspan`,`2`],[`sui-button`,``,`suiSize`,`small`,`suiEmphasis`,`primary`]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`,1)(2,`tr`),Hh(3,`th`),rs(4,`th`),RC(5,`Name`),Fu(),rs(6,`th`),RC(7,`Registration Date`),Fu()()(),rs(8,`tbody`)(9,`tr`)(10,`td`,2),RC(11,`1`),Fu(),rs(12,`td`),RC(13,`John Lilki`),Fu(),rs(14,`td`),RC(15,`September 14, 2013`),Fu()(),rs(16,`tr`)(17,`td`,2),RC(18,`2`),Fu(),rs(19,`td`),RC(20,`Jamie Harington`),Fu(),rs(21,`td`),RC(22,`January 11, 2014`),Fu()()(),rs(23,`tfoot`,1)(24,`tr`),Hh(25,`th`),rs(26,`th`,3)(27,`div`,4),RC(28,`Approve`),Fu()()()()())},dependencies:[U$1,G,Ii$1],encapsulation:2,changeDetection:1})}}return n})();var Yl=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-padded-example`]],standalone:!1,features:[uo$1],decls:62,vars:0,consts:[[`sui-table`,``,`suiCelled`,``,`suiPadded`,`padded`],[`sui-table`,``,`suiCelled`,``,`suiPadded`,`very padded`]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`)(3,`th`),RC(4,`Name`),Fu(),rs(5,`th`),RC(6,`Status`),Fu(),rs(7,`th`),RC(8,`Notes`),Fu()()(),rs(9,`tbody`)(10,`tr`)(11,`td`),RC(12,`John`),Fu(),rs(13,`td`),RC(14,`Approved`),Fu(),rs(15,`td`),RC(16,`None`),Fu()(),rs(17,`tr`)(18,`td`),RC(19,`Jamie`),Fu(),rs(20,`td`),RC(21,`Approved`),Fu(),rs(22,`td`),RC(23,`Requires call`),Fu()(),rs(24,`tr`)(25,`td`),RC(26,`Jill`),Fu(),rs(27,`td`),RC(28,`Denied`),Fu(),rs(29,`td`),RC(30,`None`),Fu()()()(),rs(31,`table`,1)(32,`thead`)(33,`tr`)(34,`th`),RC(35,`Name`),Fu(),rs(36,`th`),RC(37,`Status`),Fu(),rs(38,`th`),RC(39,`Notes`),Fu()()(),rs(40,`tbody`)(41,`tr`)(42,`td`),RC(43,`John`),Fu(),rs(44,`td`),RC(45,`Approved`),Fu(),rs(46,`td`),RC(47,`None`),Fu()(),rs(48,`tr`)(49,`td`),RC(50,`Jamie`),Fu(),rs(51,`td`),RC(52,`Approved`),Fu(),rs(53,`td`),RC(54,`Requires call`),Fu()(),rs(55,`tr`)(56,`td`),RC(57,`Jill`),Fu(),rs(58,`td`),RC(59,`Denied`),Fu(),rs(60,`td`),RC(61,`None`),Fu()()()())},dependencies:[U$1],encapsulation:2,changeDetection:1})}}return n})();var Xl=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-compact-example`]],standalone:!1,features:[uo$1],decls:62,vars:0,consts:[[`sui-table`,``,`suiCelled`,``,`suiCompact`,`compact`],[`sui-table`,``,`suiCelled`,``,`suiCompact`,`very compact`]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`)(3,`th`),RC(4,`Name`),Fu(),rs(5,`th`),RC(6,`Status`),Fu(),rs(7,`th`),RC(8,`Notes`),Fu()()(),rs(9,`tbody`)(10,`tr`)(11,`td`),RC(12,`John`),Fu(),rs(13,`td`),RC(14,`Approved`),Fu(),rs(15,`td`),RC(16,`None`),Fu()(),rs(17,`tr`)(18,`td`),RC(19,`Jamie`),Fu(),rs(20,`td`),RC(21,`Approved`),Fu(),rs(22,`td`),RC(23,`Requires call`),Fu()(),rs(24,`tr`)(25,`td`),RC(26,`Jill`),Fu(),rs(27,`td`),RC(28,`Denied`),Fu(),rs(29,`td`),RC(30,`None`),Fu()()()(),rs(31,`table`,1)(32,`thead`)(33,`tr`)(34,`th`),RC(35,`Name`),Fu(),rs(36,`th`),RC(37,`Status`),Fu(),rs(38,`th`),RC(39,`Notes`),Fu()()(),rs(40,`tbody`)(41,`tr`)(42,`td`),RC(43,`John`),Fu(),rs(44,`td`),RC(45,`Approved`),Fu(),rs(46,`td`),RC(47,`None`),Fu()(),rs(48,`tr`)(49,`td`),RC(50,`Jamie`),Fu(),rs(51,`td`),RC(52,`Approved`),Fu(),rs(53,`td`),RC(54,`Requires call`),Fu()(),rs(55,`tr`)(56,`td`),RC(57,`Jill`),Fu(),rs(58,`td`),RC(59,`Denied`),Fu(),rs(60,`td`),RC(61,`None`),Fu()()()())},dependencies:[U$1],encapsulation:2,changeDetection:1})}}return n})();var $l=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-size-example`]],standalone:!1,features:[uo$1],decls:62,vars:0,consts:[[`sui-table`,``,`suiSize`,`small`],[`sui-table`,``,`suiSize`,`large`]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`)(3,`th`),RC(4,`Name`),Fu(),rs(5,`th`),RC(6,`Status`),Fu(),rs(7,`th`),RC(8,`Notes`),Fu()()(),rs(9,`tbody`)(10,`tr`)(11,`td`),RC(12,`John`),Fu(),rs(13,`td`),RC(14,`Approved`),Fu(),rs(15,`td`),RC(16,`None`),Fu()(),rs(17,`tr`)(18,`td`),RC(19,`Jamie`),Fu(),rs(20,`td`),RC(21,`Approved`),Fu(),rs(22,`td`),RC(23,`Requires call`),Fu()(),rs(24,`tr`)(25,`td`),RC(26,`Jill`),Fu(),rs(27,`td`),RC(28,`Denied`),Fu(),rs(29,`td`),RC(30,`None`),Fu()()()(),rs(31,`table`,1)(32,`thead`)(33,`tr`)(34,`th`),RC(35,`Name`),Fu(),rs(36,`th`),RC(37,`Status`),Fu(),rs(38,`th`),RC(39,`Notes`),Fu()()(),rs(40,`tbody`)(41,`tr`)(42,`td`),RC(43,`John`),Fu(),rs(44,`td`),RC(45,`Approved`),Fu(),rs(46,`td`),RC(47,`None`),Fu()(),rs(48,`tr`)(49,`td`),RC(50,`Jamie`),Fu(),rs(51,`td`),RC(52,`Approved`),Fu(),rs(53,`td`),RC(54,`Requires call`),Fu()(),rs(55,`tr`)(56,`td`),RC(57,`Jill`),Fu(),rs(58,`td`),RC(59,`Denied`),Fu(),rs(60,`td`),RC(61,`None`),Fu()()()())},dependencies:[U$1],encapsulation:2,changeDetection:1})}}return n})();var Kl=(()=>{class n extends F{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table-attached-example`]],standalone:!1,features:[uo$1],decls:51,vars:0,consts:[[`sui-table`,``,`suiAttached`,`top attached`],[`sui-table`,``,`suiAttached`,`attached`],[`sui-table`,``,`suiAttached`,`bottom attached`]],template:function(l,d){l&1&&(rs(0,`table`,0)(1,`thead`)(2,`tr`)(3,`th`),RC(4,`Name`),Fu(),rs(5,`th`),RC(6,`Status`),Fu(),rs(7,`th`),RC(8,`Notes`),Fu()()(),rs(9,`tbody`)(10,`tr`)(11,`td`),RC(12,`John`),Fu(),rs(13,`td`),RC(14,`Approved`),Fu(),rs(15,`td`),RC(16,`None`),Fu()()()(),rs(17,`table`,1)(18,`thead`)(19,`tr`)(20,`th`),RC(21,`Name`),Fu(),rs(22,`th`),RC(23,`Status`),Fu(),rs(24,`th`),RC(25,`Notes`),Fu()()(),rs(26,`tbody`)(27,`tr`)(28,`td`),RC(29,`Jamie`),Fu(),rs(30,`td`),RC(31,`Approved`),Fu(),rs(32,`td`),RC(33,`Requires call`),Fu()()()(),rs(34,`table`,2)(35,`thead`)(36,`tr`)(37,`th`),RC(38,`Name`),Fu(),rs(39,`th`),RC(40,`Status`),Fu(),rs(41,`th`),RC(42,`Notes`),Fu()()(),rs(43,`tbody`)(44,`tr`)(45,`td`),RC(46,`Jill`),Fu(),rs(47,`td`),RC(48,`Denied`),Fu(),rs(49,`td`),RC(50,`None`),Fu()()()())},dependencies:[U$1],encapsulation:2,changeDetection:1})}}return n})();function V0(n,s){n&1&&Hh(0,`doc-table-table-example`)}function q0(n,s){n&1&&Hh(0,`doc-table-definition-example`)}function O0(n,s){n&1&&Hh(0,`doc-table-structured-example`)}function U0(n,s){n&1&&Hh(0,`doc-table-positive-negative-example`)}function j0(n,s){n&1&&Hh(0,`doc-table-error-example`)}function Y0(n,s){n&1&&Hh(0,`doc-table-warning-example`)}function X0(n,s){n&1&&Hh(0,`doc-table-active-example`)}function $0(n,s){n&1&&Hh(0,`doc-table-disabled-example`)}function K0(n,s){n&1&&Hh(0,`doc-table-single-line-example`)}function Q0(n,s){n&1&&Hh(0,`doc-table-fixed-example`)}function Z0(n,s){n&1&&Hh(0,`doc-table-stacking-example`)}function ec(n,s){n&1&&Hh(0,`doc-table-selectable-row-example`)}function tc(n,s){n&1&&Hh(0,`doc-table-selectable-cell-example`)}function ic(n,s){n&1&&Hh(0,`doc-table-vertical-alignment-example`)}function nc(n,s){n&1&&Hh(0,`doc-table-text-alignment-example`)}function ac(n,s){n&1&&Hh(0,`doc-table-striped-example`)}function lc(n,s){n&1&&Hh(0,`doc-table-celled-example`)}function dc(n,s){n&1&&Hh(0,`doc-table-basic-example`)}function rc(n,s){n&1&&Hh(0,`doc-table-collapsing-cell-example`)}function mc(n,s){n&1&&Hh(0,`doc-table-column-width-example`)}function oc(n,s){n&1&&Hh(0,`doc-table-column-count-example`)}function sc(n,s){n&1&&Hh(0,`doc-table-collapsing-example`)}function cc(n,s){n&1&&Hh(0,`doc-table-colored-example`)}function pc(n,s){n&1&&Hh(0,`doc-table-inverted-example`)}function uc(n,s){n&1&&Hh(0,`doc-table-sortable-example`)}function vc(n,s){n&1&&Hh(0,`doc-table-full-width-example`)}function xc(n,s){n&1&&Hh(0,`doc-table-padded-example`)}function Sc(n,s){n&1&&Hh(0,`doc-table-compact-example`)}function hc(n,s){n&1&&Hh(0,`doc-table-size-example`)}function fc(n,s){n&1&&Hh(0,`doc-table-attached-example`)}function Ec(n,s){if(n&1&&(rs(0,`div`)(1,`h2`,2),RC(2,`Types`),Fu(),rs(3,`doc-code-sample`,3)(4,`h3`,4),RC(5,`Table`),Fu(),rs(6,`p`),RC(7,`A standard table`),Fu(),Lh(8,V0,1,0,`ng-template`,5),Fu(),rs(9,`doc-code-sample`,3)(10,`h3`,4),RC(11,`Definition`),Fu(),rs(12,`p`),RC(13,`A table may be formatted to emphasize a first column that defines a rows content`),Fu(),Lh(14,q0,1,0,`ng-template`,5),Fu(),rs(15,`doc-code-sample`,3)(16,`h3`,4),RC(17,`Structured`),Fu(),rs(18,`p`),RC(19,`A table can be formatted to display complex structured data`),Fu(),Lh(20,O0,1,0,`ng-template`,5),Fu(),Hh(21,`br`),rs(22,`h2`,2),RC(23,`States`),Fu(),rs(24,`doc-code-sample`,3)(25,`h3`,4),RC(26,`Positive / Negative`),Fu(),rs(27,`p`),RC(28,`A cell or row may let a user know whether a value is good or bad`),Fu(),Lh(29,U0,1,0,`ng-template`,5),Fu(),rs(30,`doc-code-sample`,3)(31,`h3`,4),RC(32,`Error`),Fu(),rs(33,`p`),RC(34,`A cell or row may call attention to an error or a negative value`),Fu(),Lh(35,j0,1,0,`ng-template`,5),Fu(),rs(36,`doc-code-sample`,3)(37,`h3`,4),RC(38,`Warning`),Fu(),rs(39,`p`),RC(40,`A cell or row may warn a user`),Fu(),Lh(41,Y0,1,0,`ng-template`,5),Fu(),rs(42,`doc-code-sample`,3)(43,`h3`,4),RC(44,`Active`),Fu(),rs(45,`p`),RC(46,`A cell or row can be active or selected by a user`),Fu(),Lh(47,X0,1,0,`ng-template`,5),Fu(),rs(48,`doc-code-sample`,3)(49,`h3`,4),RC(50,`Disabled`),Fu(),rs(51,`p`),RC(52,`A cell can be disabled`),Fu(),Lh(53,$0,1,0,`ng-template`,5),Fu(),Hh(54,`br`),rs(55,`h2`,2),RC(56,`Variations`),Fu(),rs(57,`doc-code-sample`,3)(58,`h3`,4),RC(59,`Single Line`),Fu(),rs(60,`p`),RC(61,`A table can specify that its cell contents should remain on a single line and not wrap`),Fu(),Lh(62,K0,1,0,`ng-template`,5),Fu(),rs(63,`doc-code-sample`,3)(64,`h3`,4),RC(65,`Fixed`),Fu(),rs(66,`p`),RC(67,`A table can use table-layout: fixed a special faster form of table rendering that does not resize table cells based on content`),Fu(),rs(68,`div`,6),RC(69,` Fixed tables will automatically ellipsis overflowing text. Use `),rs(70,`code`),RC(71,`suiSingleLine`),Fu(),RC(72,` to prevent wrapping. `),Fu(),Lh(73,Q0,1,0,`ng-template`,5),Fu(),rs(74,`doc-code-sample`,3)(75,`h3`,4),RC(76,`Stacking`),Fu(),rs(77,`p`),RC(78,`A table can specify how it stacks table content responsively`),Fu(),rs(79,`div`,6),RC(80,` Tables are stackable on mobile by default. Use `),rs(81,`code`),RC(82,`unstackable`),Fu(),RC(83,` to prevent this, or `),rs(84,`code`),RC(85,`tablet stackable`),Fu(),RC(86,` to also stack on tablets. `),Fu(),Lh(87,Z0,1,0,`ng-template`,5),Fu(),rs(88,`doc-code-sample`,3)(89,`h3`,4),RC(90,`Selectable Row`),Fu(),rs(91,`p`),RC(92,`A table can have its rows appear selectable`),Fu(),Lh(93,ec,1,0,`ng-template`,5),Fu(),rs(94,`doc-code-sample`,3)(95,`h3`,4),RC(96,`Selectable Cell`),Fu(),rs(97,`p`),RC(98,`A table cell can be selectable`),Fu(),rs(99,`div`,6),RC(100,` A selectable cell requires a link inside it to size the click area. `),Fu(),Lh(101,tc,1,0,`ng-template`,5),Fu(),rs(102,`doc-code-sample`,3)(103,`h3`,4),RC(104,`Vertical Alignment`),Fu(),rs(105,`p`),RC(106,`A table header, row, or cell can adjust its vertical alignment`),Fu(),Lh(107,ic,1,0,`ng-template`,5),Fu(),rs(108,`doc-code-sample`,3)(109,`h3`,4),RC(110,`Text Alignment`),Fu(),rs(111,`p`),RC(112,`A table header, row, or cell can adjust its text alignment`),Fu(),Lh(113,nc,1,0,`ng-template`,5),Fu(),rs(114,`doc-code-sample`,3)(115,`h3`,4),RC(116,`Striped`),Fu(),rs(117,`p`),RC(118,`A table can stripe alternate rows of content with a darker color to increase contrast`),Fu(),Lh(119,ac,1,0,`ng-template`,5),Fu(),rs(120,`doc-code-sample`,3)(121,`h3`,4),RC(122,`Celled`),Fu(),rs(123,`p`),RC(124,`A table may be divided each row into separate cells`),Fu(),Lh(125,lc,1,0,`ng-template`,5),Fu(),rs(126,`doc-code-sample`,3)(127,`h3`,4),RC(128,`Basic`),Fu(),rs(129,`p`),RC(130,`A table can reduce its complexity to increase readability`),Fu(),Lh(131,dc,1,0,`ng-template`,5),Fu(),rs(132,`doc-code-sample`,3)(133,`h3`,4),RC(134,`Collapsing Cell`),Fu(),rs(135,`p`),RC(136,`A cell can be collapsing so that it only uses as much space as required`),Fu(),Lh(137,rc,1,0,`ng-template`,5),Fu(),rs(138,`doc-code-sample`,3)(139,`h3`,4),RC(140,`Column Width`),Fu(),rs(141,`p`),RC(142,`A table can specify the width of individual columns independently`),Fu(),Lh(143,mc,1,0,`ng-template`,5),Fu(),rs(144,`doc-code-sample`,3)(145,`h3`,4),RC(146,`Column Count`),Fu(),rs(147,`p`),RC(148,`A table can specify its column count to divide its content evenly`),Fu(),Lh(149,oc,1,0,`ng-template`,5),Fu(),rs(150,`doc-code-sample`,3)(151,`h3`,4),RC(152,`Collapsing`),Fu(),rs(153,`p`),RC(154,`A table can be collapsing, taking up only as much space as its rows`),Fu(),Lh(155,sc,1,0,`ng-template`,5),Fu(),rs(156,`doc-code-sample`,3)(157,`h3`,4),RC(158,`Colored`),Fu(),rs(159,`p`),RC(160,`A table can be given a color to distinguish it from other tables`),Fu(),rs(161,`div`,6),RC(162,` Any of the colours `),rs(163,`span`,7),RC(164,`'red'`),Fu(),RC(165,` | `),rs(166,`span`,7),RC(167,`'orange'`),Fu(),RC(168,` | `),rs(169,`span`,7),RC(170,`'yellow'`),Fu(),RC(171,` | `),rs(172,`span`,7),RC(173,`'olive'`),Fu(),RC(174,` | `),rs(175,`span`,7),RC(176,`'green'`),Fu(),RC(177,` | `),rs(178,`span`,7),RC(179,`'teal'`),Fu(),RC(180,` | `),rs(181,`span`,7),RC(182,`'blue'`),Fu(),RC(183,` | `),rs(184,`span`,7),RC(185,`'violet'`),Fu(),RC(186,` | `),rs(187,`span`,7),RC(188,`'purple'`),Fu(),RC(189,` | `),rs(190,`span`,7),RC(191,`'pink'`),Fu(),RC(192,` | `),rs(193,`span`,7),RC(194,`'brown'`),Fu(),RC(195,` | `),rs(196,`span`,7),RC(197,`'grey'`),Fu(),RC(198,` | `),rs(199,`span`,7),RC(200,`'black'`),Fu(),RC(201,` can be used. `),Fu(),Lh(202,cc,1,0,`ng-template`,5),Fu(),rs(203,`doc-code-sample`,3)(204,`h3`,4),RC(205,`Inverted`),Fu(),rs(206,`p`),RC(207,`A table's colors can be inverted`),Fu(),Lh(208,pc,1,0,`ng-template`,5),Fu(),rs(209,`doc-code-sample`,8)(210,`h3`,4),RC(211,`Sortable`),Fu(),rs(212,`p`),RC(213,`A table may allow a user to sort contents by clicking on a table header`),Fu(),rs(214,`div`,6),RC(215,` Sorting is done by your component; `),rs(216,`code`),RC(217,`suiSorted`),Fu(),RC(218,` only shows the current sort direction on the header. `),Fu(),Lh(219,uc,1,0,`ng-template`,5),Fu(),rs(220,`doc-code-sample`,3)(221,`h3`,4),RC(222,`Full-Width Header / Footer`),Fu(),rs(223,`p`),RC(224,`A definition table can have a full width header or footer, filling in the gap left by the first column`),Fu(),rs(225,`div`,6),RC(226,` Add the `),rs(227,`code`),RC(228,`full-width`),Fu(),RC(229,` class to a `),rs(230,`code`),RC(231,`thead`),Fu(),RC(232,` or `),rs(233,`code`),RC(234,`tfoot`),Fu(),RC(235,`. `),Fu(),Lh(236,vc,1,0,`ng-template`,5),Fu(),rs(237,`doc-code-sample`,3)(238,`h3`,4),RC(239,`Padded`),Fu(),rs(240,`p`),RC(241,`A table may sometimes need to be more padded for legibility`),Fu(),Lh(242,xc,1,0,`ng-template`,5),Fu(),rs(243,`doc-code-sample`,3)(244,`h3`,4),RC(245,`Compact`),Fu(),rs(246,`p`),RC(247,`A table may sometimes need to be more compact to make more rows visible at a time`),Fu(),Lh(248,Sc,1,0,`ng-template`,5),Fu(),rs(249,`doc-code-sample`,3)(250,`h3`,4),RC(251,`Size`),Fu(),rs(252,`p`),RC(253,`A table can also be small or large`),Fu(),Lh(254,hc,1,0,`ng-template`,5),Fu(),rs(255,`doc-code-sample`,3)(256,`h3`,4),RC(257,`Attached`),Fu(),rs(258,`p`),RC(259,`A table can be attached to other content on a page`),Fu(),Lh(260,fc,1,0,`ng-template`,5),Fu()()),n&2){let a=tC();HD(3),Bh(`templateCode`,a.snippetTable),HD(6),Bh(`templateCode`,a.snippetDefinition),HD(6),Bh(`templateCode`,a.snippetStructured),HD(9),Bh(`templateCode`,a.snippetPositiveNegative),HD(6),Bh(`templateCode`,a.snippetError),HD(6),Bh(`templateCode`,a.snippetWarning),HD(6),Bh(`templateCode`,a.snippetActive),HD(6),Bh(`templateCode`,a.snippetDisabled),HD(9),Bh(`templateCode`,a.snippetSingleLine),HD(6),Bh(`templateCode`,a.snippetFixed),HD(11),Bh(`templateCode`,a.snippetStacking),HD(14),Bh(`templateCode`,a.snippetSelectableRow),HD(6),Bh(`templateCode`,a.snippetSelectableCell),HD(8),Bh(`templateCode`,a.snippetVerticalAlignment),HD(6),Bh(`templateCode`,a.snippetTextAlignment),HD(6),Bh(`templateCode`,a.snippetStriped),HD(6),Bh(`templateCode`,a.snippetCelled),HD(6),Bh(`templateCode`,a.snippetBasic),HD(6),Bh(`templateCode`,a.snippetCollapsingCell),HD(6),Bh(`templateCode`,a.snippetColumnWidth),HD(6),Bh(`templateCode`,a.snippetColumnCount),HD(6),Bh(`templateCode`,a.snippetCollapsing),HD(6),Bh(`templateCode`,a.snippetColored),HD(47),Bh(`templateCode`,a.snippetInverted),HD(6),Bh(`templateCode`,a.snippetSortable)(`componentCode`,a.snippetSortableTs),HD(11),Bh(`templateCode`,a.snippetFullWidth),HD(17),Bh(`templateCode`,a.snippetPadded),HD(6),Bh(`templateCode`,a.snippetCompact),HD(6),Bh(`templateCode`,a.snippetSize),HD(6),Bh(`templateCode`,a.snippetAttached)}}function gc(n,s){n&1&&(rs(0,`div`)(1,`h2`,2),RC(2,`sui-table`),Fu(),rs(3,`h4`,4),RC(4,`Properties`),Fu(),rs(5,`table`,9)(6,`thead`)(7,`tr`)(8,`th`),RC(9,`Property`),Fu(),rs(10,`th`),RC(11,`Description`),Fu(),rs(12,`th`),RC(13,`Type`),Fu(),rs(14,`th`),RC(15,`Default`),Fu()()(),rs(16,`tbody`)(17,`tr`)(18,`td`),RC(19,` suiBasic `),Fu(),rs(20,`td`),RC(21,` Reduce the complexity of the table. Allowed values are `),rs(22,`span`,7),RC(23,`'basic'`),Fu(),RC(24,` | `),rs(25,`span`,7),RC(26,`'very basic'`),Fu(),RC(27,` | `),rs(28,`span`,7),RC(29,`null`),Fu()(),rs(30,`td`)(31,`div`,10),RC(32,` string `),Fu()(),rs(33,`td`)(34,`div`,11),RC(35,` null `),Fu()()(),rs(36,`tr`)(37,`td`),RC(38,` suiWidth `),Fu(),rs(39,`td`),RC(40,` Divide the table into a number of equal columns. Allowed values are `),rs(41,`span`,7),RC(42,`'one'`),Fu(),RC(43,` through `),rs(44,`span`,7),RC(45,`'sixteen'`),Fu(),RC(46,` | `),rs(47,`span`,7),RC(48,`null`),Fu()(),rs(49,`td`)(50,`div`,10),RC(51,` string `),Fu()(),rs(52,`td`)(53,`div`,11),RC(54,` null `),Fu()()(),rs(55,`tr`)(56,`td`),RC(57,` suiColour `),Fu(),rs(58,`td`),RC(59,` Set the colour of the table. Allowed values are `),rs(60,`span`,7),RC(61,`'red'`),Fu(),RC(62,` | `),rs(63,`span`,7),RC(64,`'orange'`),Fu(),RC(65,` | `),rs(66,`span`,7),RC(67,`'yellow'`),Fu(),RC(68,` | `),rs(69,`span`,7),RC(70,`'olive'`),Fu(),RC(71,` | `),rs(72,`span`,7),RC(73,`'green'`),Fu(),RC(74,` | `),rs(75,`span`,7),RC(76,`'teal'`),Fu(),RC(77,` | `),rs(78,`span`,7),RC(79,`'blue'`),Fu(),RC(80,` | `),rs(81,`span`,7),RC(82,`'violet'`),Fu(),RC(83,` | `),rs(84,`span`,7),RC(85,`'purple'`),Fu(),RC(86,` | `),rs(87,`span`,7),RC(88,`'pink'`),Fu(),RC(89,` | `),rs(90,`span`,7),RC(91,`'brown'`),Fu(),RC(92,` | `),rs(93,`span`,7),RC(94,`'grey'`),Fu(),RC(95,` | `),rs(96,`span`,7),RC(97,`'black'`),Fu(),RC(98,` | `),rs(99,`span`,7),RC(100,`null`),Fu()(),rs(101,`td`)(102,`div`,10),RC(103,` string `),Fu()(),rs(104,`td`)(105,`div`,11),RC(106,` null `),Fu()()(),rs(107,`tr`)(108,`td`),RC(109,` suiPadded `),Fu(),rs(110,`td`),RC(111,` Increase the padding of the cells. Allowed values are `),rs(112,`span`,7),RC(113,`'padded'`),Fu(),RC(114,` | `),rs(115,`span`,7),RC(116,`'very padded'`),Fu(),RC(117,` | `),rs(118,`span`,7),RC(119,`null`),Fu()(),rs(120,`td`)(121,`div`,10),RC(122,` string `),Fu()(),rs(123,`td`)(124,`div`,11),RC(125,` null `),Fu()()(),rs(126,`tr`)(127,`td`),RC(128,` suiCompact `),Fu(),rs(129,`td`),RC(130,` Reduce the padding of the cells. Allowed values are `),rs(131,`span`,7),RC(132,`'compact'`),Fu(),RC(133,` | `),rs(134,`span`,7),RC(135,`'very compact'`),Fu(),RC(136,` | `),rs(137,`span`,7),RC(138,`null`),Fu()(),rs(139,`td`)(140,`div`,10),RC(141,` string `),Fu()(),rs(142,`td`)(143,`div`,11),RC(144,` null `),Fu()()(),rs(145,`tr`)(146,`td`),RC(147,` suiSize `),Fu(),rs(148,`td`),RC(149,` Set the size of the table. Allowed values are `),rs(150,`span`,7),RC(151,`'small'`),Fu(),RC(152,` | `),rs(153,`span`,7),RC(154,`'large'`),Fu(),RC(155,` | `),rs(156,`span`,7),RC(157,`null`),Fu()(),rs(158,`td`)(159,`div`,10),RC(160,` string `),Fu()(),rs(161,`td`)(162,`div`,11),RC(163,` null `),Fu()()(),rs(164,`tr`)(165,`td`),RC(166,` suiStacking `),Fu(),rs(167,`td`),RC(168,` Control how the table stacks responsively. Allowed values are `),rs(169,`span`,7),RC(170,`'unstackable'`),Fu(),RC(171,` | `),rs(172,`span`,7),RC(173,`'tablet stackable'`),Fu(),RC(174,` | `),rs(175,`span`,7),RC(176,`'mobile stackable'`),Fu(),RC(177,` | `),rs(178,`span`,7),RC(179,`'computer stackable'`),Fu(),RC(180,` | `),rs(181,`span`,7),RC(182,`'large screen stackable'`),Fu(),RC(183,` | `),rs(184,`span`,7),RC(185,`'tablet mobile stackable'`),Fu(),RC(186,` | `),rs(187,`span`,7),RC(188,`null`),Fu()(),rs(189,`td`)(190,`div`,10),RC(191,` string `),Fu()(),rs(192,`td`)(193,`div`,11),RC(194,` null `),Fu()()(),rs(195,`tr`)(196,`td`),RC(197,` suiAttached `),Fu(),rs(198,`td`),RC(199,` Attach the table to other content. Allowed values are `),rs(200,`span`,7),RC(201,`'top attached'`),Fu(),RC(202,` | `),rs(203,`span`,7),RC(204,`'attached'`),Fu(),RC(205,` | `),rs(206,`span`,7),RC(207,`'bottom attached'`),Fu(),RC(208,` | `),rs(209,`span`,7),RC(210,`null`),Fu()(),rs(211,`td`)(212,`div`,10),RC(213,` string `),Fu()(),rs(214,`td`)(215,`div`,11),RC(216,` null `),Fu()()(),rs(217,`tr`)(218,`td`),RC(219,` suiCelled `),Fu(),rs(220,`td`),RC(221,` Divide each row into separate cells `),Fu(),rs(222,`td`)(223,`div`,10),RC(224,` boolean `),Fu()(),rs(225,`td`)(226,`div`,11),RC(227,` false `),Fu()()(),rs(228,`tr`)(229,`td`),RC(230,` suiStriped `),Fu(),rs(231,`td`),RC(232,` Stripe alternate rows `),Fu(),rs(233,`td`)(234,`div`,10),RC(235,` boolean `),Fu()(),rs(236,`td`)(237,`div`,11),RC(238,` false `),Fu()()(),rs(239,`tr`)(240,`td`),RC(241,` suiDefinition `),Fu(),rs(242,`td`),RC(243,` Emphasize the first column `),Fu(),rs(244,`td`)(245,`div`,10),RC(246,` boolean `),Fu()(),rs(247,`td`)(248,`div`,11),RC(249,` false `),Fu()()(),rs(250,`tr`)(251,`td`),RC(252,` suiStructured `),Fu(),rs(253,`td`),RC(254,` Format the table for complex structured data `),Fu(),rs(255,`td`)(256,`div`,10),RC(257,` boolean `),Fu()(),rs(258,`td`)(259,`div`,11),RC(260,` false `),Fu()()(),rs(261,`tr`)(262,`td`),RC(263,` suiSingleLine `),Fu(),rs(264,`td`),RC(265,` Prevent cell contents from wrapping `),Fu(),rs(266,`td`)(267,`div`,10),RC(268,` boolean `),Fu()(),rs(269,`td`)(270,`div`,11),RC(271,` false `),Fu()()(),rs(272,`tr`)(273,`td`),RC(274,` suiFixed `),Fu(),rs(275,`td`),RC(276,` Use a fixed table layout `),Fu(),rs(277,`td`)(278,`div`,10),RC(279,` boolean `),Fu()(),rs(280,`td`)(281,`div`,11),RC(282,` false `),Fu()()(),rs(283,`tr`)(284,`td`),RC(285,` suiSelectable `),Fu(),rs(286,`td`),RC(287,` Make the rows appear selectable `),Fu(),rs(288,`td`)(289,`div`,10),RC(290,` boolean `),Fu()(),rs(291,`td`)(292,`div`,11),RC(293,` false `),Fu()()(),rs(294,`tr`)(295,`td`),RC(296,` suiSortable `),Fu(),rs(297,`td`),RC(298,` Format the headers as sortable `),Fu(),rs(299,`td`)(300,`div`,10),RC(301,` boolean `),Fu()(),rs(302,`td`)(303,`div`,11),RC(304,` false `),Fu()()(),rs(305,`tr`)(306,`td`),RC(307,` suiInverted `),Fu(),rs(308,`td`),RC(309,` Invert the colours of the table `),Fu(),rs(310,`td`)(311,`div`,10),RC(312,` boolean `),Fu()(),rs(313,`td`)(314,`div`,11),RC(315,` false `),Fu()()(),rs(316,`tr`)(317,`td`),RC(318,` suiCollapsing `),Fu(),rs(319,`td`),RC(320,` Only take up as much space as the rows need `),Fu(),rs(321,`td`)(322,`div`,10),RC(323,` boolean `),Fu()(),rs(324,`td`)(325,`div`,11),RC(326,` false `),Fu()()()()(),rs(327,`h2`,2),RC(328,`suiTableRow`),Fu(),rs(329,`h4`,4),RC(330,`Properties`),Fu(),rs(331,`table`,9)(332,`thead`)(333,`tr`)(334,`th`),RC(335,`Property`),Fu(),rs(336,`th`),RC(337,`Description`),Fu(),rs(338,`th`),RC(339,`Type`),Fu(),rs(340,`th`),RC(341,`Default`),Fu()()(),rs(342,`tbody`)(343,`tr`)(344,`td`),RC(345,` suiState `),Fu(),rs(346,`td`),RC(347,` Set the state of the row. Allowed values are `),rs(348,`span`,7),RC(349,`'positive'`),Fu(),RC(350,` | `),rs(351,`span`,7),RC(352,`'negative'`),Fu(),RC(353,` | `),rs(354,`span`,7),RC(355,`'warning'`),Fu(),RC(356,` | `),rs(357,`span`,7),RC(358,`'error'`),Fu(),RC(359,` | `),rs(360,`span`,7),RC(361,`null`),Fu()(),rs(362,`td`)(363,`div`,10),RC(364,` string `),Fu()(),rs(365,`td`)(366,`div`,11),RC(367,` null `),Fu()()(),rs(368,`tr`)(369,`td`),RC(370,` suiTextAlignment `),Fu(),rs(371,`td`),RC(372,` Set the text alignment of the row. Allowed values are `),rs(373,`span`,7),RC(374,`'left'`),Fu(),RC(375,` | `),rs(376,`span`,7),RC(377,`'center'`),Fu(),RC(378,` | `),rs(379,`span`,7),RC(380,`'right'`),Fu(),RC(381,` | `),rs(382,`span`,7),RC(383,`null`),Fu()(),rs(384,`td`)(385,`div`,10),RC(386,` string `),Fu()(),rs(387,`td`)(388,`div`,11),RC(389,` null `),Fu()()(),rs(390,`tr`)(391,`td`),RC(392,` suiVerticalAlignment `),Fu(),rs(393,`td`),RC(394,` Set the vertical alignment of the row. Allowed values are `),rs(395,`span`,7),RC(396,`'top'`),Fu(),RC(397,` | `),rs(398,`span`,7),RC(399,`'middle'`),Fu(),RC(400,` | `),rs(401,`span`,7),RC(402,`'bottom'`),Fu(),RC(403,` | `),rs(404,`span`,7),RC(405,`null`),Fu()(),rs(406,`td`)(407,`div`,10),RC(408,` string `),Fu()(),rs(409,`td`)(410,`div`,11),RC(411,` null `),Fu()()(),rs(412,`tr`)(413,`td`),RC(414,` suiActive `),Fu(),rs(415,`td`),RC(416,` Mark the row as active `),Fu(),rs(417,`td`)(418,`div`,10),RC(419,` boolean `),Fu()(),rs(420,`td`)(421,`div`,11),RC(422,` false `),Fu()()(),rs(423,`tr`)(424,`td`),RC(425,` disabled `),Fu(),rs(426,`td`),RC(427,` Disable the row `),Fu(),rs(428,`td`)(429,`div`,10),RC(430,` boolean `),Fu()(),rs(431,`td`)(432,`div`,11),RC(433,` false `),Fu()()()()(),rs(434,`h2`,2),RC(435,`suiTableHeaderCell`),Fu(),rs(436,`h4`,4),RC(437,`Properties`),Fu(),rs(438,`table`,9)(439,`thead`)(440,`tr`)(441,`th`),RC(442,`Property`),Fu(),rs(443,`th`),RC(444,`Description`),Fu(),rs(445,`th`),RC(446,`Type`),Fu(),rs(447,`th`),RC(448,`Default`),Fu()()(),rs(449,`tbody`)(450,`tr`)(451,`td`),RC(452,` suiWidth `),Fu(),rs(453,`td`),RC(454,` Set the width of the column. Allowed values are `),rs(455,`span`,7),RC(456,`'one'`),Fu(),RC(457,` through `),rs(458,`span`,7),RC(459,`'sixteen'`),Fu(),RC(460,` | `),rs(461,`span`,7),RC(462,`null`),Fu()(),rs(463,`td`)(464,`div`,10),RC(465,` string `),Fu()(),rs(466,`td`)(467,`div`,11),RC(468,` null `),Fu()()(),rs(469,`tr`)(470,`td`),RC(471,` suiTextAlignment `),Fu(),rs(472,`td`),RC(473,` Set the text alignment of the header. Allowed values are `),rs(474,`span`,7),RC(475,`'left'`),Fu(),RC(476,` | `),rs(477,`span`,7),RC(478,`'center'`),Fu(),RC(479,` | `),rs(480,`span`,7),RC(481,`'right'`),Fu(),RC(482,` | `),rs(483,`span`,7),RC(484,`null`),Fu()(),rs(485,`td`)(486,`div`,10),RC(487,` string `),Fu()(),rs(488,`td`)(489,`div`,11),RC(490,` null `),Fu()()(),rs(491,`tr`)(492,`td`),RC(493,` suiVerticalAlignment `),Fu(),rs(494,`td`),RC(495,` Set the vertical alignment of the header. Allowed values are `),rs(496,`span`,7),RC(497,`'top'`),Fu(),RC(498,` | `),rs(499,`span`,7),RC(500,`'middle'`),Fu(),RC(501,` | `),rs(502,`span`,7),RC(503,`'bottom'`),Fu(),RC(504,` | `),rs(505,`span`,7),RC(506,`null`),Fu()(),rs(507,`td`)(508,`div`,10),RC(509,` string `),Fu()(),rs(510,`td`)(511,`div`,11),RC(512,` null `),Fu()()(),rs(513,`tr`)(514,`td`),RC(515,` suiSorted `),Fu(),rs(516,`td`),RC(517,` Show the current sort direction. Allowed values are `),rs(518,`span`,7),RC(519,`'ascending'`),Fu(),RC(520,` | `),rs(521,`span`,7),RC(522,`'descending'`),Fu(),RC(523,` | `),rs(524,`span`,7),RC(525,`null`),Fu()(),rs(526,`td`)(527,`div`,10),RC(528,` string `),Fu()(),rs(529,`td`)(530,`div`,11),RC(531,` null `),Fu()()(),rs(532,`tr`)(533,`td`),RC(534,` suiSingleLine `),Fu(),rs(535,`td`),RC(536,` Prevent the header contents from wrapping `),Fu(),rs(537,`td`)(538,`div`,10),RC(539,` boolean `),Fu()(),rs(540,`td`)(541,`div`,11),RC(542,` false `),Fu()()(),rs(543,`tr`)(544,`td`),RC(545,` suiCollapsing `),Fu(),rs(546,`td`),RC(547,` Only take up as much space as the contents need `),Fu(),rs(548,`td`)(549,`div`,10),RC(550,` boolean `),Fu()(),rs(551,`td`)(552,`div`,11),RC(553,` false `),Fu()()()()(),rs(554,`h2`,2),RC(555,`suiTableCell`),Fu(),rs(556,`h4`,4),RC(557,`Properties`),Fu(),rs(558,`table`,9)(559,`thead`)(560,`tr`)(561,`th`),RC(562,`Property`),Fu(),rs(563,`th`),RC(564,`Description`),Fu(),rs(565,`th`),RC(566,`Type`),Fu(),rs(567,`th`),RC(568,`Default`),Fu()()(),rs(569,`tbody`)(570,`tr`)(571,`td`),RC(572,` suiState `),Fu(),rs(573,`td`),RC(574,` Set the state of the cell. Allowed values are `),rs(575,`span`,7),RC(576,`'positive'`),Fu(),RC(577,` | `),rs(578,`span`,7),RC(579,`'negative'`),Fu(),RC(580,` | `),rs(581,`span`,7),RC(582,`'warning'`),Fu(),RC(583,` | `),rs(584,`span`,7),RC(585,`'error'`),Fu(),RC(586,` | `),rs(587,`span`,7),RC(588,`null`),Fu()(),rs(589,`td`)(590,`div`,10),RC(591,` string `),Fu()(),rs(592,`td`)(593,`div`,11),RC(594,` null `),Fu()()(),rs(595,`tr`)(596,`td`),RC(597,` suiTextAlignment `),Fu(),rs(598,`td`),RC(599,` Set the text alignment of the cell. Allowed values are `),rs(600,`span`,7),RC(601,`'left'`),Fu(),RC(602,` | `),rs(603,`span`,7),RC(604,`'center'`),Fu(),RC(605,` | `),rs(606,`span`,7),RC(607,`'right'`),Fu(),RC(608,` | `),rs(609,`span`,7),RC(610,`null`),Fu()(),rs(611,`td`)(612,`div`,10),RC(613,` string `),Fu()(),rs(614,`td`)(615,`div`,11),RC(616,` null `),Fu()()(),rs(617,`tr`)(618,`td`),RC(619,` suiVerticalAlignment `),Fu(),rs(620,`td`),RC(621,` Set the vertical alignment of the cell. Allowed values are `),rs(622,`span`,7),RC(623,`'top'`),Fu(),RC(624,` | `),rs(625,`span`,7),RC(626,`'middle'`),Fu(),RC(627,` | `),rs(628,`span`,7),RC(629,`'bottom'`),Fu(),RC(630,` | `),rs(631,`span`,7),RC(632,`null`),Fu()(),rs(633,`td`)(634,`div`,10),RC(635,` string `),Fu()(),rs(636,`td`)(637,`div`,11),RC(638,` null `),Fu()()(),rs(639,`tr`)(640,`td`),RC(641,` suiActive `),Fu(),rs(642,`td`),RC(643,` Mark the cell as active `),Fu(),rs(644,`td`)(645,`div`,10),RC(646,` boolean `),Fu()(),rs(647,`td`)(648,`div`,11),RC(649,` false `),Fu()()(),rs(650,`tr`)(651,`td`),RC(652,` suiCollapsing `),Fu(),rs(653,`td`),RC(654,` Only take up as much space as the contents need `),Fu(),rs(655,`td`)(656,`div`,10),RC(657,` boolean `),Fu()(),rs(658,`td`)(659,`div`,11),RC(660,` false `),Fu()()(),rs(661,`tr`)(662,`td`),RC(663,` suiSelectable `),Fu(),rs(664,`td`),RC(665,` Make the cell selectable `),Fu(),rs(666,`td`)(667,`div`,10),RC(668,` boolean `),Fu()(),rs(669,`td`)(670,`div`,11),RC(671,` false `),Fu()()(),rs(672,`tr`)(673,`td`),RC(674,` suiSingleLine `),Fu(),rs(675,`td`),RC(676,` Prevent the cell contents from wrapping `),Fu(),rs(677,`td`)(678,`div`,10),RC(679,` boolean `),Fu()(),rs(680,`td`)(681,`div`,11),RC(682,` false `),Fu()()(),rs(683,`tr`)(684,`td`),RC(685,` disabled `),Fu(),rs(686,`td`),RC(687,` Disable the cell `),Fu(),rs(688,`td`)(689,`div`,10),RC(690,` boolean `),Fu()(),rs(691,`td`)(692,`div`,11),RC(693,` false `),Fu()()()()()())}var Ql=(()=>{class n{constructor(a){this.snippetTable=Oa,this.snippetDefinition=Ua,this.snippetStructured=ja,this.snippetPositiveNegative=Ya,this.snippetError=Xa,this.snippetWarning=$a,this.snippetActive=Ka,this.snippetDisabled=Qa,this.snippetSingleLine=Za,this.snippetFixed=el,this.snippetStacking=tl,this.snippetSelectableRow=il,this.snippetSelectableCell=nl,this.snippetVerticalAlignment=al,this.snippetTextAlignment=ll,this.snippetStriped=dl,this.snippetCelled=rl,this.snippetBasic=ml,this.snippetCollapsingCell=ol,this.snippetColumnWidth=sl,this.snippetColumnCount=cl,this.snippetCollapsing=pl,this.snippetColored=ul,this.snippetInverted=vl,this.snippetSortable=xl,this.snippetSortableTs=Sl,this.snippetFullWidth=hl,this.snippetPadded=fl,this.snippetCompact=El,this.snippetSize=gl,this.snippetAttached=bl,a.setTitle(`Table | Ngx Semantic`)}static{this.ɵfac=function(l){return new(l||n)(Ce(tV))}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-table`]],standalone:!1,decls:3,vars:2,consts:[[`header`,`Table`,`subHeader`,`A table displays a collections of data grouped into rows`,`semanticUrl`,`https://semantic-ui.com/collections/table.html`],[4,`docPageContent`],[`sui-header`,``,`suiDividing`,``],[3,`templateCode`],[`sui-header`,``],[`docDemo`,``],[`sui-message`,``,`suiState`,`info`],[`sui-label`,``],[3,`templateCode`,`componentCode`],[`sui-table`,``,`suiCelled`,``,`suiDefinition`,``],[`sui-label`,``,`suiColour`,`teal`],[`sui-label`,``,`suiColour`,`grey`]],template:function(l,d){l&1&&(rs(0,`doc-page`,0),Lh(1,Ec,261,31,`div`,1)(2,gc,694,0,`div`,1),Fu()),l&2&&(HD(),Bh(`docPageContent`,`definition`),HD(),Bh(`docPageContent`,`api`))},dependencies:[wr,vr,Ri$1,Oi$2,Ys$1,li$1,U$1,fi$2,yl,Cl,Fl,Dl,Ml,_l,wl,Tl,Il,Al,kl,Bl,Gl,Nl,Wl,Rl,Pl,zl,Jl,Ll,Hl,Vl,ql,Ol,Ul,jl,Yl,Xl,$l,Kl],encapsulation:2,changeDetection:1})}}return n})();var Zl=`<div sui-message suiSize="small">
  <div suiMessageHeader>
    Changes in Service
  </div>
  <p>We updated our privacy policy here to better service our customers. We recommend reviewing the changes.</p>
</div>
`;var ed=`<div sui-message>
  <div suiMessageHeader>
    New Site Features
  </div>
  <ul suiMessageList>
    <li>You can now have cover images on blog pages</li>
    <li>Drafts will now auto-save while writing</li>
  </ul>
</div>
`;var td=`<div sui-message suiIcon>
  <i suiIconType="inbox" sui-icon></i>
  <div suiMessageContent>
    <div sui-header>
      Have you heard about our mailing list?
    </div>
    <p>Get the best news in your e-mail every day.</p>
  </div>
</div>
`;var id=`<div sui-message suiIcon>
  <i suiIconType="notched circle" suiLoading sui-icon></i>
  <div suiMessageContent>
    <div sui-header>
      Just one second
    </div>
    <p>We're fetching that content for you.</p>
  </div>
</div>
`;var nd=`<div sui-message suiDismissible>
  <div suiMessageHeader>
    Welcome back!
  </div>
  <p>This is a special notification which you can dismiss if you're bored with it.</p>
</div>
`;var ad=`<div sui-message suiHidden>
  <p>You can't see me</p>
</div>
`;var ld=`<div sui-message suiVisible>
  <p>You can always see me</p>
</div>
`;var dd=`<div sui-message suiFloating>
  <p>Way to go!</p>
</div>
`;var rd=`<div sui-message suiCompact>
  <p>Get all the best inventions in your e-mail every day. Sign up now!</p>
</div>
`;var md=`<div sui-message suiAttached='attached'>
  <div sui-header>
    Welcome to our site!
  </div>
  <p>Fill out the form below to sign-up for a new account</p>
</div>
<form sui-form class="attached fluid segment">
  <div suiFormFields class="two">
    <div suiFormField>
      <label>First Name</label>
      <input placeholder="First Name" type="text">
    </div>
    <div suiFormField>
      <label>Last Name</label>
      <input placeholder="Last Name" type="text">
    </div>
  </div>
  <div suiFormField>
    <label>Username</label>
    <input placeholder="Username" type="text">
  </div>
  <div suiFormField>
    <label>Password</label>
    <input type="password">
  </div>
  <div suiFormField suiInline>
    <div class="ui checkbox">
      <input type="checkbox" id="terms">
      <label for="terms">I agree to the terms and conditions</label>
    </div>
  </div>
  <div sui-button suiColour='blue'>Submit</div>
</form>
<div sui-message suiAttached='bottom attached' suiColour='warning'>
  <i suiIconType="help" sui-icon></i>
  Already signed up? <a href="#">Login here</a> instead.
</div>
`;var od=`<div sui-message suiColour='warning' suiDismissible>
  <div suiMessageHeader>
    You must register before you can do that!
  </div>
  <p>Visit our registration page, then try again</p>
</div>
`;var sd=`<div sui-message suiColour='info' suiDismissible>
  <div suiMessageHeader>
    Was this what you wanted?
  </div>
  <p>It's good to see you again</p>
</div>
`;var cd=`<div sui-message suiColour='positive' suiDismissible>
  <div suiMessageHeader>
    You are eligible for a reward
  </div>
  <p>Go to your special offers page to see now</p>
</div>
`;var pd=`<div sui-message suiColour='negative' suiDismissible>
  <div suiMessageHeader>
    We're sorry we can't apply that discount
  </div>
  <p>That offer has expired</p>
</div>
`;var ud=`<div sui-message suiColour='red'>Red</div>
<div sui-message suiColour='orange'>Orange</div>
<div sui-message suiColour='yellow'>Yellow</div>
<div sui-message suiColour='olive'>Olive</div>
<div sui-message suiColour='green'>Green</div>
<div sui-message suiColour='teal'>Teal</div>
<div sui-message suiColour='blue'>Blue</div>
<div sui-message suiColour='violet'>Violet</div>
<div sui-message suiColour='purple'>Purple</div>
<div sui-message suiColour='pink'>Pink</div>
<div sui-message suiColour='brown'>Brown</div>
<div sui-message suiColour='black'>Black</div>
`;var vd=`<div sui-message suiSize='mini'>This is a mini message</div>
<div sui-message suiSize='tiny'>This is a tiny message</div>
<div sui-message suiSize='small'>This is a small message</div>
<div sui-message suiSize='large'>This is a large message</div>
<div sui-message suiSize='big'>This is a big message</div>
<div sui-message suiSize='huge'>This is a huge message</div>
<div sui-message suiSize='massive'>This is a massive message</div>
`;var B=class{constructor(){this.isDefinitionsActive=!0}};var xd=(()=>{class n extends B{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-messages-msg-std-example`]],standalone:!1,features:[uo$1],decls:5,vars:0,consts:[[`sui-message`,``,`suiSize`,`small`],[`suiMessageHeader`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1),RC(2,` Changes in Service `),Fu(),rs(3,`p`),RC(4,`We updated our privacy policy here to better service our customers. We recommend reviewing the changes.`),Fu()())},dependencies:[li$1,ri$1],encapsulation:2,changeDetection:1})}}return n})();var Sd=(()=>{class n extends B{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-messages-msg-list-example`]],standalone:!1,features:[uo$1],decls:8,vars:0,consts:[[`sui-message`,``],[`suiMessageHeader`,``],[`suiMessageList`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1),RC(2,` New Site Features `),Fu(),rs(3,`ul`,2)(4,`li`),RC(5,`You can now have cover images on blog pages`),Fu(),rs(6,`li`),RC(7,`Drafts will now auto-save while writing`),Fu()()())},dependencies:[li$1,ri$1,pi$3],encapsulation:2,changeDetection:1})}}return n})();var hd=(()=>{class n extends B{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-messages-msg-icon-example`]],standalone:!1,features:[uo$1],decls:7,vars:0,consts:[[`sui-message`,``,`suiIcon`,``],[`suiIconType`,`inbox`,`sui-icon`,``],[`suiMessageContent`,``],[`sui-header`,``]],template:function(l,d){l&1&&(rs(0,`div`,0),Hh(1,`i`,1),rs(2,`div`,2)(3,`div`,3),RC(4,` Have you heard about our mailing list? `),Fu(),rs(5,`p`),RC(6,`Get the best news in your e-mail every day.`),Fu()()())},dependencies:[we,Ys$1,li$1,ai$1],encapsulation:2,changeDetection:1})}}return n})();var fd=(()=>{class n extends B{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-messages-msg-icon2-example`]],standalone:!1,features:[uo$1],decls:7,vars:0,consts:[[`sui-message`,``,`suiIcon`,``],[`suiIconType`,`notched circle`,`suiLoading`,``,`sui-icon`,``],[`suiMessageContent`,``],[`sui-header`,``]],template:function(l,d){l&1&&(rs(0,`div`,0),Hh(1,`i`,1),rs(2,`div`,2)(3,`div`,3),RC(4,` Just one second `),Fu(),rs(5,`p`),RC(6,`We're fetching that content for you.`),Fu()()())},dependencies:[we,Ys$1,li$1,ai$1],encapsulation:2,changeDetection:1})}}return n})();var Ed=(()=>{class n extends B{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-messages-msg-dissmisable-example`]],standalone:!1,features:[uo$1],decls:5,vars:0,consts:[[`sui-message`,``,`suiDismissible`,``],[`suiMessageHeader`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1),RC(2,` Welcome back! `),Fu(),rs(3,`p`),RC(4,`This is a special notification which you can dismiss if you're bored with it.`),Fu()())},dependencies:[li$1,ri$1],encapsulation:2,changeDetection:1})}}return n})();var gd=(()=>{class n extends B{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-messages-msg-hidden-example`]],standalone:!1,features:[uo$1],decls:3,vars:0,consts:[[`sui-message`,``,`suiHidden`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`p`),RC(2,`You can't see me`),Fu()())},dependencies:[li$1],encapsulation:2,changeDetection:1})}}return n})();var bd=(()=>{class n extends B{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-messages-msg-visible-example`]],standalone:!1,features:[uo$1],decls:3,vars:0,consts:[[`sui-message`,``,`suiVisible`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`p`),RC(2,`You can always see me`),Fu()())},dependencies:[li$1],encapsulation:2,changeDetection:1})}}return n})();var yd=(()=>{class n extends B{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-messages-msg-floating-example`]],standalone:!1,features:[uo$1],decls:3,vars:0,consts:[[`sui-message`,``,`suiFloating`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`p`),RC(2,`Way to go!`),Fu()())},dependencies:[li$1],encapsulation:2,changeDetection:1})}}return n})();var Cd=(()=>{class n extends B{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-messages-msg-compact-example`]],standalone:!1,features:[uo$1],decls:3,vars:0,consts:[[`sui-message`,``,`suiCompact`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`p`),RC(2,`Get all the best inventions in your e-mail every day. Sign up now!`),Fu()())},dependencies:[li$1],encapsulation:2,changeDetection:1})}}return n})();var Fd=(()=>{class n extends B{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-messages-msg-attached-example`]],standalone:!1,features:[uo$1],decls:36,vars:0,consts:[[`sui-message`,``,`suiAttached`,`attached`],[`sui-header`,``],[`sui-form`,``,1,`attached`,`fluid`,`segment`],[`suiFormFields`,``,1,`two`],[`suiFormField`,``],[`placeholder`,`First Name`,`type`,`text`],[`placeholder`,`Last Name`,`type`,`text`],[`placeholder`,`Username`,`type`,`text`],[`type`,`password`],[`suiFormField`,``,`suiInline`,``],[1,`ui`,`checkbox`],[`type`,`checkbox`,`id`,`terms`],[`for`,`terms`],[`sui-button`,``,`suiColour`,`blue`],[`sui-message`,``,`suiAttached`,`bottom attached`,`suiColour`,`warning`],[`suiIconType`,`help`,`sui-icon`,``],[`href`,`#`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1),RC(2,` Welcome to our site! `),Fu(),rs(3,`p`),RC(4,`Fill out the form below to sign-up for a new account`),Fu()(),rs(5,`form`,2)(6,`div`,3)(7,`div`,4)(8,`label`),RC(9,`First Name`),Fu(),Hh(10,`input`,5),Fu(),rs(11,`div`,4)(12,`label`),RC(13,`Last Name`),Fu(),Hh(14,`input`,6),Fu()(),rs(15,`div`,4)(16,`label`),RC(17,`Username`),Fu(),Hh(18,`input`,7),Fu(),rs(19,`div`,4)(20,`label`),RC(21,`Password`),Fu(),Hh(22,`input`,8),Fu(),rs(23,`div`,9)(24,`div`,10),Hh(25,`input`,11),rs(26,`label`,12),RC(27,`I agree to the terms and conditions`),Fu()()(),rs(28,`div`,13),RC(29,`Submit`),Fu()(),rs(30,`div`,14),Hh(31,`i`,15),RC(32,` Already signed up? `),rs(33,`a`,16),RC(34,`Login here`),Fu(),RC(35,` instead.
`),Fu())},dependencies:[hi$1,di$1,xe,Ni$1,wi$1,Oi$1,we,Ys$1,li$1,Ii$1],encapsulation:2,changeDetection:1})}}return n})();var Dd=(()=>{class n extends B{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-messages-msg-warning-example`]],standalone:!1,features:[uo$1],decls:5,vars:0,consts:[[`sui-message`,``,`suiColour`,`warning`,`suiDismissible`,``],[`suiMessageHeader`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1),RC(2,` You must register before you can do that! `),Fu(),rs(3,`p`),RC(4,`Visit our registration page, then try again`),Fu()())},dependencies:[li$1,ri$1],encapsulation:2,changeDetection:1})}}return n})();var Md=(()=>{class n extends B{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-messages-msg-info-example`]],standalone:!1,features:[uo$1],decls:5,vars:0,consts:[[`sui-message`,``,`suiColour`,`info`,`suiDismissible`,``],[`suiMessageHeader`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1),RC(2,` Was this what you wanted? `),Fu(),rs(3,`p`),RC(4,`It's good to see you again`),Fu()())},dependencies:[li$1,ri$1],encapsulation:2,changeDetection:1})}}return n})();var _d=(()=>{class n extends B{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-messages-msg-success-example`]],standalone:!1,features:[uo$1],decls:5,vars:0,consts:[[`sui-message`,``,`suiColour`,`positive`,`suiDismissible`,``],[`suiMessageHeader`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1),RC(2,` You are eligible for a reward `),Fu(),rs(3,`p`),RC(4,`Go to your special offers page to see now`),Fu()())},dependencies:[li$1,ri$1],encapsulation:2,changeDetection:1})}}return n})();var wd=(()=>{class n extends B{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-messages-msg-error-example`]],standalone:!1,features:[uo$1],decls:5,vars:0,consts:[[`sui-message`,``,`suiColour`,`negative`,`suiDismissible`,``],[`suiMessageHeader`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`div`,1),RC(2,` We're sorry we can't apply that discount `),Fu(),rs(3,`p`),RC(4,`That offer has expired`),Fu()())},dependencies:[li$1,ri$1],encapsulation:2,changeDetection:1})}}return n})();var Td=(()=>{class n extends B{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-messages-msg-coloured-example`]],standalone:!1,features:[uo$1],decls:24,vars:0,consts:[[`sui-message`,``,`suiColour`,`red`],[`sui-message`,``,`suiColour`,`orange`],[`sui-message`,``,`suiColour`,`yellow`],[`sui-message`,``,`suiColour`,`olive`],[`sui-message`,``,`suiColour`,`green`],[`sui-message`,``,`suiColour`,`teal`],[`sui-message`,``,`suiColour`,`blue`],[`sui-message`,``,`suiColour`,`violet`],[`sui-message`,``,`suiColour`,`purple`],[`sui-message`,``,`suiColour`,`pink`],[`sui-message`,``,`suiColour`,`brown`],[`sui-message`,``,`suiColour`,`black`]],template:function(l,d){l&1&&(rs(0,`div`,0),RC(1,`Red`),Fu(),rs(2,`div`,1),RC(3,`Orange`),Fu(),rs(4,`div`,2),RC(5,`Yellow`),Fu(),rs(6,`div`,3),RC(7,`Olive`),Fu(),rs(8,`div`,4),RC(9,`Green`),Fu(),rs(10,`div`,5),RC(11,`Teal`),Fu(),rs(12,`div`,6),RC(13,`Blue`),Fu(),rs(14,`div`,7),RC(15,`Violet`),Fu(),rs(16,`div`,8),RC(17,`Purple`),Fu(),rs(18,`div`,9),RC(19,`Pink`),Fu(),rs(20,`div`,10),RC(21,`Brown`),Fu(),rs(22,`div`,11),RC(23,`Black`),Fu())},dependencies:[li$1],encapsulation:2,changeDetection:1})}}return n})();var Id=(()=>{class n extends B{static{this.ɵfac=(()=>{let a;return function(d){return(a||(a=to(n)))(d||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-messages-msg-sizes-example`]],standalone:!1,features:[uo$1],decls:14,vars:0,consts:[[`sui-message`,``,`suiSize`,`mini`],[`sui-message`,``,`suiSize`,`tiny`],[`sui-message`,``,`suiSize`,`small`],[`sui-message`,``,`suiSize`,`large`],[`sui-message`,``,`suiSize`,`big`],[`sui-message`,``,`suiSize`,`huge`],[`sui-message`,``,`suiSize`,`massive`]],template:function(l,d){l&1&&(rs(0,`div`,0),RC(1,`This is a mini message`),Fu(),rs(2,`div`,1),RC(3,`This is a tiny message`),Fu(),rs(4,`div`,2),RC(5,`This is a small message`),Fu(),rs(6,`div`,3),RC(7,`This is a large message`),Fu(),rs(8,`div`,4),RC(9,`This is a big message`),Fu(),rs(10,`div`,5),RC(11,`This is a huge message`),Fu(),rs(12,`div`,6),RC(13,`This is a massive message`),Fu())},dependencies:[li$1],encapsulation:2,changeDetection:1})}}return n})();function Pc(n,s){n&1&&Hh(0,`doc-messages-msg-std-example`)}function zc(n,s){n&1&&Hh(0,`doc-messages-msg-list-example`)}function Jc(n,s){n&1&&Hh(0,`doc-messages-msg-icon-example`)}function Lc(n,s){n&1&&Hh(0,`doc-messages-msg-icon2-example`)}function Hc(n,s){n&1&&Hh(0,`doc-messages-msg-dissmisable-example`)}function Vc(n,s){n&1&&Hh(0,`doc-messages-msg-hidden-example`)}function qc(n,s){n&1&&Hh(0,`doc-messages-msg-visible-example`)}function Oc(n,s){n&1&&Hh(0,`doc-messages-msg-floating-example`)}function Uc(n,s){n&1&&Hh(0,`doc-messages-msg-compact-example`)}function jc(n,s){n&1&&Hh(0,`doc-messages-msg-attached-example`)}function Yc(n,s){n&1&&Hh(0,`doc-messages-msg-warning-example`)}function Xc(n,s){n&1&&Hh(0,`doc-messages-msg-info-example`)}function $c(n,s){n&1&&Hh(0,`doc-messages-msg-success-example`)}function Kc(n,s){n&1&&Hh(0,`doc-messages-msg-error-example`)}function Qc(n,s){n&1&&Hh(0,`doc-messages-msg-coloured-example`)}function Zc(n,s){n&1&&Hh(0,`doc-messages-msg-sizes-example`)}function ep(n,s){if(n&1&&(rs(0,`div`)(1,`h2`,2),RC(2,`Types`),Fu(),rs(3,`doc-code-sample`,3)(4,`h3`,4),RC(5,`Message`),Fu(),rs(6,`p`),RC(7,`A basic message`),Fu(),Lh(8,Pc,1,0,`ng-template`,5),Fu(),rs(9,`doc-code-sample`,3)(10,`h3`,4),RC(11,`List Message`),Fu(),rs(12,`p`),RC(13,`A message with a list`),Fu(),Lh(14,zc,1,0,`ng-template`,5),Fu(),rs(15,`doc-code-sample`,3)(16,`h3`,4),RC(17,`Icon Message`),Fu(),rs(18,`p`),RC(19,`A message can contain an icon`),Fu(),Lh(20,Jc,1,0,`ng-template`,5),Fu(),rs(21,`doc-code-sample`,3),Lh(22,Lc,1,0,`ng-template`,5),Fu(),rs(23,`doc-code-sample`,3)(24,`h3`,4),RC(25,`Dissmissable Block`),Fu(),rs(26,`p`),RC(27,`A message that the user can choose to hide`),Fu(),Lh(28,Hc,1,0,`ng-template`,5),Fu(),rs(29,`h2`,2),RC(30,`States`),Fu(),rs(31,`doc-code-sample`,3)(32,`h3`,4),RC(33,`Hidden`),Fu(),rs(34,`p`),RC(35,`A message can be hidden`),Fu(),Lh(36,Vc,1,0,`ng-template`,5),Fu(),rs(37,`doc-code-sample`,3)(38,`h3`,4),RC(39,`Visible`),Fu(),rs(40,`p`),RC(41,`A message can be set to visible to force itself to be shown`),Fu(),Lh(42,qc,1,0,`ng-template`,5),Fu(),rs(43,`h2`,2),RC(44,`Variations`),Fu(),Hh(45,`br`),rs(46,`doc-code-sample`,3)(47,`h3`,4),RC(48,`Floating`),Fu(),rs(49,`p`),RC(50,`A message can float above content that it is related to`),Fu(),Lh(51,Oc,1,0,`ng-template`,5),Fu(),rs(52,`doc-code-sample`,3)(53,`h3`,4),RC(54,`Compact`),Fu(),rs(55,`p`),RC(56,`A message can only take up the width of its content`),Fu(),Lh(57,Uc,1,0,`ng-template`,5),Fu(),rs(58,`doc-code-sample`,3)(59,`h3`,4),RC(60,`Attached`),Fu(),rs(61,`p`),RC(62,`A message can be formatted to attach itself to other content`),Fu(),Lh(63,jc,1,0,`ng-template`,5),Fu(),rs(64,`doc-code-sample`,3)(65,`h3`,4),RC(66,`Warning`),Fu(),rs(67,`p`),RC(68,`A message may be formatted to display warning messages.`),Fu(),Lh(69,Yc,1,0,`ng-template`,5),Fu(),rs(70,`doc-code-sample`,3)(71,`h3`,4),RC(72,`Info`),Fu(),rs(73,`p`),RC(74,`A message may be formatted to display information`),Fu(),Lh(75,Xc,1,0,`ng-template`,5),Fu(),rs(76,`doc-code-sample`,3)(77,`h3`,4),RC(78,`Positive/Success`),Fu(),rs(79,`p`),RC(80,`A message may be formatted to display a positive message`),Fu(),Lh(81,$c,1,0,`ng-template`,5),Fu(),rs(82,`doc-code-sample`,3)(83,`h3`,4),RC(84,`Negative/Error`),Fu(),rs(85,`p`),RC(86,`A message may be formatted to display a negative message`),Fu(),Lh(87,Kc,1,0,`ng-template`,5),Fu(),rs(88,`doc-code-sample`,3)(89,`h3`,4),RC(90,`Coloured`),Fu(),rs(91,`p`),RC(92,`A message can be formatted to be different colours`),Fu(),Lh(93,Qc,1,0,`ng-template`,5),Fu(),rs(94,`doc-code-sample`,3)(95,`h3`,4),RC(96,`Size`),Fu(),rs(97,`p`),RC(98,`A message can have different sizes`),Fu(),Lh(99,Zc,1,0,`ng-template`,5),Fu()()),n&2){let a=tC();HD(3),Bh(`templateCode`,a.snippetBasic),HD(6),Bh(`templateCode`,a.snippetList),HD(6),Bh(`templateCode`,a.snippetIcon1),HD(6),Bh(`templateCode`,a.snippetIcon2),HD(2),Bh(`templateCode`,a.snippetDismissable),HD(8),Bh(`templateCode`,a.snippetHidden),HD(6),Bh(`templateCode`,a.snippetVisible),HD(9),Bh(`templateCode`,a.snippetFloating),HD(6),Bh(`templateCode`,a.snippetCompact),HD(6),Bh(`templateCode`,a.snippetAttached),HD(6),Bh(`templateCode`,a.snippettWarning),HD(6),Bh(`templateCode`,a.snippetInfo),HD(6),Bh(`templateCode`,a.snippetSuccess),HD(6),Bh(`templateCode`,a.snippetError),HD(6),Bh(`templateCode`,a.snippetColoured),HD(6),Bh(`templateCode`,a.snippetSizes)}}function tp(n,s){n&1&&(rs(0,`div`)(1,`h2`,2),RC(2,`sui-message`),Fu(),rs(3,`h4`,4),RC(4,`Properties`),Fu(),rs(5,`table`,6)(6,`thead`)(7,`tr`)(8,`th`),RC(9,`Property`),Fu(),rs(10,`th`),RC(11,`Description`),Fu(),rs(12,`th`),RC(13,`Type`),Fu(),rs(14,`th`),RC(15,`Default`),Fu()()(),rs(16,`tbody`)(17,`tr`)(18,`td`),RC(19,`suiAttached`),Fu(),rs(20,`td`),RC(21,` Attach a message to other content. Allowed values could be `),rs(22,`span`,7),RC(23,`attached`),Fu(),RC(24,` | `),rs(25,`span`,7),RC(26,`bottom attached`),Fu(),RC(27,` | `),rs(28,`span`,7),RC(29,`null`),Fu()(),rs(30,`td`)(31,`div`,8),RC(32,` string `),Fu()(),rs(33,`td`)(34,`div`,9),RC(35,` null `),Fu()()(),rs(36,`tr`)(37,`td`),RC(38,`suiColour`),Fu(),rs(39,`td`),RC(40,`Set the message colour. Allowed values could be `),rs(41,`span`,7),RC(42,`'red'`),Fu(),RC(43,` | `),rs(44,`span`,7),RC(45,`'orange'`),Fu(),RC(46,` | `),rs(47,`span`,7),RC(48,`'yellow'`),Fu(),RC(49,` | `),rs(50,`span`,7),RC(51,`'olive'`),Fu(),RC(52,` | `),rs(53,`span`,7),RC(54,`'green'`),Fu(),RC(55,` | `),rs(56,`span`,7),RC(57,`'teal'`),Fu(),RC(58,` | `),rs(59,`span`,7),RC(60,`'blue'`),Fu(),RC(61,` | `),rs(62,`span`,7),RC(63,`'violet'`),Fu(),RC(64,` | `),rs(65,`span`,7),RC(66,`'purple'`),Fu(),RC(67,` | `),rs(68,`span`,7),RC(69,`'pink'`),Fu(),RC(70,` | `),rs(71,`span`,7),RC(72,`'brown'`),Fu(),RC(73,` | `),rs(74,`span`,7),RC(75,`'grey'`),Fu(),RC(76,` | `),rs(77,`span`,7),RC(78,`'black'`),Fu(),RC(79,` | `),rs(80,`span`,7),RC(81,`null`),Fu()(),rs(82,`td`)(83,`div`,8),RC(84,` string `),Fu()(),rs(85,`td`)(86,`div`,9),RC(87,` null `),Fu()()(),rs(88,`tr`)(89,`td`),RC(90,`suiState`),Fu(),rs(91,`td`),RC(92,`Set a message to either visible or hidden states.`),Fu(),rs(93,`td`)(94,`div`,8),RC(95,` string `),Fu()(),rs(96,`td`)(97,`div`,9),RC(98,` null `),Fu()()(),rs(99,`tr`)(100,`td`),RC(101,`suiSize`),Fu(),rs(102,`td`),RC(103,`Set the breadcrumb size. Allowed values could be `),rs(104,`span`,7),RC(105,`mini`),Fu(),RC(106,` | `),rs(107,`span`,7),RC(108,`tiny`),Fu(),RC(109,` | `),rs(110,`span`,7),RC(111,`small`),Fu(),RC(112,` | `),rs(113,`span`,7),RC(114,`medium`),Fu(),RC(115,` | `),rs(116,`span`,7),RC(117,`big`),Fu(),RC(118,` | `),rs(119,`span`,7),RC(120,`huge`),Fu(),RC(121,` | `),rs(122,`span`,7),RC(123,`massive`),Fu(),RC(124,` | `),rs(125,`span`,7),RC(126,`null`),Fu()(),rs(127,`td`)(128,`div`,8),RC(129,` string `),Fu()(),rs(130,`td`)(131,`div`,9),RC(132,` null `),Fu()()(),rs(133,`tr`)(134,`td`),RC(135,`suiDismissable`),Fu(),rs(136,`td`),RC(137,` Determine whether or not a message can be dismissed `),Fu(),rs(138,`td`)(139,`div`,8),RC(140,` boolean `),Fu()(),rs(141,`td`)(142,`div`,9),RC(143,` false `),Fu()()(),rs(144,`tr`)(145,`td`),RC(146,`suiIcon`),Fu(),rs(147,`td`),RC(148,` Determine whether or not a message can contain an icon `),Fu(),rs(149,`td`)(150,`div`,8),RC(151,` boolean `),Fu()(),rs(152,`td`)(153,`div`,9),RC(154,` false `),Fu()()(),rs(155,`tr`)(156,`td`),RC(157,`suiHidden`),Fu(),rs(158,`td`),RC(159,` Prevent a message from displaying. `),Fu(),rs(160,`td`)(161,`div`,8),RC(162,` boolean `),Fu()(),rs(163,`td`)(164,`div`,9),RC(165,` false `),Fu()()(),rs(166,`tr`)(167,`td`),RC(168,`suiVisible`),Fu(),rs(169,`td`),RC(170,` Present the message to the display `),Fu(),rs(171,`td`)(172,`div`,8),RC(173,` boolean `),Fu()(),rs(174,`td`)(175,`div`,9),RC(176,` false `),Fu()()(),rs(177,`tr`)(178,`td`),RC(179,`suiFloating`),Fu(),rs(180,`td`),RC(181,` Determine whether or not a message will float over the content it is related to `),Fu(),rs(182,`td`)(183,`div`,8),RC(184,` boolean `),Fu()(),rs(185,`td`)(186,`div`,9),RC(187,` false `),Fu()()(),rs(188,`tr`)(189,`td`),RC(190,`suiCompact`),Fu(),rs(191,`td`),RC(192,` Setup the message to take up just as much space as its content `),Fu(),rs(193,`td`)(194,`div`,8),RC(195,` boolean `),Fu()(),rs(196,`td`)(197,`div`,9),RC(198,` false `),Fu()()()()(),Hh(199,`br`),rs(200,`h2`,2),RC(201,`suiMessageHeader`),Fu(),rs(202,`h4`,4),RC(203,`Properties`),Fu(),rs(204,`table`,6)(205,`thead`)(206,`tr`)(207,`th`),RC(208,`Property`),Fu(),rs(209,`th`),RC(210,`Description`),Fu(),rs(211,`th`),RC(212,`Type`),Fu(),rs(213,`th`),RC(214,`Default`),Fu()()(),Hh(215,`tbody`),rs(216,`tfoot`,10)(217,`tr`)(218,`th`,11)(219,`div`,12),RC(220,`No properties for this directive`),Fu()()()()(),Hh(221,`br`),rs(222,`h2`,2),RC(223,`suiMessageContent`),Fu(),rs(224,`h4`,4),RC(225,`Properties`),Fu(),rs(226,`table`,6)(227,`thead`)(228,`tr`)(229,`th`),RC(230,`Property`),Fu(),rs(231,`th`),RC(232,`Description`),Fu(),rs(233,`th`),RC(234,`Type`),Fu(),rs(235,`th`),RC(236,`Default`),Fu()()(),Hh(237,`tbody`),rs(238,`tfoot`,10)(239,`tr`)(240,`th`,11)(241,`div`,12),RC(242,`No properties for this directive`),Fu()()()()(),Hh(243,`br`),rs(244,`h2`,2),RC(245,`suiMessageList`),Fu(),rs(246,`h4`,4),RC(247,`Properties`),Fu(),rs(248,`table`,6)(249,`thead`)(250,`tr`)(251,`th`),RC(252,`Property`),Fu(),rs(253,`th`),RC(254,`Description`),Fu(),rs(255,`th`),RC(256,`Type`),Fu(),rs(257,`th`),RC(258,`Default`),Fu()()(),Hh(259,`tbody`),rs(260,`tfoot`,10)(261,`tr`)(262,`th`,11)(263,`div`,12),RC(264,`No properties for this directive`),Fu()()()()()())}var Ad=(()=>{class n{constructor(a){this.snippetBasic=Zl,this.snippetList=ed,this.snippetIcon1=td,this.snippetIcon2=id,this.snippetDismissable=nd,this.snippetHidden=ad,this.snippetVisible=ld,this.snippetFloating=dd,this.snippetCompact=rd,this.snippetAttached=md,this.snippettWarning=od,this.snippetInfo=sd,this.snippetSuccess=cd,this.snippetError=pd,this.snippetColoured=ud,this.snippetSizes=vd,this.isDefinitionsActive=!0,a.setTitle(`Message | Ngx Semantic`)}static{this.ɵfac=function(l){return new(l||n)(Ce(tV))}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-messages`]],standalone:!1,decls:3,vars:2,consts:[[`header`,`Message`,`subHeader`,`A message displays information that explains nearby content`],[4,`docPageContent`],[`sui-header`,``,`suiDividing`,``],[3,`templateCode`],[`sui-header`,``],[`docDemo`,``],[`sui-table`,``,`suiCelled`,``,`suiDefinition`,``],[`sui-label`,``],[`sui-label`,``,`suiColour`,`teal`],[`sui-label`,``,`suiColour`,`grey`],[1,`full-width`],[`colspan`,`4`],[2,`text-align`,`center`]],template:function(l,d){l&1&&(rs(0,`doc-page`,0),Lh(1,ep,100,16,`div`,1)(2,tp,265,0,`div`,1),Fu()),l&2&&(HD(),Bh(`docPageContent`,`definition`),HD(),Bh(`docPageContent`,`api`))},dependencies:[wr,vr,Ri$1,Oi$2,Ys$1,U$1,fi$2,xd,Sd,hd,fd,Ed,gd,bd,yd,Cd,Fd,Dd,Md,_d,wd,Td,Id],styles:[`div[_ngcontent-%COMP%]   [class*="right floated"][_ngcontent-%COMP%]{float:right;margin-right:.25em}`],changeDetection:1})}}return n})();var kd=`<div sui-breadcrumb>
  <a suiBreadcrumbSection>Home</a>
  <div suiBreadcrumbDivider> /</div>
  <a suiBreadcrumbSection>Store</a>
  <div suiBreadcrumbDivider> /</div>
  <div suiBreadcrumbSection suiActive>T-Shirt</div>
</div>
`;var Bd=`<div sui-breadcrumb>
  <a suiBreadcrumbSection>Home</a>
  <i suiIcon="right angle" suiBreadcrumbDivider></i>
  <a suiBreadcrumbSection>Store</a>
  <i suiIcon="right angle" suiBreadcrumbDivider></i>
  <div suiBreadcrumbSection suiActive>T-Shirt</div>
</div>
`;var Gd=`<div sui-breadcrumb>
  <a suiBreadcrumbSection>Home</a>
  <div suiBreadcrumbDivider> /</div>
  <a suiBreadcrumbSection>Registration</a>
  <div suiBreadcrumbDivider> /</div>
  <div suiBreadcrumbSection suiActive>Personal Information</div>
</div>
`;var Nd=`<div sui-breadcrumb>
  <a suiBreadcrumbSection>Home</a>
  <i suiIcon='right chevron' suiBreadcrumbDivider></i>
  <a suiBreadcrumbSection>Registration</a>
  <i suiIconType="right arrow" sui-icon suiBreadcrumbDivider></i>
  <div suiBreadcrumbSection suiActive>Personal Information</div>
</div>
`;var Wd=`<div sui-breadcrumb>
  <span suiBreadcrumbSection>Home</span>
  <div suiBreadcrumbDivider> /</div>
  <div suiBreadcrumbSection suiActive>Search</div>
</div>
`;var Rd=`<div sui-breadcrumb>
  <a suiBreadcrumbSection>Home</a>
  <div suiBreadcrumbDivider> /</div>
  <div suiBreadcrumbSection suiActive>Search for: <a href="#">paper towels</a></div>
</div>
`;var Pd=`<div sui-breadcrumb>
  <a suiBreadcrumbSection>Products</a>
  <div suiBreadcrumbDivider> /</div>
  <div suiBreadcrumbSection suiActive>Paper Towels</div>
</div>
`;var zd=`<div sui-breadcrumb suiSize='mini'>
  <a suiBreadcrumbSection>Home</a>
  <i suiIcon='right chevron' suiBreadcrumbDivider></i>
  <a suiBreadcrumbSection>Registration</a>
  <i suiIconType="right arrow" sui-icon suiBreadcrumbDivider></i>
  <div suiBreadcrumbSection suiActive>Personal Information</div>
</div>
`;var Jd=`<div sui-breadcrumb suiSize='tiny'>
  <a suiBreadcrumbSection>Home</a>
  <i suiIcon='right chevron' suiBreadcrumbDivider></i>
  <a suiBreadcrumbSection>Registration</a>
  <i suiIconType="right arrow" sui-icon suiBreadcrumbDivider></i>
  <div suiBreadcrumbSection suiActive>Personal Information</div>
</div>
`;var Ld=`<div sui-breadcrumb suiSize='small'>
  <a suiBreadcrumbSection>Home</a>
  <i suiIcon='right chevron' suiBreadcrumbDivider></i>
  <a suiBreadcrumbSection>Registration</a>
  <i suiIconType="right arrow" sui-icon suiBreadcrumbDivider></i>
  <div suiBreadcrumbSection suiActive>Personal Information</div>
</div>
`;var Hd=`<div sui-breadcrumb suiSize='large'>
  <a suiBreadcrumbSection>Home</a>
  <i suiIcon='right chevron' suiBreadcrumbDivider></i>
  <a suiBreadcrumbSection>Registration</a>
  <i suiIconType="right arrow" sui-icon suiBreadcrumbDivider></i>
  <div suiBreadcrumbSection suiActive>Personal Information</div>
</div>
`;var Vd=`<div sui-breadcrumb suiSize='big'>
  <a suiBreadcrumbSection>Home</a>
  <i suiIcon='right chevron' suiBreadcrumbDivider></i>
  <a suiBreadcrumbSection>Registration</a>
  <i suiIconType="right arrow" sui-icon suiBreadcrumbDivider></i>
  <div suiBreadcrumbSection suiActive>Personal Information</div>
</div>
`;var qd=`<div sui-breadcrumb suiSize='huge'>
  <a suiBreadcrumbSection>Home</a>
  <i suiIcon='right chevron' suiBreadcrumbDivider></i>
  <a suiBreadcrumbSection>Registration</a>
  <i suiIconType="right arrow" sui-icon suiBreadcrumbDivider></i>
  <div suiBreadcrumbSection suiActive>Personal Information</div>
</div>
`;var Od=`<div sui-breadcrumb suiSize='massive'>
  <a suiBreadcrumbSection>Home</a>
  <i suiIcon='right chevron' suiBreadcrumbDivider></i>
  <a suiBreadcrumbSection>Registration</a>
  <i suiIconType="right arrow" sui-icon suiBreadcrumbDivider></i>
  <div suiBreadcrumbSection suiActive>Personal Information</div>
</div>
`;var N=(()=>{class n extends Un$1{constructor(){let a=g$1(Ie);super(a),this.suiIcon=``}get classes(){return[this.getIcon(),`divider`].join(` `)}getIcon(){return this.suiIcon?`${this.suiIcon} icon`:this.suiIcon}static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵdir=Ve({type:n,selectors:[[``,`suiBreadcrumbDivider`,``]],inputs:{suiIcon:`suiIcon`},exportAs:[`suiBreadcrumbDivider`],features:[uo$1]})}}return n})();var W=(()=>{class n extends Un$1{constructor(){let a=g$1(Ie);super(a),this.suiActive=!1}get classes(){return[this.getActive(),`section`].join(` `)}getActive(){return this.suiActive?`active`:``}static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵdir=Ve({type:n,selectors:[[``,`suiBreadcrumbSection`,``]],inputs:{suiActive:`suiActive`},exportAs:[`suiBreadcrumbSection`],features:[uo$1]})}}return KT([ve()],n.prototype,`suiActive`,void 0),n})();var R=(()=>{class n extends Un$1{constructor(){let a=g$1(Ie);super(a),this.suiSize=null}get classes(){return[`ui`,this.suiSize,`breadcrumb`].join(` `)}static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵdir=Ve({type:n,selectors:[[``,`sui-breadcrumb`,``]],inputs:{suiSize:`suiSize`},exportAs:[`suiBreadcrumb`],features:[uo$1]})}}return n})();var Ud=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵmod=Cn$1({type:n})}static{this.ɵinj=bt$1({imports:[rl$1]})}}return n})();var jd=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-breadcrumb-breadcrumb-std-example`]],standalone:!1,decls:11,vars:0,consts:[[`sui-breadcrumb`,``],[`suiBreadcrumbSection`,``],[`suiBreadcrumbDivider`,``],[`suiBreadcrumbSection`,``,`suiActive`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),RC(2,`Home`),Fu(),rs(3,`div`,2),RC(4,` /`),Fu(),rs(5,`a`,1),RC(6,`Store`),Fu(),rs(7,`div`,2),RC(8,` /`),Fu(),rs(9,`div`,3),RC(10,`T-Shirt`),Fu()())},dependencies:[N,W,R],encapsulation:2,changeDetection:1})}}return n})();var Yd=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-breadcrumb-breadcrumb-std1-example`]],standalone:!1,decls:9,vars:0,consts:[[`sui-breadcrumb`,``],[`suiBreadcrumbSection`,``],[`suiIcon`,`right angle`,`suiBreadcrumbDivider`,``],[`suiBreadcrumbSection`,``,`suiActive`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),RC(2,`Home`),Fu(),Hh(3,`i`,2),rs(4,`a`,1),RC(5,`Store`),Fu(),Hh(6,`i`,2),rs(7,`div`,3),RC(8,`T-Shirt`),Fu()())},dependencies:[N,W,R],encapsulation:2,changeDetection:1})}}return n})();var Xd=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-breadcrumb-breadcrumb-content-example`]],standalone:!1,decls:11,vars:0,consts:[[`sui-breadcrumb`,``],[`suiBreadcrumbSection`,``],[`suiBreadcrumbDivider`,``],[`suiBreadcrumbSection`,``,`suiActive`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),RC(2,`Home`),Fu(),rs(3,`div`,2),RC(4,` /`),Fu(),rs(5,`a`,1),RC(6,`Registration`),Fu(),rs(7,`div`,2),RC(8,` /`),Fu(),rs(9,`div`,3),RC(10,`Personal Information`),Fu()())},dependencies:[N,W,R],encapsulation:2,changeDetection:1})}}return n})();var $d=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-breadcrumb-breadcrumb-content1-example`]],standalone:!1,decls:9,vars:0,consts:[[`sui-breadcrumb`,``],[`suiBreadcrumbSection`,``],[`suiIcon`,`right chevron`,`suiBreadcrumbDivider`,``],[`suiIconType`,`right arrow`,`sui-icon`,``,`suiBreadcrumbDivider`,``],[`suiBreadcrumbSection`,``,`suiActive`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),RC(2,`Home`),Fu(),Hh(3,`i`,2),rs(4,`a`,1),RC(5,`Registration`),Fu(),Hh(6,`i`,3),rs(7,`div`,4),RC(8,`Personal Information`),Fu()())},dependencies:[we,N,W,R],encapsulation:2,changeDetection:1})}}return n})();var Kd=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-breadcrumb-breadcrumb-section-example`]],standalone:!1,decls:7,vars:0,consts:[[`sui-breadcrumb`,``],[`suiBreadcrumbSection`,``],[`suiBreadcrumbDivider`,``],[`suiBreadcrumbSection`,``,`suiActive`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`span`,1),RC(2,`Home`),Fu(),rs(3,`div`,2),RC(4,` /`),Fu(),rs(5,`div`,3),RC(6,`Search`),Fu()())},dependencies:[N,W,R],encapsulation:2,changeDetection:1})}}return n})();var Qd=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-breadcrumb-breadcrumb-link-example`]],standalone:!1,decls:9,vars:0,consts:[[`sui-breadcrumb`,``],[`suiBreadcrumbSection`,``],[`suiBreadcrumbDivider`,``],[`suiBreadcrumbSection`,``,`suiActive`,``],[`href`,`#`]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),RC(2,`Home`),Fu(),rs(3,`div`,2),RC(4,` /`),Fu(),rs(5,`div`,3),RC(6,`Search for: `),rs(7,`a`,4),RC(8,`paper towels`),Fu()()())},dependencies:[N,W,R],encapsulation:2,changeDetection:1})}}return n})();var Zd=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-breadcrumb-breadcrumb-active-example`]],standalone:!1,decls:7,vars:0,consts:[[`sui-breadcrumb`,``],[`suiBreadcrumbSection`,``],[`suiBreadcrumbDivider`,``],[`suiBreadcrumbSection`,``,`suiActive`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),RC(2,`Products`),Fu(),rs(3,`div`,2),RC(4,` /`),Fu(),rs(5,`div`,3),RC(6,`Paper Towels`),Fu()())},dependencies:[N,W,R],encapsulation:2,changeDetection:1})}}return n})();var er=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-breadcrumb-breadcrumb-size-example`]],standalone:!1,decls:9,vars:0,consts:[[`sui-breadcrumb`,``,`suiSize`,`mini`],[`suiBreadcrumbSection`,``],[`suiIcon`,`right chevron`,`suiBreadcrumbDivider`,``],[`suiIconType`,`right arrow`,`sui-icon`,``,`suiBreadcrumbDivider`,``],[`suiBreadcrumbSection`,``,`suiActive`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),RC(2,`Home`),Fu(),Hh(3,`i`,2),rs(4,`a`,1),RC(5,`Registration`),Fu(),Hh(6,`i`,3),rs(7,`div`,4),RC(8,`Personal Information`),Fu()())},dependencies:[we,N,W,R],encapsulation:2,changeDetection:1})}}return n})();var tr=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-breadcrumb-breadcrumb-size1-example`]],standalone:!1,decls:9,vars:0,consts:[[`sui-breadcrumb`,``,`suiSize`,`tiny`],[`suiBreadcrumbSection`,``],[`suiIcon`,`right chevron`,`suiBreadcrumbDivider`,``],[`suiIconType`,`right arrow`,`sui-icon`,``,`suiBreadcrumbDivider`,``],[`suiBreadcrumbSection`,``,`suiActive`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),RC(2,`Home`),Fu(),Hh(3,`i`,2),rs(4,`a`,1),RC(5,`Registration`),Fu(),Hh(6,`i`,3),rs(7,`div`,4),RC(8,`Personal Information`),Fu()())},dependencies:[we,N,W,R],encapsulation:2,changeDetection:1})}}return n})();var ir=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-breadcrumb-breadcrumb-size2-example`]],standalone:!1,decls:9,vars:0,consts:[[`sui-breadcrumb`,``,`suiSize`,`small`],[`suiBreadcrumbSection`,``],[`suiIcon`,`right chevron`,`suiBreadcrumbDivider`,``],[`suiIconType`,`right arrow`,`sui-icon`,``,`suiBreadcrumbDivider`,``],[`suiBreadcrumbSection`,``,`suiActive`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),RC(2,`Home`),Fu(),Hh(3,`i`,2),rs(4,`a`,1),RC(5,`Registration`),Fu(),Hh(6,`i`,3),rs(7,`div`,4),RC(8,`Personal Information`),Fu()())},dependencies:[we,N,W,R],encapsulation:2,changeDetection:1})}}return n})();var nr=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-breadcrumb-breadcrumb-size3-example`]],standalone:!1,decls:9,vars:0,consts:[[`sui-breadcrumb`,``,`suiSize`,`large`],[`suiBreadcrumbSection`,``],[`suiIcon`,`right chevron`,`suiBreadcrumbDivider`,``],[`suiIconType`,`right arrow`,`sui-icon`,``,`suiBreadcrumbDivider`,``],[`suiBreadcrumbSection`,``,`suiActive`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),RC(2,`Home`),Fu(),Hh(3,`i`,2),rs(4,`a`,1),RC(5,`Registration`),Fu(),Hh(6,`i`,3),rs(7,`div`,4),RC(8,`Personal Information`),Fu()())},dependencies:[we,N,W,R],encapsulation:2,changeDetection:1})}}return n})();var ar=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-breadcrumb-breadcrumb-size4-example`]],standalone:!1,decls:9,vars:0,consts:[[`sui-breadcrumb`,``,`suiSize`,`big`],[`suiBreadcrumbSection`,``],[`suiIcon`,`right chevron`,`suiBreadcrumbDivider`,``],[`suiIconType`,`right arrow`,`sui-icon`,``,`suiBreadcrumbDivider`,``],[`suiBreadcrumbSection`,``,`suiActive`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),RC(2,`Home`),Fu(),Hh(3,`i`,2),rs(4,`a`,1),RC(5,`Registration`),Fu(),Hh(6,`i`,3),rs(7,`div`,4),RC(8,`Personal Information`),Fu()())},dependencies:[we,N,W,R],encapsulation:2,changeDetection:1})}}return n})();var lr=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-breadcrumb-breadcrumb-size5-example`]],standalone:!1,decls:9,vars:0,consts:[[`sui-breadcrumb`,``,`suiSize`,`huge`],[`suiBreadcrumbSection`,``],[`suiIcon`,`right chevron`,`suiBreadcrumbDivider`,``],[`suiIconType`,`right arrow`,`sui-icon`,``,`suiBreadcrumbDivider`,``],[`suiBreadcrumbSection`,``,`suiActive`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),RC(2,`Home`),Fu(),Hh(3,`i`,2),rs(4,`a`,1),RC(5,`Registration`),Fu(),Hh(6,`i`,3),rs(7,`div`,4),RC(8,`Personal Information`),Fu()())},dependencies:[we,N,W,R],encapsulation:2,changeDetection:1})}}return n})();var dr=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-breadcrumb-breadcrumb-size6-example`]],standalone:!1,decls:9,vars:0,consts:[[`sui-breadcrumb`,``,`suiSize`,`massive`],[`suiBreadcrumbSection`,``],[`suiIcon`,`right chevron`,`suiBreadcrumbDivider`,``],[`suiIconType`,`right arrow`,`sui-icon`,``,`suiBreadcrumbDivider`,``],[`suiBreadcrumbSection`,``,`suiActive`,``]],template:function(l,d){l&1&&(rs(0,`div`,0)(1,`a`,1),RC(2,`Home`),Fu(),Hh(3,`i`,2),rs(4,`a`,1),RC(5,`Registration`),Fu(),Hh(6,`i`,3),rs(7,`div`,4),RC(8,`Personal Information`),Fu()())},dependencies:[we,N,W,R],encapsulation:2,changeDetection:1})}}return n})();function fp(n,s){n&1&&Hh(0,`doc-breadcrumb-breadcrumb-std-example`)}function Ep(n,s){n&1&&Hh(0,`doc-breadcrumb-breadcrumb-std1-example`)}function gp(n,s){n&1&&Hh(0,`doc-breadcrumb-breadcrumb-content-example`)}function bp(n,s){n&1&&Hh(0,`doc-breadcrumb-breadcrumb-content1-example`)}function yp(n,s){n&1&&Hh(0,`doc-breadcrumb-breadcrumb-section-example`)}function Cp(n,s){n&1&&Hh(0,`doc-breadcrumb-breadcrumb-link-example`)}function Fp(n,s){n&1&&Hh(0,`doc-breadcrumb-breadcrumb-active-example`)}function Dp(n,s){n&1&&Hh(0,`doc-breadcrumb-breadcrumb-size-example`)}function Mp(n,s){n&1&&Hh(0,`doc-breadcrumb-breadcrumb-size1-example`)}function _p(n,s){n&1&&Hh(0,`doc-breadcrumb-breadcrumb-size2-example`)}function wp(n,s){n&1&&Hh(0,`doc-breadcrumb-breadcrumb-size3-example`)}function Tp(n,s){n&1&&Hh(0,`doc-breadcrumb-breadcrumb-size4-example`)}function Ip(n,s){n&1&&Hh(0,`doc-breadcrumb-breadcrumb-size5-example`)}function Ap(n,s){n&1&&Hh(0,`doc-breadcrumb-breadcrumb-size6-example`)}function kp(n,s){if(n&1&&(rs(0,`div`)(1,`h2`,2),RC(2,`Types`),Fu(),rs(3,`doc-code-sample`,3)(4,`h3`,4),RC(5,`Breadcrumb`),Fu(),rs(6,`p`),RC(7,`A standard breadcrumb`),Fu(),Lh(8,fp,1,0,`ng-template`,5),Fu(),rs(9,`doc-code-sample`,3),Lh(10,Ep,1,0,`ng-template`,5),Fu(),Hh(11,`br`),rs(12,`h2`,2),RC(13,`Content`),Fu(),rs(14,`doc-code-sample`,3)(15,`h3`,4),RC(16,`Divider`),Fu(),rs(17,`p`),RC(18,`A breadcrumb can contain a divider to show the relationship between sections, this can be formatted as an icon or text`),Fu(),Lh(19,gp,1,0,`ng-template`,5),Fu(),rs(20,`doc-code-sample`,3),Lh(21,bp,1,0,`ng-template`,5),Fu(),rs(22,`doc-code-sample`,3)(23,`h3`,4),RC(24,`Section`),Fu(),rs(25,`p`),RC(26,`A breadcrumb can contain sections that can either be formatted as a link or text`),Fu(),Lh(27,yp,1,0,`ng-template`,5),Fu(),rs(28,`doc-code-sample`,3)(29,`h3`,4),RC(30,`Link`),Fu(),rs(31,`p`),RC(32,`A section may be linkable or contain a link`),Fu(),Lh(33,Cp,1,0,`ng-template`,5),Fu(),Hh(34,`br`),rs(35,`h2`,2),RC(36,`States`),Fu(),rs(37,`doc-code-sample`,3)(38,`h3`,4),RC(39,`Active`),Fu(),rs(40,`p`),RC(41,`A section can be active`),Fu(),Lh(42,Fp,1,0,`ng-template`,5),Fu(),Hh(43,`br`),rs(44,`h2`,2),RC(45,`Variations`),Fu(),rs(46,`doc-code-sample`,3)(47,`h3`,4),RC(48,`Size`),Fu(),rs(49,`p`),RC(50,`A breadcrumb can vary in size`),Fu(),Lh(51,Dp,1,0,`ng-template`,5),Fu(),rs(52,`doc-code-sample`,3),Lh(53,Mp,1,0,`ng-template`,5),Fu(),rs(54,`doc-code-sample`,3),Lh(55,_p,1,0,`ng-template`,5),Fu(),rs(56,`doc-code-sample`,3),Lh(57,wp,1,0,`ng-template`,5),Fu(),rs(58,`doc-code-sample`,3),Lh(59,Tp,1,0,`ng-template`,5),Fu(),rs(60,`doc-code-sample`,3),Lh(61,Ip,1,0,`ng-template`,5),Fu(),rs(62,`doc-code-sample`,3),Lh(63,Ap,1,0,`ng-template`,5),Fu()()),n&2){let a=tC();HD(3),Bh(`templateCode`,a.snippetStd),HD(6),Bh(`templateCode`,a.snippetStd1),HD(5),Bh(`templateCode`,a.snippetContent1),HD(6),Bh(`templateCode`,a.snippetContent2),HD(2),Bh(`templateCode`,a.snippetSection),HD(6),Bh(`templateCode`,a.snippetLink),HD(9),Bh(`templateCode`,a.snippetActive),HD(9),Bh(`templateCode`,a.snippetSize),HD(6),Bh(`templateCode`,a.snippetSize1),HD(2),Bh(`templateCode`,a.snippetSize2),HD(2),Bh(`templateCode`,a.snippetSize3),HD(2),Bh(`templateCode`,a.snippetSize4),HD(2),Bh(`templateCode`,a.snippetSize5),HD(2),Bh(`templateCode`,a.snippetSize6)}}function Bp(n,s){n&1&&(rs(0,`div`)(1,`h2`,2),RC(2,`sui-breadcrumb`),Fu(),rs(3,`h4`,4),RC(4,`Properties`),Fu(),rs(5,`table`,6)(6,`thead`)(7,`tr`)(8,`th`),RC(9,`Property`),Fu(),rs(10,`th`),RC(11,`Description`),Fu(),rs(12,`th`),RC(13,`Type`),Fu(),rs(14,`th`),RC(15,`Default`),Fu()()(),rs(16,`tbody`)(17,`tr`)(18,`td`),RC(19,`suiSize`),Fu(),rs(20,`td`),RC(21,`Set the breadcrumb size. Allowed values could be `),rs(22,`span`,7),RC(23,`mini`),Fu(),RC(24,` | `),rs(25,`span`,7),RC(26,`tiny`),Fu(),RC(27,` | `),rs(28,`span`,7),RC(29,`small`),Fu(),RC(30,` | `),rs(31,`span`,7),RC(32,`medium`),Fu(),RC(33,` | `),rs(34,`span`,7),RC(35,`big`),Fu(),RC(36,` | `),rs(37,`span`,7),RC(38,`huge`),Fu(),RC(39,` | `),rs(40,`span`,7),RC(41,`massive`),Fu(),RC(42,` | `),rs(43,`span`,7),RC(44,`null`),Fu()(),rs(45,`td`)(46,`div`,8),RC(47,` string `),Fu()(),rs(48,`td`)(49,`div`,9),RC(50,` null `),Fu()()()()(),Hh(51,`br`),rs(52,`h2`,2),RC(53,`suiBreadcrumbDivider`),Fu(),rs(54,`h4`,4),RC(55,`Properties`),Fu(),rs(56,`table`,6)(57,`thead`)(58,`tr`)(59,`th`),RC(60,`Property`),Fu(),rs(61,`th`),RC(62,`Description`),Fu(),rs(63,`th`),RC(64,`Type`),Fu(),rs(65,`th`),RC(66,`Default`),Fu()()(),rs(67,`tbody`)(68,`tr`)(69,`td`),RC(70,`suiIcon`),Fu(),rs(71,`td`),RC(72,` Determine the icon to be used as the divider `),Fu(),rs(73,`td`)(74,`div`,8),RC(75,` string `),Fu()(),rs(76,`td`)(77,`div`,9),RC(78,` '' `),Fu()()()()(),Hh(79,`br`),rs(80,`h2`,2),RC(81,`suiBreadcrumbSection`),Fu(),rs(82,`h4`,4),RC(83,`Properties`),Fu(),rs(84,`table`,6)(85,`thead`)(86,`tr`)(87,`th`),RC(88,`Property`),Fu(),rs(89,`th`),RC(90,`Description`),Fu(),rs(91,`th`),RC(92,`Type`),Fu(),rs(93,`th`),RC(94,`Default`),Fu()()(),rs(95,`tbody`)(96,`tr`)(97,`td`),RC(98,`suiActive`),Fu(),rs(99,`td`),RC(100,` Determine whether or not the breadcrumb section is active `),Fu(),rs(101,`td`)(102,`div`,8),RC(103,` boolean `),Fu()(),rs(104,`td`)(105,`div`,9),RC(106,` false `),Fu()()()()()())}var rr=(()=>{class n{constructor(a){this.snippetStd=kd,this.snippetStd1=Bd,this.snippetContent1=Gd,this.snippetContent2=Nd,this.snippetSection=Wd,this.snippetLink=Rd,this.snippetActive=Pd,this.snippetSize=zd,this.snippetSize1=Jd,this.snippetSize2=Ld,this.snippetSize3=Hd,this.snippetSize4=Vd,this.snippetSize5=qd,this.snippetSize6=Od,a.setTitle(`Breadcrumb | Ngx Semantic`)}static{this.ɵfac=function(l){return new(l||n)(Ce(tV))}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-breadcrumb`]],standalone:!1,decls:3,vars:2,consts:[[`header`,`Breadcrumb`,`subHeader`,`A breadcrumb is used to show hierarchy between content`],[4,`docPageContent`],[`sui-header`,``,`suiDividing`,``],[3,`templateCode`],[`sui-header`,``],[`docDemo`,``],[`sui-table`,``,`suiCelled`,``,`suiDefinition`,``],[`sui-label`,``],[`sui-label`,``,`suiColour`,`teal`],[`sui-label`,``,`suiColour`,`grey`]],template:function(l,d){l&1&&(rs(0,`doc-page`,0),Lh(1,kp,64,14,`div`,1)(2,Bp,107,0,`div`,1),Fu()),l&2&&(HD(),Bh(`docPageContent`,`definition`),HD(),Bh(`docPageContent`,`api`))},dependencies:[wr,vr,Ri$1,Oi$2,Ys$1,U$1,fi$2,jd,Yd,Xd,$d,Kd,Qd,Zd,er,tr,ir,nr,ar,lr,dr],encapsulation:2,changeDetection:1})}}return n})();var Gp=[{path:`messages`,component:Ad},{path:`breadcrumb`,component:rr},{path:`grid`,component:fn},{path:`form`,component:Fi},{path:`menu`,component:qa},{path:`table`,component:Ql}];var mr=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵmod=Cn$1({type:n})}static{this.ɵinj=bt$1({imports:[Ms.forChild(Gp),Ms]})}}return n})();var s2=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵmod=Cn$1({type:n})}static{this.ɵinj=bt$1({imports:[rl$1,Pe,Kr$1,xi$1,Vt$1,Js$1,ci$1,mr,Ud,K,gi$1,U,bi$1,bi$2,pi$1,yi$1,At$1,He,We]})}}return n})();export{s2 as CollectionsModule};