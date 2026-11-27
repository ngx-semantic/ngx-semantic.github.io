import{_ as wi,b as xi$1,d as di$1,f as fi$1,g as ui$1,h as pi$1,i as Oi,m as hi$1,o as Ri,p as he,r as Ni,s as Te,t as Fn$1,u as ct$1,v as wt$1,y as xe}from"./chunk-CfAt3Y7k.js";import{$t as Y,A as yi$1,Bn as rl,C as mi$1,Ct as Ks,D as vr,E as vi$1,Gn as tC,Hn as rs,I as z,It as Pw,Jn as to,Jt as Vw,K as Js,Kn as tV,Kt as Ve,M as ze,On as ny,Ot as NE,P as B,Pn as qI,Q as ve,St as KT,Tt as Lh,Vt as RC,Wt as U,Xn as uo,Xt as WI,Y as Ys,Yn as tt,Yt as WC,Zt as Wh,_t as Hh,at as Ce,b as gi$1,bn as kd,cr as zI,d as Ri$1,dn as eC,dt as Fu,er as wI,et as $I,fn as g,ft as GC,g as bi$1,gt as HD,hn as he$1,ht as HC,i as Dr,k as wr,ln as dg,nn as ZI,on as bt$1,or as yn,ot as Cn$1,pt as GI,q as Ms,qn as tg,qt as Vh,rr as xE,rt as Bh,s as Kr,sn as cC,t as At$1,u as Oi$1,vt as Hu,wn as lg,wt as Ld,xt as Ie,y as fi$2}from"./main-NVGTV2FN.js";import{a as K,c as bi$2,l as ci$1,o as U$1,r as Ii,t as Di,u as li$1}from"./chunk-hNFaUrk0.js";var nt=`<form sui-form
      suiFormValidation
      [suiState]="state"
      [suiFields]="fields"
      (suiOnSuccess)="state = 'success'"
      (suiOnFailure)="state = 'error'">
  <h4 sui-header
      suiDividing>Tell Us About Yourself</h4>
  <div suiFormFields
       suiWidth="two">
    <div suiFormField>
      <label for="rules-name">Name</label>
      <input id="rules-name"
             name="name"
             type="text"
             placeholder="Name">
    </div>
    <div suiFormField>
      <label for="rules-gender">Gender</label>
      <select id="rules-gender"
              name="gender">
        <option value="">Gender</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>
    </div>
  </div>
  <div suiFormField>
    <label for="rules-username">Username</label>
    <input id="rules-username"
           name="username"
           type="text"
           placeholder="Username">
  </div>
  <div suiFormField>
    <label for="rules-password">Password</label>
    <input id="rules-password"
           name="password"
           type="password"
           placeholder="Password">
  </div>
  <div suiFormField>
    <label for="rules-skills">Skills</label>
    <select id="rules-skills"
            name="skills"
            multiple>
      <option value="css">CSS</option>
      <option value="html">HTML</option>
      <option value="javascript">Javascript</option>
      <option value="design">Graphic Design</option>
      <option value="plumbing">Plumbing</option>
      <option value="engineering">Mechanical Engineering</option>
      <option value="repair">Kitchen Repair</option>
    </select>
  </div>
  <div suiFormField>
    <div class="ui checkbox">
      <input id="rules-terms"
             name="terms"
             type="checkbox">
      <label for="rules-terms">I agree to the terms and conditions</label>
    </div>
  </div>
  <button sui-button
          suiColour="primary"
          type="submit">
    Submit
  </button>
  <div class="ui success message">
    <div class="header">Form Submitted</div>
    <p>Every field passed validation.</p>
  </div>
  <div class="ui error message"></div>
</form>
`;var at=`state: 'success' | 'error' | null = null;
fields = {
  name: 'empty',
  gender: 'empty',
  username: 'empty',
  password: ['minLength[6]', 'empty'],
  skills: ['minCount[2]', 'empty'],
  terms: 'checked'
};
`;var lt=`<form sui-form
      suiFormValidation
      [suiState]="state"
      [suiFields]="fields"
      (suiOnSuccess)="state = 'success'"
      (suiOnFailure)="state = 'error'">
  <div suiFormField>
    <label for="longhand-name">Name</label>
    <input id="longhand-name"
           name="name"
           type="text"
           placeholder="Name">
  </div>
  <div suiFormField>
    <label for="longhand-username">Username</label>
    <input id="longhand-username"
           name="username"
           type="text"
           placeholder="Username">
  </div>
  <div suiFormField>
    <label for="longhand-password">Password</label>
    <input id="longhand-password"
           name="password"
           type="password"
           placeholder="Password">
  </div>
  <div suiFormField>
    <div class="ui checkbox">
      <input id="longhand-terms"
             name="terms"
             type="checkbox">
      <label for="longhand-terms">I agree to the terms and conditions</label>
    </div>
  </div>
  <button sui-button
          suiColour="primary"
          type="submit">
    Submit
  </button>
  <div class="ui success message">
    <div class="header">Form Submitted</div>
    <p>Every field passed validation.</p>
  </div>
  <div class="ui error message"></div>
</form>
`;var rt=`state: 'success' | 'error' | null = null;
fields = {
  name: {
    identifier: 'name',
    rules: [{ type: 'empty', prompt: 'Please enter your name' }]
  },
  username: {
    identifier: 'username',
    rules: [{ type: 'empty', prompt: 'Please enter a username' }]
  },
  password: {
    identifier: 'password',
    rules: [
      { type: 'empty', prompt: 'Please enter a password' },
      { type: 'minLength[6]', prompt: 'Your password must be at least {ruleValue} characters' }
    ]
  },
  terms: {
    identifier: 'terms',
    rules: [{ type: 'checked', prompt: 'You must agree to the terms and conditions' }]
  }
};
`;var ot=`<form sui-form
      suiFormValidation
      [suiState]="state"
      [suiFields]="fields"
      (suiOnSuccess)="state = 'success'"
      (suiOnFailure)="state = 'error'">
  <div suiFormField>
    <label for="params-color">Color</label>
    <input id="params-color"
           name="color"
           type="text"
           placeholder="rgb(255, 255, 255)">
  </div>
  <button sui-button
          suiColour="primary"
          type="submit">
    Submit
  </button>
  <div class="ui success message">
    <div class="header">Form Submitted</div>
    <p>Every field passed validation.</p>
  </div>
  <div class="ui error message"></div>
</form>
`;var st=`state: 'success' | 'error' | null = null;
fields = {
  color: {
    identifier: 'color',
    rules: [{
      type: 'regExp',
      value: /rgb\\((\\d{1,3}), (\\d{1,3}), (\\d{1,3})\\)/i,
      prompt: 'Please enter a colour like rgb(255, 255, 255)'
    }]
  }
};
`;var mt=`<form sui-form
      suiFormValidation
      [suiState]="state"
      [suiFields]="fields"
      (suiOnSuccess)="state = 'success'"
      (suiOnFailure)="state = 'error'">
  <div suiFormField>
    <label for="prompts-field1">Field 1</label>
    <input id="prompts-field1"
           name="field1"
           type="text"
           placeholder="Field 1">
  </div>
  <div suiFormField>
    <label for="prompts-field2">Field 2</label>
    <input id="prompts-field2"
           name="field2"
           type="text"
           placeholder="Field 2">
  </div>
  <div suiFormField>
    <label for="prompts-field3">Field 3</label>
    <input id="prompts-field3"
           name="field3"
           type="text"
           placeholder="Field 3">
  </div>
  <button sui-button
          suiColour="primary"
          type="submit">
    Submit
  </button>
  <div class="ui success message">
    <div class="header">Form Submitted</div>
    <p>Every field passed validation.</p>
  </div>
  <div class="ui error message"></div>
</form>
`;var dt=`state: 'success' | 'error' | null = null;
fields = {
  field1: {
    rules: [{ type: 'empty' }]
  },
  field2: {
    rules: [{
      type: 'exactly[dog]',
      prompt: '{name} is set to "{value}" that is totally wrong. It should be {ruleValue}'
    }]
  },
  field3: {
    rules: [{
      type: 'exactly[cat]',
      prompt: (value: unknown) => value === 'dog' ? 'I told you to put cat, not dog!' : 'That is not cat'
    }]
  }
};
`;var ut=`<form sui-form
      suiFormValidation
      [suiState]="state"
      [suiFields]="fields"
      (suiOnSuccess)="state = 'success'"
      (suiOnFailure)="state = 'error'">
  <div suiFormField>
    <label for="match-special-name">Special Field</label>
    <input id="match-special-name"
           name="special-name"
           type="text"
           placeholder="Special Field">
  </div>
  <div suiFormField>
    <label for="match-server">Server Name</label>
    <input id="match-server"
           name="user[name]"
           data-validate="serverName"
           type="text"
           placeholder="Server Name">
  </div>
  <button sui-button
          suiColour="primary"
          type="submit">
    Submit
  </button>
  <div class="ui success message">
    <div class="header">Form Submitted</div>
    <p>Every field passed validation.</p>
  </div>
  <div class="ui error message"></div>
</form>
`;var pt=`state: 'success' | 'error' | null = null;
fields = {
  // fields are matched by id, then name, then data-validate
  name: {
    identifier: 'special-name',
    rules: [{ type: 'empty' }]
  },
  serverName: 'empty'
};
`;var ct=`<form sui-form
      suiFormValidation
      [suiState]="state"
      [suiFields]="fields"
      suiInline
      suiOn="blur"
      (suiOnSuccess)="state = 'success'"
      (suiOnFailure)="state = 'error'">
  <div suiFormFields
       suiWidth="two">
    <div suiFormField>
      <label for="inline-first-name">First Name</label>
      <input id="inline-first-name"
             name="first-name"
             type="text"
             placeholder="First Name">
    </div>
    <div suiFormField>
      <label for="inline-last-name">Last Name</label>
      <input id="inline-last-name"
             name="last-name"
             type="text"
             placeholder="Last Name">
    </div>
  </div>
  <div suiFormField>
    <label for="inline-username">Username</label>
    <input id="inline-username"
           name="username"
           type="text"
           placeholder="Username">
  </div>
  <div suiFormField>
    <label for="inline-password">Password</label>
    <input id="inline-password"
           name="password"
           type="password"
           placeholder="Password">
  </div>
  <div suiFormField>
    <div class="ui checkbox">
      <input id="inline-terms"
             name="terms"
             type="checkbox">
      <label for="inline-terms">I agree to the Terms and Conditions</label>
    </div>
  </div>
  <button sui-button
          suiColour="primary"
          type="submit">
    Submit
  </button>
  <div class="ui success message">
    <div class="header">Form Submitted</div>
    <p>Every field passed validation.</p>
  </div>
</form>
`;var ft=`state: 'success' | 'error' | null = null;
fields = {
  'first-name': 'empty',
  'last-name': 'empty',
  username: 'empty',
  password: ['minLength[6]', 'empty'],
  terms: 'checked'
};
`;var ht=`<form sui-form
      suiFormValidation
      [suiState]="state"
      [suiFields]="fields"
      (suiOnSuccess)="state = 'success'"
      (suiOnFailure)="state = 'error'">
  <div suiFormField>
    <div class="ui checkbox">
      <input id="depends-isDoctor"
             name="isDoctor"
             type="checkbox">
      <label for="depends-isDoctor">Are you a doctor?</label>
    </div>
  </div>
  <div suiFormField>
    <label for="depends-yearsPracticed">How long have you been a medical professional</label>
    <input id="depends-yearsPracticed"
           name="yearsPracticed"
           type="text"
           placeholder="Years">
  </div>
  <button sui-button
          suiColour="primary"
          type="submit">
    Submit
  </button>
  <div class="ui success message">
    <div class="header">Form Submitted</div>
    <p>Every field passed validation.</p>
  </div>
  <div class="ui error message"></div>
</form>
`;var vt=`state: 'success' | 'error' | null = null;
fields = {
  yearsPracticed: {
    identifier: 'yearsPracticed',
    depends: 'isDoctor',
    rules: [{ type: 'empty', prompt: 'Please enter the number of years you have been a doctor' }]
  }
};
`;var xt=`<form sui-form
      suiFormValidation
      [suiState]="state"
      [suiFields]="fields"
      (suiOnSuccess)="state = 'success'"
      (suiOnFailure)="state = 'error'">
  <p>Your tickets are all ready to print. Where would you like to send a receipt?</p>
  <div suiFormField>
    <label for="optional-email">E-mail</label>
    <input id="optional-email"
           name="email"
           type="text"
           placeholder="joe@schmoe.com">
  </div>
  <div suiFormField>
    <label for="optional-cc-email">Additional E-mail</label>
    <input id="optional-cc-email"
           name="cc-email"
           type="text"
           placeholder="mom@schmoe.com">
  </div>
  <button sui-button
          suiColour="primary"
          type="submit">
    Submit
  </button>
  <div class="ui success message">
    <div class="header">Form Submitted</div>
    <p>Every field passed validation.</p>
  </div>
  <div class="ui error message"></div>
</form>
`;var St=`state: 'success' | 'error' | null = null;
fields = {
  email: {
    identifier: 'email',
    rules: [{ type: 'email', prompt: 'Please enter a valid e-mail' }]
  },
  ccEmail: {
    identifier: 'cc-email',
    optional: true,
    rules: [{ type: 'email', prompt: 'Please enter a valid second e-mail' }]
  }
};
`;var yt=`<form sui-form
      suiFormValidation
      #validation="suiFormValidation"
      [suiState]="state"
      [suiFields]="fields"
      (suiOnSuccess)="state = 'success'"
      (suiOnFailure)="state = 'error'">
  <div suiFormFields
       suiWidth="two">
    <div suiFormField>
      <label for="prog-name">Name</label>
      <input id="prog-name"
             name="name"
             type="text"
             placeholder="Name">
    </div>
    <div suiFormField>
      <label for="prog-gender">Gender</label>
      <select id="prog-gender"
              name="gender">
        <option value="">Gender</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>
    </div>
  </div>
  <div suiFormField>
    <label for="prog-username">Username</label>
    <input id="prog-username"
           name="username"
           type="text"
           placeholder="Username">
  </div>
  <div suiFormField>
    <label for="prog-colors">Favorite Colors</label>
    <select id="prog-colors"
            name="colors"
            multiple>
      <option value="red">Red</option>
      <option value="blue">Blue</option>
      <option value="green">Green</option>
      <option value="grey">Grey</option>
    </select>
  </div>
  <div suiFormField>
    <div class="ui checkbox">
      <input id="prog-terms"
             name="terms"
             type="checkbox">
      <label for="prog-terms">I agree to the terms and conditions</label>
    </div>
  </div>
  <div sui-buttons
       suiSize="small">
    <button sui-button
            type="button"
            (click)="validation.validateForm()">
      Validate Form
    </button>
    <button sui-button
            type="button"
            (click)="output = validation.isValid('name') ? 'Name is valid' : 'Name is invalid'">
      Is Name Valid?
    </button>
    <button sui-button
            type="button"
            (click)="validation.setValues(sample)">
      Set Values
    </button>
    <button sui-button
            type="button"
            (click)="output = validation.getValues()">
      Get Values
    </button>
    <button sui-button
            type="button"
            (click)="validation.reset(); state = null">
      Reset
    </button>
    <button sui-button
            type="button"
            (click)="validation.clear(); state = null">
      Clear
    </button>
  </div>
  <div class="ui success message">
    <div class="header">Form Submitted</div>
    <p>Every field passed validation.</p>
  </div>
  <div class="ui error message"></div>
  @if (output) {
    <pre>{{ output | json }}</pre>
  }
</form>
`;var gt=`state: 'success' | 'error' | null = null;
output: unknown = null;
fields = {
  name: 'empty',
  gender: 'empty',
  username: 'empty',
  terms: 'checked'
};
sample = {
  name: 'Jack',
  gender: 'male',
  username: 'jlukic',
  colors: ['red', 'grey'],
  terms: true
};
`;var Et=`<form sui-form
      suiFormValidation
      suiInline
      [formGroup]="profile"
      [suiFields]="fields"
      (suiOnSuccess)="submitted = profile.value">
  <div suiFormField>
    <label for="email">E-mail</label>
    <input id="email"
           formControlName="email"
           placeholder="joe@schmoe.com">
  </div>
  <div suiFormField>
    <label for="age">Age</label>
    <input id="age"
           formControlName="age"
           placeholder="18 to 120">
  </div>
  @if (profile.controls.email.errors?.['suiFormValidation']; as message) {
    <div sui-message
         suiState="warning">
      The e-mail control has the error: {{ message }}
    </div>
  }
  <button sui-button
          suiColour="primary"
          type="submit">
    Submit
  </button>
  @if (submitted) {
    <pre>{{ submitted | json }}</pre>
  }
</form>
`;var bt=`import { FormControl, FormGroup } from '@angular/forms';

submitted: unknown = null;
profile = new FormGroup({
  email: new FormControl(''),
  age: new FormControl('')
});
fields = {
  email: ['empty', 'email'],
  age: 'integer[18..120]'
};
`;var Ft=`<form sui-form
      suiFormValidation
      [suiState]="state"
      [suiFields]="fields"
      suiInline
      suiOn="blur"
      (suiOnSuccess)="state = 'success'"
      (suiOnFailure)="state = 'error'">
  <div suiFormField>
    <label for="empty-empty">Empty</label>
    <input id="empty-empty"
           name="empty"
           type="text"
           placeholder="Empty">
  </div>
  <div suiFormField>
    <label for="empty-dropdown">Dropdown</label>
    <select id="empty-dropdown"
            name="dropdown">
      <option value="">Select</option>
      <option value="1">Choice 1</option>
      <option value="2">Choice 2</option>
    </select>
  </div>
  <div suiFormField>
    <div class="ui checkbox">
      <input id="empty-checkbox"
             name="checkbox"
             type="checkbox">
      <label for="empty-checkbox">Checkbox</label>
    </div>
  </div>
  <button sui-button
          suiColour="primary"
          type="submit">
    Submit
  </button>
  <div class="ui success message">
    <div class="header">Form Submitted</div>
    <p>Every field passed validation.</p>
  </div>
</form>
`;var Ct=`state: 'success' | 'error' | null = null;
fields = {
  empty: { rules: [{ type: 'empty', prompt: 'Please enter a value' }] },
  dropdown: { rules: [{ type: 'empty', prompt: 'Please select a dropdown value' }] },
  checkbox: { rules: [{ type: 'checked', prompt: 'Please check the checkbox' }] }
};
`;var _t=`<form sui-form
      suiFormValidation
      [suiState]="state"
      [suiFields]="fields"
      suiInline
      suiOn="blur"
      (suiOnSuccess)="state = 'success'"
      (suiOnFailure)="state = 'error'">
  <div suiFormFields
       suiWidth="two">
    <div suiFormField>
      <label for="type-integer">Integer</label>
      <input id="type-integer"
             name="integer"
             type="text"
             placeholder="1 to 100">
    </div>
    <div suiFormField>
      <label for="type-email">E-mail</label>
      <input id="type-email"
             name="email"
             type="text"
             placeholder="E-mail">
    </div>
  </div>
  <div suiFormFields
       suiWidth="two">
    <div suiFormField>
      <label for="type-decimal">Decimal</label>
      <input id="type-decimal"
             name="decimal"
             type="text"
             placeholder="Decimal">
    </div>
    <div suiFormField>
      <label for="type-number">Number</label>
      <input id="type-number"
             name="number"
             type="text"
             placeholder="Number">
    </div>
  </div>
  <div suiFormFields
       suiWidth="two">
    <div suiFormField>
      <label for="type-url">URL</label>
      <input id="type-url"
             name="url"
             type="text"
             placeholder="URL">
    </div>
    <div suiFormField>
      <label for="type-regex">RegEx</label>
      <input id="type-regex"
             name="regex"
             type="text"
             placeholder="4-16 letter username">
    </div>
  </div>
  <button sui-button
          suiColour="primary"
          type="submit">
    Submit
  </button>
  <div class="ui success message">
    <div class="header">Form Submitted</div>
    <p>Every field passed validation.</p>
  </div>
</form>
`;var wt=`state: 'success' | 'error' | null = null;
fields = {
  integer: { rules: [{ type: 'integer[1..100]', prompt: 'Please enter an integer value' }] },
  decimal: { rules: [{ type: 'decimal', prompt: 'Please enter a valid decimal' }] },
  number: { rules: [{ type: 'number', prompt: 'Please enter a valid number' }] },
  email: { rules: [{ type: 'email', prompt: 'Please enter a valid e-mail' }] },
  url: { rules: [{ type: 'url', prompt: 'Please enter a url' }] },
  regex: { rules: [{ type: 'regExp[/^[a-z0-9_-]{4,16}$/]', prompt: 'Please enter a 4-16 letter username' }] }
};
`;var Ot=`<form sui-form
      suiFormValidation
      [suiState]="state"
      [suiFields]="fields"
      suiInline
      suiOn="blur"
      (suiOnSuccess)="state = 'success'"
      (suiOnFailure)="state = 'error'">
  <div suiFormFields
       suiWidth="two">
    <div suiFormField>
      <label for="pay-card">Credit Card</label>
      <input id="pay-card"
             name="card"
             type="text"
             placeholder="4565340519181845">
    </div>
    <div suiFormField>
      <label for="pay-exact-card">Certain Type</label>
      <input id="pay-exact-card"
             name="exact-card"
             type="text"
             placeholder="Visa or American Express">
    </div>
  </div>
  <button sui-button
          suiColour="primary"
          type="submit">
    Submit
  </button>
  <div class="ui success message">
    <div class="header">Form Submitted</div>
    <p>Every field passed validation.</p>
  </div>
</form>
`;var Vt=`state: 'success' | 'error' | null = null;
fields = {
  card: { rules: [{ type: 'creditCard', prompt: 'Please enter a valid credit card' }] },
  exactCard: {
    identifier: 'exact-card',
    rules: [{ type: 'creditCard[visa,amex]', prompt: 'Please enter a visa or amex card' }]
  }
};
`;var Tt=`<form sui-form
      suiFormValidation
      [suiState]="state"
      [suiFields]="fields"
      suiInline
      suiOn="blur"
      (suiOnSuccess)="state = 'success'"
      (suiOnFailure)="state = 'error'">
  <div suiFormFields
       suiWidth="two">
    <div suiFormField>
      <label for="m-match1">Match 1</label>
      <input id="m-match1"
             name="match1"
             type="text"
             placeholder="Match 1">
    </div>
    <div suiFormField>
      <label for="m-match2">Match 2</label>
      <input id="m-match2"
             name="match2"
             type="text"
             placeholder="Match 2">
    </div>
  </div>
  <div suiFormFields
       suiWidth="two">
    <div suiFormField>
      <label for="m-different1">Different 1</label>
      <input id="m-different1"
             name="different1"
             type="text"
             placeholder="Different 1">
    </div>
    <div suiFormField>
      <label for="m-different2">Different 2</label>
      <input id="m-different2"
             name="different2"
             type="text"
             placeholder="Different 2">
    </div>
  </div>
  <button sui-button
          suiColour="primary"
          type="submit">
    Submit
  </button>
  <div class="ui success message">
    <div class="header">Form Submitted</div>
    <p>Every field passed validation.</p>
  </div>
</form>
`;var Pt=`state: 'success' | 'error' | null = null;
fields = {
  match: {
    identifier: 'match2',
    rules: [{ type: 'match[match1]', prompt: 'Please put the same value in both fields' }]
  },
  different: {
    identifier: 'different2',
    rules: [{ type: 'different[different1]', prompt: 'Please put different values for each field' }]
  }
};
`;var Dt=`<form sui-form
      suiFormValidation
      [suiState]="state"
      [suiFields]="fields"
      suiInline
      suiOn="blur"
      (suiOnSuccess)="state = 'success'"
      (suiOnFailure)="state = 'error'">
  <div suiFormField>
    <label for="len-minLength">minLength</label>
    <input id="len-minLength"
           name="minLength"
           type="text"
           placeholder="At least 10 characters">
  </div>
  <div suiFormField>
    <label for="len-exactLength">Exact Length</label>
    <input id="len-exactLength"
           name="exactLength"
           type="text"
           placeholder="Exactly 6 characters">
  </div>
  <div suiFormField>
    <label for="len-maxLength">maxLength</label>
    <input id="len-maxLength"
           name="maxLength"
           type="text"
           placeholder="At most 10 characters">
  </div>
  <button sui-button
          suiColour="primary"
          type="submit">
    Submit
  </button>
  <div class="ui success message">
    <div class="header">Form Submitted</div>
    <p>Every field passed validation.</p>
  </div>
</form>
`;var Rt=`state: 'success' | 'error' | null = null;
fields = {
  minLength: { rules: [{ type: 'minLength[10]', prompt: 'Please enter at least 10 characters' }] },
  exactLength: { rules: [{ type: 'exactLength[6]', prompt: 'Please enter exactly 6 characters' }] },
  maxLength: { rules: [{ type: 'maxLength[10]', prompt: 'Please enter at most 10 characters' }] }
};
`;var kt=`<form sui-form
      suiFormValidation
      [suiState]="state"
      [suiFields]="fields"
      suiInline
      suiOn="blur"
      (suiOnSuccess)="state = 'success'"
      (suiOnFailure)="state = 'error'">
  <div suiFormFields
       suiWidth="two">
    <div suiFormField>
      <label for="content-is">is</label>
      <input id="content-is"
             name="is"
             type="text"
             placeholder="is">
    </div>
    <div suiFormField>
      <label for="content-isExactly">isExactly</label>
      <input id="content-isExactly"
             name="isExactly"
             type="text"
             placeholder="isExactly">
    </div>
  </div>
  <div suiFormFields
       suiWidth="two">
    <div suiFormField>
      <label for="content-not">not</label>
      <input id="content-not"
             name="not"
             type="text"
             placeholder="not">
    </div>
    <div suiFormField>
      <label for="content-notExactly">notExactly</label>
      <input id="content-notExactly"
             name="notExactly"
             type="text"
             placeholder="notExactly">
    </div>
  </div>
  <div suiFormFields
       suiWidth="two">
    <div suiFormField>
      <label for="content-contains">contains</label>
      <input id="content-contains"
             name="contains"
             type="text"
             placeholder="contains">
    </div>
    <div suiFormField>
      <label for="content-containsExactly">containsExactly</label>
      <input id="content-containsExactly"
             name="containsExactly"
             type="text"
             placeholder="containsExactly">
    </div>
  </div>
  <div suiFormFields
       suiWidth="two">
    <div suiFormField>
      <label for="content-doesntContain">doesntContain</label>
      <input id="content-doesntContain"
             name="doesntContain"
             type="text"
             placeholder="doesntContain">
    </div>
    <div suiFormField>
      <label for="content-doesntContainExactly">doesntContainExactly</label>
      <input id="content-doesntContainExactly"
             name="doesntContainExactly"
             type="text"
             placeholder="doesntContainExactly">
    </div>
  </div>
  <button sui-button
          suiColour="primary"
          type="submit">
    Submit
  </button>
  <div class="ui success message">
    <div class="header">Form Submitted</div>
    <p>Every field passed validation.</p>
  </div>
</form>
`;var It=`state: 'success' | 'error' | null = null;
fields = {
  is: { rules: [{ type: 'is[dog]', prompt: 'Please enter exactly "dog"' }] },
  isExactly: { rules: [{ type: 'isExactly[dog]', prompt: 'Please enter exactly "dog"' }] },
  not: { rules: [{ type: 'not[dog]', prompt: 'Please enter a value, but not "dog"' }] },
  notExactly: { rules: [{ type: 'notExactly[dog]', prompt: 'Please enter a value, but not exactly "dog"' }] },
  contains: { rules: [{ type: 'contains[dog]', prompt: 'Please enter a value containing "dog"' }] },
  containsExactly: { rules: [{ type: 'containsExactly[dog]', prompt: 'Please enter a value containing exactly "dog"' }] },
  doesntContain: { rules: [{ type: 'doesntContain[dog]', prompt: 'Please enter a value not containing "dog"' }] },
  doesntContainExactly: { rules: [{ type: 'doesntContainExactly[dog]', prompt: 'Please enter a value not containing exactly "dog"' }] }
};
`;var Mt=`<form sui-form
      suiFormValidation
      [suiState]="state"
      [suiFields]="fields"
      suiInline
      suiOn="change"
      (suiOnSuccess)="state = 'success'"
      (suiOnFailure)="state = 'error'">
  <div suiFormField>
    <label for="count-exactCount">Exact Count</label>
    <select id="count-exactCount"
            name="exactCount"
            multiple>
      <option value="1">1</option>
      <option value="2">2</option>
      <option value="3">3</option>
      <option value="4">4</option>
      <option value="5">5</option>
    </select>
  </div>
  <div suiFormField>
    <label for="count-minCount">Minimum Count</label>
    <select id="count-minCount"
            name="minCount"
            multiple>
      <option value="1">1</option>
      <option value="2">2</option>
      <option value="3">3</option>
      <option value="4">4</option>
      <option value="5">5</option>
    </select>
  </div>
  <div suiFormField>
    <label for="count-maxCount">Maximum Count</label>
    <select id="count-maxCount"
            name="maxCount"
            multiple>
      <option value="1">1</option>
      <option value="2">2</option>
      <option value="3">3</option>
      <option value="4">4</option>
      <option value="5">5</option>
    </select>
  </div>
  <button sui-button
          suiColour="primary"
          type="submit">
    Submit
  </button>
  <div class="ui success message">
    <div class="header">Form Submitted</div>
    <p>Every field passed validation.</p>
  </div>
</form>
`;var Nt=`state: 'success' | 'error' | null = null;
fields = {
  minCount: { rules: [{ type: 'minCount[2]', prompt: 'Please select at least 2 values' }] },
  maxCount: { rules: [{ type: 'maxCount[2]', prompt: 'Please select a max of 2 values' }] },
  exactCount: { rules: [{ type: 'exactCount[2]', prompt: 'Please select 2 values' }] }
};
`;function dn(n,u){if(n&1&&(rs(0,`pre`),RC(1),GC(2,`json`),Fu()),n&2){let a=tC();HD(),lg(WC(2,1,a.output))}}function un(n,u){n&1&&(rs(0,`div`,6),RC(1),Fu()),n&2&&(HD(),Hu(` The e-mail control has the error: `,u,` `))}function pn(n,u){if(n&1&&(rs(0,`pre`),RC(1),GC(2,`json`),Fu()),n&2){let a=tC();HD(),lg(WC(2,1,a.submitted))}}var Lt=(()=>{class n{constructor(){this.state=null,this.fields={name:`empty`,gender:`empty`,username:`empty`,password:[`minLength[6]`,`empty`],skills:[`minCount[2]`,`empty`],terms:`checked`}}static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-validation-specifying-rules-example`]],standalone:!1,decls:57,vars:2,consts:[[`sui-form`,``,`suiFormValidation`,``,3,`suiOnSuccess`,`suiOnFailure`,`suiState`,`suiFields`],[`sui-header`,``,`suiDividing`,``],[`suiFormFields`,``,`suiWidth`,`two`],[`suiFormField`,``],[`for`,`rules-name`],[`id`,`rules-name`,`name`,`name`,`type`,`text`,`placeholder`,`Name`],[`for`,`rules-gender`],[`id`,`rules-gender`,`name`,`gender`],[`value`,``],[`value`,`male`],[`value`,`female`],[`for`,`rules-username`],[`id`,`rules-username`,`name`,`username`,`type`,`text`,`placeholder`,`Username`],[`for`,`rules-password`],[`id`,`rules-password`,`name`,`password`,`type`,`password`,`placeholder`,`Password`],[`for`,`rules-skills`],[`id`,`rules-skills`,`name`,`skills`,`multiple`,``],[`value`,`css`],[`value`,`html`],[`value`,`javascript`],[`value`,`design`],[`value`,`plumbing`],[`value`,`engineering`],[`value`,`repair`],[1,`ui`,`checkbox`],[`id`,`rules-terms`,`name`,`terms`,`type`,`checkbox`],[`for`,`rules-terms`],[`sui-button`,``,`suiColour`,`primary`,`type`,`submit`],[1,`ui`,`success`,`message`],[1,`header`],[1,`ui`,`error`,`message`]],template:function(l,r){l&1&&(rs(0,`form`,0),Wh(`suiOnSuccess`,function(){return r.state=`success`})(`suiOnFailure`,function(){return r.state=`error`}),rs(1,`h4`,1),RC(2,`Tell Us About Yourself`),Fu(),rs(3,`div`,2)(4,`div`,3)(5,`label`,4),RC(6,`Name`),Fu(),Hh(7,`input`,5),Fu(),rs(8,`div`,3)(9,`label`,6),RC(10,`Gender`),Fu(),rs(11,`select`,7)(12,`option`,8),RC(13,`Gender`),Fu(),rs(14,`option`,9),RC(15,`Male`),Fu(),rs(16,`option`,10),RC(17,`Female`),Fu()()()(),rs(18,`div`,3)(19,`label`,11),RC(20,`Username`),Fu(),Hh(21,`input`,12),Fu(),rs(22,`div`,3)(23,`label`,13),RC(24,`Password`),Fu(),Hh(25,`input`,14),Fu(),rs(26,`div`,3)(27,`label`,15),RC(28,`Skills`),Fu(),rs(29,`select`,16)(30,`option`,17),RC(31,`CSS`),Fu(),rs(32,`option`,18),RC(33,`HTML`),Fu(),rs(34,`option`,19),RC(35,`Javascript`),Fu(),rs(36,`option`,20),RC(37,`Graphic Design`),Fu(),rs(38,`option`,21),RC(39,`Plumbing`),Fu(),rs(40,`option`,22),RC(41,`Mechanical Engineering`),Fu(),rs(42,`option`,23),RC(43,`Kitchen Repair`),Fu()()(),rs(44,`div`,3)(45,`div`,24),Hh(46,`input`,25),rs(47,`label`,26),RC(48,`I agree to the terms and conditions`),Fu()()(),rs(49,`button`,27),RC(50,` Submit `),Fu(),rs(51,`div`,28)(52,`div`,29),RC(53,`Form Submitted`),Fu(),rs(54,`p`),RC(55,`Every field passed validation.`),Fu()(),Hh(56,`div`,30),Fu()),l&2&&Bh(`suiState`,r.state)(`suiFields`,r.fields)},dependencies:[hi$1,fi$1,pi$1,di$1,xe,Ni,wi,Oi,Ri,Ii,Ys],encapsulation:2,changeDetection:1})}}return n})();var Bt=(()=>{class n{constructor(){this.state=null,this.fields={name:{identifier:`name`,rules:[{type:`empty`,prompt:`Please enter your name`}]},username:{identifier:`username`,rules:[{type:`empty`,prompt:`Please enter a username`}]},password:{identifier:`password`,rules:[{type:`empty`,prompt:`Please enter a password`},{type:`minLength[6]`,prompt:`Your password must be at least {ruleValue} characters`}]},terms:{identifier:`terms`,rules:[{type:`checked`,prompt:`You must agree to the terms and conditions`}]}}}static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-validation-longhand-example`]],standalone:!1,decls:26,vars:2,consts:[[`sui-form`,``,`suiFormValidation`,``,3,`suiOnSuccess`,`suiOnFailure`,`suiState`,`suiFields`],[`suiFormField`,``],[`for`,`longhand-name`],[`id`,`longhand-name`,`name`,`name`,`type`,`text`,`placeholder`,`Name`],[`for`,`longhand-username`],[`id`,`longhand-username`,`name`,`username`,`type`,`text`,`placeholder`,`Username`],[`for`,`longhand-password`],[`id`,`longhand-password`,`name`,`password`,`type`,`password`,`placeholder`,`Password`],[1,`ui`,`checkbox`],[`id`,`longhand-terms`,`name`,`terms`,`type`,`checkbox`],[`for`,`longhand-terms`],[`sui-button`,``,`suiColour`,`primary`,`type`,`submit`],[1,`ui`,`success`,`message`],[1,`header`],[1,`ui`,`error`,`message`]],template:function(l,r){l&1&&(rs(0,`form`,0),Wh(`suiOnSuccess`,function(){return r.state=`success`})(`suiOnFailure`,function(){return r.state=`error`}),rs(1,`div`,1)(2,`label`,2),RC(3,`Name`),Fu(),Hh(4,`input`,3),Fu(),rs(5,`div`,1)(6,`label`,4),RC(7,`Username`),Fu(),Hh(8,`input`,5),Fu(),rs(9,`div`,1)(10,`label`,6),RC(11,`Password`),Fu(),Hh(12,`input`,7),Fu(),rs(13,`div`,1)(14,`div`,8),Hh(15,`input`,9),rs(16,`label`,10),RC(17,`I agree to the terms and conditions`),Fu()()(),rs(18,`button`,11),RC(19,` Submit `),Fu(),rs(20,`div`,12)(21,`div`,13),RC(22,`Form Submitted`),Fu(),rs(23,`p`),RC(24,`Every field passed validation.`),Fu()(),Hh(25,`div`,14),Fu()),l&2&&Bh(`suiState`,r.state)(`suiFields`,r.fields)},dependencies:[hi$1,di$1,xe,Ni,wi,Ri,Ii],encapsulation:2,changeDetection:1})}}return n})();var Gt=(()=>{class n{constructor(){this.state=null,this.fields={color:{identifier:`color`,rules:[{type:`regExp`,value:/rgb\((\d{1,3}), (\d{1,3}), (\d{1,3})\)/i,prompt:`Please enter a colour like rgb(255, 255, 255)`}]}}}static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-validation-parameters-example`]],standalone:!1,decls:13,vars:2,consts:[[`sui-form`,``,`suiFormValidation`,``,3,`suiOnSuccess`,`suiOnFailure`,`suiState`,`suiFields`],[`suiFormField`,``],[`for`,`params-color`],[`id`,`params-color`,`name`,`color`,`type`,`text`,`placeholder`,`rgb(255, 255, 255)`],[`sui-button`,``,`suiColour`,`primary`,`type`,`submit`],[1,`ui`,`success`,`message`],[1,`header`],[1,`ui`,`error`,`message`]],template:function(l,r){l&1&&(rs(0,`form`,0),Wh(`suiOnSuccess`,function(){return r.state=`success`})(`suiOnFailure`,function(){return r.state=`error`}),rs(1,`div`,1)(2,`label`,2),RC(3,`Color`),Fu(),Hh(4,`input`,3),Fu(),rs(5,`button`,4),RC(6,` Submit `),Fu(),rs(7,`div`,5)(8,`div`,6),RC(9,`Form Submitted`),Fu(),rs(10,`p`),RC(11,`Every field passed validation.`),Fu()(),Hh(12,`div`,7),Fu()),l&2&&Bh(`suiState`,r.state)(`suiFields`,r.fields)},dependencies:[hi$1,di$1,xe,Ni,wi,Ri,Ii],encapsulation:2,changeDetection:1})}}return n})();var At=(()=>{class n{constructor(){this.state=null,this.fields={field1:{rules:[{type:`empty`}]},field2:{rules:[{type:`exactly[dog]`,prompt:`{name} is set to "{value}" that is totally wrong. It should be {ruleValue}`}]},field3:{rules:[{type:`exactly[cat]`,prompt:a=>a===`dog`?`I told you to put cat, not dog!`:`That is not cat`}]}}}static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-validation-prompts-example`]],standalone:!1,decls:21,vars:2,consts:[[`sui-form`,``,`suiFormValidation`,``,3,`suiOnSuccess`,`suiOnFailure`,`suiState`,`suiFields`],[`suiFormField`,``],[`for`,`prompts-field1`],[`id`,`prompts-field1`,`name`,`field1`,`type`,`text`,`placeholder`,`Field 1`],[`for`,`prompts-field2`],[`id`,`prompts-field2`,`name`,`field2`,`type`,`text`,`placeholder`,`Field 2`],[`for`,`prompts-field3`],[`id`,`prompts-field3`,`name`,`field3`,`type`,`text`,`placeholder`,`Field 3`],[`sui-button`,``,`suiColour`,`primary`,`type`,`submit`],[1,`ui`,`success`,`message`],[1,`header`],[1,`ui`,`error`,`message`]],template:function(l,r){l&1&&(rs(0,`form`,0),Wh(`suiOnSuccess`,function(){return r.state=`success`})(`suiOnFailure`,function(){return r.state=`error`}),rs(1,`div`,1)(2,`label`,2),RC(3,`Field 1`),Fu(),Hh(4,`input`,3),Fu(),rs(5,`div`,1)(6,`label`,4),RC(7,`Field 2`),Fu(),Hh(8,`input`,5),Fu(),rs(9,`div`,1)(10,`label`,6),RC(11,`Field 3`),Fu(),Hh(12,`input`,7),Fu(),rs(13,`button`,8),RC(14,` Submit `),Fu(),rs(15,`div`,9)(16,`div`,10),RC(17,`Form Submitted`),Fu(),rs(18,`p`),RC(19,`Every field passed validation.`),Fu()(),Hh(20,`div`,11),Fu()),l&2&&Bh(`suiState`,r.state)(`suiFields`,r.fields)},dependencies:[hi$1,di$1,xe,Ni,wi,Ri,Ii],encapsulation:2,changeDetection:1})}}return n})();var Ut=(()=>{class n{constructor(){this.state=null,this.fields={name:{identifier:`special-name`,rules:[{type:`empty`}]},serverName:`empty`}}static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-validation-matching-fields-example`]],standalone:!1,decls:17,vars:2,consts:[[`sui-form`,``,`suiFormValidation`,``,3,`suiOnSuccess`,`suiOnFailure`,`suiState`,`suiFields`],[`suiFormField`,``],[`for`,`match-special-name`],[`id`,`match-special-name`,`name`,`special-name`,`type`,`text`,`placeholder`,`Special Field`],[`for`,`match-server`],[`id`,`match-server`,`name`,`user[name]`,`data-validate`,`serverName`,`type`,`text`,`placeholder`,`Server Name`],[`sui-button`,``,`suiColour`,`primary`,`type`,`submit`],[1,`ui`,`success`,`message`],[1,`header`],[1,`ui`,`error`,`message`]],template:function(l,r){l&1&&(rs(0,`form`,0),Wh(`suiOnSuccess`,function(){return r.state=`success`})(`suiOnFailure`,function(){return r.state=`error`}),rs(1,`div`,1)(2,`label`,2),RC(3,`Special Field`),Fu(),Hh(4,`input`,3),Fu(),rs(5,`div`,1)(6,`label`,4),RC(7,`Server Name`),Fu(),Hh(8,`input`,5),Fu(),rs(9,`button`,6),RC(10,` Submit `),Fu(),rs(11,`div`,7)(12,`div`,8),RC(13,`Form Submitted`),Fu(),rs(14,`p`),RC(15,`Every field passed validation.`),Fu()(),Hh(16,`div`,9),Fu()),l&2&&Bh(`suiState`,r.state)(`suiFields`,r.fields)},dependencies:[hi$1,di$1,xe,Ni,wi,Ri,Ii],encapsulation:2,changeDetection:1})}}return n})();var Wt=(()=>{class n{constructor(){this.state=null,this.fields={"first-name":`empty`,"last-name":`empty`,username:`empty`,password:[`minLength[6]`,`empty`],terms:`checked`}}static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-validation-inline-example`]],standalone:!1,decls:30,vars:2,consts:[[`sui-form`,``,`suiFormValidation`,``,`suiInline`,``,`suiOn`,`blur`,3,`suiOnSuccess`,`suiOnFailure`,`suiState`,`suiFields`],[`suiFormFields`,``,`suiWidth`,`two`],[`suiFormField`,``],[`for`,`inline-first-name`],[`id`,`inline-first-name`,`name`,`first-name`,`type`,`text`,`placeholder`,`First Name`],[`for`,`inline-last-name`],[`id`,`inline-last-name`,`name`,`last-name`,`type`,`text`,`placeholder`,`Last Name`],[`for`,`inline-username`],[`id`,`inline-username`,`name`,`username`,`type`,`text`,`placeholder`,`Username`],[`for`,`inline-password`],[`id`,`inline-password`,`name`,`password`,`type`,`password`,`placeholder`,`Password`],[1,`ui`,`checkbox`],[`id`,`inline-terms`,`name`,`terms`,`type`,`checkbox`],[`for`,`inline-terms`],[`sui-button`,``,`suiColour`,`primary`,`type`,`submit`],[1,`ui`,`success`,`message`],[1,`header`]],template:function(l,r){l&1&&(rs(0,`form`,0),Wh(`suiOnSuccess`,function(){return r.state=`success`})(`suiOnFailure`,function(){return r.state=`error`}),rs(1,`div`,1)(2,`div`,2)(3,`label`,3),RC(4,`First Name`),Fu(),Hh(5,`input`,4),Fu(),rs(6,`div`,2)(7,`label`,5),RC(8,`Last Name`),Fu(),Hh(9,`input`,6),Fu()(),rs(10,`div`,2)(11,`label`,7),RC(12,`Username`),Fu(),Hh(13,`input`,8),Fu(),rs(14,`div`,2)(15,`label`,9),RC(16,`Password`),Fu(),Hh(17,`input`,10),Fu(),rs(18,`div`,2)(19,`div`,11),Hh(20,`input`,12),rs(21,`label`,13),RC(22,`I agree to the Terms and Conditions`),Fu()()(),rs(23,`button`,14),RC(24,` Submit `),Fu(),rs(25,`div`,15)(26,`div`,16),RC(27,`Form Submitted`),Fu(),rs(28,`p`),RC(29,`Every field passed validation.`),Fu()()()),l&2&&Bh(`suiState`,r.state)(`suiFields`,r.fields)},dependencies:[hi$1,di$1,xe,Ni,wi,Oi,Ri,Ii],encapsulation:2,changeDetection:1})}}return n})();var jt=(()=>{class n{constructor(){this.state=null,this.fields={yearsPracticed:{identifier:`yearsPracticed`,depends:`isDoctor`,rules:[{type:`empty`,prompt:`Please enter the number of years you have been a doctor`}]}}}static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-validation-dependent-example`]],standalone:!1,decls:18,vars:2,consts:[[`sui-form`,``,`suiFormValidation`,``,3,`suiOnSuccess`,`suiOnFailure`,`suiState`,`suiFields`],[`suiFormField`,``],[1,`ui`,`checkbox`],[`id`,`depends-isDoctor`,`name`,`isDoctor`,`type`,`checkbox`],[`for`,`depends-isDoctor`],[`for`,`depends-yearsPracticed`],[`id`,`depends-yearsPracticed`,`name`,`yearsPracticed`,`type`,`text`,`placeholder`,`Years`],[`sui-button`,``,`suiColour`,`primary`,`type`,`submit`],[1,`ui`,`success`,`message`],[1,`header`],[1,`ui`,`error`,`message`]],template:function(l,r){l&1&&(rs(0,`form`,0),Wh(`suiOnSuccess`,function(){return r.state=`success`})(`suiOnFailure`,function(){return r.state=`error`}),rs(1,`div`,1)(2,`div`,2),Hh(3,`input`,3),rs(4,`label`,4),RC(5,`Are you a doctor?`),Fu()()(),rs(6,`div`,1)(7,`label`,5),RC(8,`How long have you been a medical professional`),Fu(),Hh(9,`input`,6),Fu(),rs(10,`button`,7),RC(11,` Submit `),Fu(),rs(12,`div`,8)(13,`div`,9),RC(14,`Form Submitted`),Fu(),rs(15,`p`),RC(16,`Every field passed validation.`),Fu()(),Hh(17,`div`,10),Fu()),l&2&&Bh(`suiState`,r.state)(`suiFields`,r.fields)},dependencies:[hi$1,di$1,xe,Ni,wi,Ri,Ii],encapsulation:2,changeDetection:1})}}return n})();var zt=(()=>{class n{constructor(){this.state=null,this.fields={email:{identifier:`email`,rules:[{type:`email`,prompt:`Please enter a valid e-mail`}]},ccEmail:{identifier:`cc-email`,optional:!0,rules:[{type:`email`,prompt:`Please enter a valid second e-mail`}]}}}static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-validation-optional-example`]],standalone:!1,decls:19,vars:2,consts:[[`sui-form`,``,`suiFormValidation`,``,3,`suiOnSuccess`,`suiOnFailure`,`suiState`,`suiFields`],[`suiFormField`,``],[`for`,`optional-email`],[`id`,`optional-email`,`name`,`email`,`type`,`text`,`placeholder`,`joe@schmoe.com`],[`for`,`optional-cc-email`],[`id`,`optional-cc-email`,`name`,`cc-email`,`type`,`text`,`placeholder`,`mom@schmoe.com`],[`sui-button`,``,`suiColour`,`primary`,`type`,`submit`],[1,`ui`,`success`,`message`],[1,`header`],[1,`ui`,`error`,`message`]],template:function(l,r){l&1&&(rs(0,`form`,0),Wh(`suiOnSuccess`,function(){return r.state=`success`})(`suiOnFailure`,function(){return r.state=`error`}),rs(1,`p`),RC(2,`Your tickets are all ready to print. Where would you like to send a receipt?`),Fu(),rs(3,`div`,1)(4,`label`,2),RC(5,`E-mail`),Fu(),Hh(6,`input`,3),Fu(),rs(7,`div`,1)(8,`label`,4),RC(9,`Additional E-mail`),Fu(),Hh(10,`input`,5),Fu(),rs(11,`button`,6),RC(12,` Submit `),Fu(),rs(13,`div`,7)(14,`div`,8),RC(15,`Form Submitted`),Fu(),rs(16,`p`),RC(17,`Every field passed validation.`),Fu()(),Hh(18,`div`,9),Fu()),l&2&&Bh(`suiState`,r.state)(`suiFields`,r.fields)},dependencies:[hi$1,di$1,xe,Ni,wi,Ri,Ii],encapsulation:2,changeDetection:1})}}return n})();var qt=(()=>{class n{constructor(){this.state=null,this.output=null,this.fields={name:`empty`,gender:`empty`,username:`empty`,terms:`checked`},this.sample={name:`Jack`,gender:`male`,username:`jlukic`,colors:[`red`,`grey`],terms:!0}}static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-validation-programmatic-example`]],standalone:!1,decls:58,vars:3,consts:[[`validation`,`suiFormValidation`],[`sui-form`,``,`suiFormValidation`,``,3,`suiOnSuccess`,`suiOnFailure`,`suiState`,`suiFields`],[`suiFormFields`,``,`suiWidth`,`two`],[`suiFormField`,``],[`for`,`prog-name`],[`id`,`prog-name`,`name`,`name`,`type`,`text`,`placeholder`,`Name`],[`for`,`prog-gender`],[`id`,`prog-gender`,`name`,`gender`],[`value`,``],[`value`,`male`],[`value`,`female`],[`for`,`prog-username`],[`id`,`prog-username`,`name`,`username`,`type`,`text`,`placeholder`,`Username`],[`for`,`prog-colors`],[`id`,`prog-colors`,`name`,`colors`,`multiple`,``],[`value`,`red`],[`value`,`blue`],[`value`,`green`],[`value`,`grey`],[1,`ui`,`checkbox`],[`id`,`prog-terms`,`name`,`terms`,`type`,`checkbox`],[`for`,`prog-terms`],[`sui-buttons`,``,`suiSize`,`small`],[`sui-button`,``,`type`,`button`,3,`click`],[1,`ui`,`success`,`message`],[1,`header`],[1,`ui`,`error`,`message`]],template:function(l,r){if(l&1){let s=eC();rs(0,`form`,1,0),Wh(`suiOnSuccess`,function(){return r.state=`success`})(`suiOnFailure`,function(){return r.state=`error`}),rs(2,`div`,2)(3,`div`,3)(4,`label`,4),RC(5,`Name`),Fu(),Hh(6,`input`,5),Fu(),rs(7,`div`,3)(8,`label`,6),RC(9,`Gender`),Fu(),rs(10,`select`,7)(11,`option`,8),RC(12,`Gender`),Fu(),rs(13,`option`,9),RC(14,`Male`),Fu(),rs(15,`option`,10),RC(16,`Female`),Fu()()()(),rs(17,`div`,3)(18,`label`,11),RC(19,`Username`),Fu(),Hh(20,`input`,12),Fu(),rs(21,`div`,3)(22,`label`,13),RC(23,`Favorite Colors`),Fu(),rs(24,`select`,14)(25,`option`,15),RC(26,`Red`),Fu(),rs(27,`option`,16),RC(28,`Blue`),Fu(),rs(29,`option`,17),RC(30,`Green`),Fu(),rs(31,`option`,18),RC(32,`Grey`),Fu()()(),rs(33,`div`,3)(34,`div`,19),Hh(35,`input`,20),rs(36,`label`,21),RC(37,`I agree to the terms and conditions`),Fu()()(),rs(38,`div`,22)(39,`button`,23),Wh(`click`,function(){Ld(s);let F=cC(1);return kd(F.validateForm())}),RC(40,` Validate Form `),Fu(),rs(41,`button`,23),Wh(`click`,function(){Ld(s);let F=cC(1);return kd(r.output=F.isValid(`name`)?`Name is valid`:`Name is invalid`)}),RC(42,` Is Name Valid? `),Fu(),rs(43,`button`,23),Wh(`click`,function(){Ld(s);let F=cC(1);return kd(F.setValues(r.sample))}),RC(44,` Set Values `),Fu(),rs(45,`button`,23),Wh(`click`,function(){Ld(s);let F=cC(1);return kd(r.output=F.getValues())}),RC(46,` Get Values `),Fu(),rs(47,`button`,23),Wh(`click`,function(){return Ld(s),cC(1).reset(),kd(r.state=null)}),RC(48,` Reset `),Fu(),rs(49,`button`,23),Wh(`click`,function(){return Ld(s),cC(1).clear(),kd(r.state=null)}),RC(50,` Clear `),Fu()(),rs(51,`div`,24)(52,`div`,25),RC(53,`Form Submitted`),Fu(),rs(54,`p`),RC(55,`Every field passed validation.`),Fu()(),Hh(56,`div`,26),$I(57,dn,3,3,`pre`),Fu()}l&2&&(Bh(`suiState`,r.state)(`suiFields`,r.fields),HD(57),GI(r.output?57:-1))},dependencies:[hi$1,fi$1,pi$1,di$1,xe,Ni,wi,Oi,Ri,Ii,Di,Vw],encapsulation:2,changeDetection:1})}}return n})();var $t=(()=>{class n{constructor(){this.submitted=null,this.profile=new he({email:new wt$1(``),age:new wt$1(``)}),this.fields={email:[`empty`,`email`],age:`integer[18..120]`}}static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-validation-reactive-example`]],standalone:!1,decls:13,vars:4,consts:[[`sui-form`,``,`suiFormValidation`,``,`suiInline`,``,3,`suiOnSuccess`,`formGroup`,`suiFields`],[`suiFormField`,``],[`for`,`email`],[`id`,`email`,`formControlName`,`email`,`placeholder`,`joe@schmoe.com`],[`for`,`age`],[`id`,`age`,`formControlName`,`age`,`placeholder`,`18 to 120`],[`sui-message`,``,`suiState`,`warning`],[`sui-button`,``,`suiColour`,`primary`,`type`,`submit`]],template:function(l,r){if(l&1&&(rs(0,`form`,0),Wh(`suiOnSuccess`,function(){return r.submitted=r.profile.value}),rs(1,`div`,1)(2,`label`,2),RC(3,`E-mail`),Fu(),rs(4,`input`,3),NE(),Fu()(),rs(5,`div`,1)(6,`label`,4),RC(7,`Age`),Fu(),rs(8,`input`,5),NE(),Fu()(),$I(9,un,2,1,`div`,6),rs(10,`button`,7),RC(11,` Submit `),Fu(),$I(12,pn,3,3,`pre`),Fu()),l&2){let s;Bh(`formGroup`,r.profile)(`suiFields`,r.fields),HD(4),xE(),HD(4),xE(),HD(),GI((s=r.profile.controls.email.errors?.suiFormValidation)?9:-1,s),HD(3),GI(r.submitted?12:-1)}},dependencies:[hi$1,ct$1,ui$1,di$1,Te,Fn$1,Ni,wi,Ri,li$1,Ii,Vw],encapsulation:2,changeDetection:1})}}return n})();var Ht=(()=>{class n{constructor(){this.state=null,this.fields={empty:{rules:[{type:`empty`,prompt:`Please enter a value`}]},dropdown:{rules:[{type:`empty`,prompt:`Please select a dropdown value`}]},checkbox:{rules:[{type:`checked`,prompt:`Please check the checkbox`}]}}}static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-validation-rule-empty-example`]],standalone:!1,decls:27,vars:2,consts:[[`sui-form`,``,`suiFormValidation`,``,`suiInline`,``,`suiOn`,`blur`,3,`suiOnSuccess`,`suiOnFailure`,`suiState`,`suiFields`],[`suiFormField`,``],[`for`,`empty-empty`],[`id`,`empty-empty`,`name`,`empty`,`type`,`text`,`placeholder`,`Empty`],[`for`,`empty-dropdown`],[`id`,`empty-dropdown`,`name`,`dropdown`],[`value`,``],[`value`,`1`],[`value`,`2`],[1,`ui`,`checkbox`],[`id`,`empty-checkbox`,`name`,`checkbox`,`type`,`checkbox`],[`for`,`empty-checkbox`],[`sui-button`,``,`suiColour`,`primary`,`type`,`submit`],[1,`ui`,`success`,`message`],[1,`header`]],template:function(l,r){l&1&&(rs(0,`form`,0),Wh(`suiOnSuccess`,function(){return r.state=`success`})(`suiOnFailure`,function(){return r.state=`error`}),rs(1,`div`,1)(2,`label`,2),RC(3,`Empty`),Fu(),Hh(4,`input`,3),Fu(),rs(5,`div`,1)(6,`label`,4),RC(7,`Dropdown`),Fu(),rs(8,`select`,5)(9,`option`,6),RC(10,`Select`),Fu(),rs(11,`option`,7),RC(12,`Choice 1`),Fu(),rs(13,`option`,8),RC(14,`Choice 2`),Fu()()(),rs(15,`div`,1)(16,`div`,9),Hh(17,`input`,10),rs(18,`label`,11),RC(19,`Checkbox`),Fu()()(),rs(20,`button`,12),RC(21,` Submit `),Fu(),rs(22,`div`,13)(23,`div`,14),RC(24,`Form Submitted`),Fu(),rs(25,`p`),RC(26,`Every field passed validation.`),Fu()()()),l&2&&Bh(`suiState`,r.state)(`suiFields`,r.fields)},dependencies:[hi$1,fi$1,pi$1,di$1,xe,Ni,wi,Ri,Ii],encapsulation:2,changeDetection:1})}}return n})();var Yt=(()=>{class n{constructor(){this.state=null,this.fields={integer:{rules:[{type:`integer[1..100]`,prompt:`Please enter an integer value`}]},decimal:{rules:[{type:`decimal`,prompt:`Please enter a valid decimal`}]},number:{rules:[{type:`number`,prompt:`Please enter a valid number`}]},email:{rules:[{type:`email`,prompt:`Please enter a valid e-mail`}]},url:{rules:[{type:`url`,prompt:`Please enter a url`}]},regex:{rules:[{type:`regExp[/^[a-z0-9_-]{4,16}$/]`,prompt:`Please enter a 4-16 letter username`}]}}}static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-validation-rule-content-type-example`]],standalone:!1,decls:35,vars:2,consts:[[`sui-form`,``,`suiFormValidation`,``,`suiInline`,``,`suiOn`,`blur`,3,`suiOnSuccess`,`suiOnFailure`,`suiState`,`suiFields`],[`suiFormFields`,``,`suiWidth`,`two`],[`suiFormField`,``],[`for`,`type-integer`],[`id`,`type-integer`,`name`,`integer`,`type`,`text`,`placeholder`,`1 to 100`],[`for`,`type-email`],[`id`,`type-email`,`name`,`email`,`type`,`text`,`placeholder`,`E-mail`],[`for`,`type-decimal`],[`id`,`type-decimal`,`name`,`decimal`,`type`,`text`,`placeholder`,`Decimal`],[`for`,`type-number`],[`id`,`type-number`,`name`,`number`,`type`,`text`,`placeholder`,`Number`],[`for`,`type-url`],[`id`,`type-url`,`name`,`url`,`type`,`text`,`placeholder`,`URL`],[`for`,`type-regex`],[`id`,`type-regex`,`name`,`regex`,`type`,`text`,`placeholder`,`4-16 letter username`],[`sui-button`,``,`suiColour`,`primary`,`type`,`submit`],[1,`ui`,`success`,`message`],[1,`header`]],template:function(l,r){l&1&&(rs(0,`form`,0),Wh(`suiOnSuccess`,function(){return r.state=`success`})(`suiOnFailure`,function(){return r.state=`error`}),rs(1,`div`,1)(2,`div`,2)(3,`label`,3),RC(4,`Integer`),Fu(),Hh(5,`input`,4),Fu(),rs(6,`div`,2)(7,`label`,5),RC(8,`E-mail`),Fu(),Hh(9,`input`,6),Fu()(),rs(10,`div`,1)(11,`div`,2)(12,`label`,7),RC(13,`Decimal`),Fu(),Hh(14,`input`,8),Fu(),rs(15,`div`,2)(16,`label`,9),RC(17,`Number`),Fu(),Hh(18,`input`,10),Fu()(),rs(19,`div`,1)(20,`div`,2)(21,`label`,11),RC(22,`URL`),Fu(),Hh(23,`input`,12),Fu(),rs(24,`div`,2)(25,`label`,13),RC(26,`RegEx`),Fu(),Hh(27,`input`,14),Fu()(),rs(28,`button`,15),RC(29,` Submit `),Fu(),rs(30,`div`,16)(31,`div`,17),RC(32,`Form Submitted`),Fu(),rs(33,`p`),RC(34,`Every field passed validation.`),Fu()()()),l&2&&Bh(`suiState`,r.state)(`suiFields`,r.fields)},dependencies:[hi$1,di$1,xe,Ni,wi,Oi,Ri,Ii],encapsulation:2,changeDetection:1})}}return n})();var Zt=(()=>{class n{constructor(){this.state=null,this.fields={card:{rules:[{type:`creditCard`,prompt:`Please enter a valid credit card`}]},exactCard:{identifier:`exact-card`,rules:[{type:`creditCard[visa,amex]`,prompt:`Please enter a visa or amex card`}]}}}static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-validation-rule-payment-example`]],standalone:!1,decls:17,vars:2,consts:[[`sui-form`,``,`suiFormValidation`,``,`suiInline`,``,`suiOn`,`blur`,3,`suiOnSuccess`,`suiOnFailure`,`suiState`,`suiFields`],[`suiFormFields`,``,`suiWidth`,`two`],[`suiFormField`,``],[`for`,`pay-card`],[`id`,`pay-card`,`name`,`card`,`type`,`text`,`placeholder`,`4565340519181845`],[`for`,`pay-exact-card`],[`id`,`pay-exact-card`,`name`,`exact-card`,`type`,`text`,`placeholder`,`Visa or American Express`],[`sui-button`,``,`suiColour`,`primary`,`type`,`submit`],[1,`ui`,`success`,`message`],[1,`header`]],template:function(l,r){l&1&&(rs(0,`form`,0),Wh(`suiOnSuccess`,function(){return r.state=`success`})(`suiOnFailure`,function(){return r.state=`error`}),rs(1,`div`,1)(2,`div`,2)(3,`label`,3),RC(4,`Credit Card`),Fu(),Hh(5,`input`,4),Fu(),rs(6,`div`,2)(7,`label`,5),RC(8,`Certain Type`),Fu(),Hh(9,`input`,6),Fu()(),rs(10,`button`,7),RC(11,` Submit `),Fu(),rs(12,`div`,8)(13,`div`,9),RC(14,`Form Submitted`),Fu(),rs(15,`p`),RC(16,`Every field passed validation.`),Fu()()()),l&2&&Bh(`suiState`,r.state)(`suiFields`,r.fields)},dependencies:[hi$1,di$1,xe,Ni,wi,Oi,Ri,Ii],encapsulation:2,changeDetection:1})}}return n})();var Kt=(()=>{class n{constructor(){this.state=null,this.fields={match:{identifier:`match2`,rules:[{type:`match[match1]`,prompt:`Please put the same value in both fields`}]},different:{identifier:`different2`,rules:[{type:`different[different1]`,prompt:`Please put different values for each field`}]}}}static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-validation-rule-matching-example`]],standalone:!1,decls:26,vars:2,consts:[[`sui-form`,``,`suiFormValidation`,``,`suiInline`,``,`suiOn`,`blur`,3,`suiOnSuccess`,`suiOnFailure`,`suiState`,`suiFields`],[`suiFormFields`,``,`suiWidth`,`two`],[`suiFormField`,``],[`for`,`m-match1`],[`id`,`m-match1`,`name`,`match1`,`type`,`text`,`placeholder`,`Match 1`],[`for`,`m-match2`],[`id`,`m-match2`,`name`,`match2`,`type`,`text`,`placeholder`,`Match 2`],[`for`,`m-different1`],[`id`,`m-different1`,`name`,`different1`,`type`,`text`,`placeholder`,`Different 1`],[`for`,`m-different2`],[`id`,`m-different2`,`name`,`different2`,`type`,`text`,`placeholder`,`Different 2`],[`sui-button`,``,`suiColour`,`primary`,`type`,`submit`],[1,`ui`,`success`,`message`],[1,`header`]],template:function(l,r){l&1&&(rs(0,`form`,0),Wh(`suiOnSuccess`,function(){return r.state=`success`})(`suiOnFailure`,function(){return r.state=`error`}),rs(1,`div`,1)(2,`div`,2)(3,`label`,3),RC(4,`Match 1`),Fu(),Hh(5,`input`,4),Fu(),rs(6,`div`,2)(7,`label`,5),RC(8,`Match 2`),Fu(),Hh(9,`input`,6),Fu()(),rs(10,`div`,1)(11,`div`,2)(12,`label`,7),RC(13,`Different 1`),Fu(),Hh(14,`input`,8),Fu(),rs(15,`div`,2)(16,`label`,9),RC(17,`Different 2`),Fu(),Hh(18,`input`,10),Fu()(),rs(19,`button`,11),RC(20,` Submit `),Fu(),rs(21,`div`,12)(22,`div`,13),RC(23,`Form Submitted`),Fu(),rs(24,`p`),RC(25,`Every field passed validation.`),Fu()()()),l&2&&Bh(`suiState`,r.state)(`suiFields`,r.fields)},dependencies:[hi$1,di$1,xe,Ni,wi,Oi,Ri,Ii],encapsulation:2,changeDetection:1})}}return n})();var Jt=(()=>{class n{constructor(){this.state=null,this.fields={minLength:{rules:[{type:`minLength[10]`,prompt:`Please enter at least 10 characters`}]},exactLength:{rules:[{type:`exactLength[6]`,prompt:`Please enter exactly 6 characters`}]},maxLength:{rules:[{type:`maxLength[10]`,prompt:`Please enter at most 10 characters`}]}}}static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-validation-rule-length-example`]],standalone:!1,decls:20,vars:2,consts:[[`sui-form`,``,`suiFormValidation`,``,`suiInline`,``,`suiOn`,`blur`,3,`suiOnSuccess`,`suiOnFailure`,`suiState`,`suiFields`],[`suiFormField`,``],[`for`,`len-minLength`],[`id`,`len-minLength`,`name`,`minLength`,`type`,`text`,`placeholder`,`At least 10 characters`],[`for`,`len-exactLength`],[`id`,`len-exactLength`,`name`,`exactLength`,`type`,`text`,`placeholder`,`Exactly 6 characters`],[`for`,`len-maxLength`],[`id`,`len-maxLength`,`name`,`maxLength`,`type`,`text`,`placeholder`,`At most 10 characters`],[`sui-button`,``,`suiColour`,`primary`,`type`,`submit`],[1,`ui`,`success`,`message`],[1,`header`]],template:function(l,r){l&1&&(rs(0,`form`,0),Wh(`suiOnSuccess`,function(){return r.state=`success`})(`suiOnFailure`,function(){return r.state=`error`}),rs(1,`div`,1)(2,`label`,2),RC(3,`minLength`),Fu(),Hh(4,`input`,3),Fu(),rs(5,`div`,1)(6,`label`,4),RC(7,`Exact Length`),Fu(),Hh(8,`input`,5),Fu(),rs(9,`div`,1)(10,`label`,6),RC(11,`maxLength`),Fu(),Hh(12,`input`,7),Fu(),rs(13,`button`,8),RC(14,` Submit `),Fu(),rs(15,`div`,9)(16,`div`,10),RC(17,`Form Submitted`),Fu(),rs(18,`p`),RC(19,`Every field passed validation.`),Fu()()()),l&2&&Bh(`suiState`,r.state)(`suiFields`,r.fields)},dependencies:[hi$1,di$1,xe,Ni,wi,Ri,Ii],encapsulation:2,changeDetection:1})}}return n})();var Xt=(()=>{class n{constructor(){this.state=null,this.fields={is:{rules:[{type:`is[dog]`,prompt:`Please enter exactly "dog"`}]},isExactly:{rules:[{type:`isExactly[dog]`,prompt:`Please enter exactly "dog"`}]},not:{rules:[{type:`not[dog]`,prompt:`Please enter a value, but not "dog"`}]},notExactly:{rules:[{type:`notExactly[dog]`,prompt:`Please enter a value, but not exactly "dog"`}]},contains:{rules:[{type:`contains[dog]`,prompt:`Please enter a value containing "dog"`}]},containsExactly:{rules:[{type:`containsExactly[dog]`,prompt:`Please enter a value containing exactly "dog"`}]},doesntContain:{rules:[{type:`doesntContain[dog]`,prompt:`Please enter a value not containing "dog"`}]},doesntContainExactly:{rules:[{type:`doesntContainExactly[dog]`,prompt:`Please enter a value not containing exactly "dog"`}]}}}static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-validation-rule-specified-content-example`]],standalone:!1,decls:44,vars:2,consts:[[`sui-form`,``,`suiFormValidation`,``,`suiInline`,``,`suiOn`,`blur`,3,`suiOnSuccess`,`suiOnFailure`,`suiState`,`suiFields`],[`suiFormFields`,``,`suiWidth`,`two`],[`suiFormField`,``],[`for`,`content-is`],[`id`,`content-is`,`name`,`is`,`type`,`text`,`placeholder`,`is`],[`for`,`content-isExactly`],[`id`,`content-isExactly`,`name`,`isExactly`,`type`,`text`,`placeholder`,`isExactly`],[`for`,`content-not`],[`id`,`content-not`,`name`,`not`,`type`,`text`,`placeholder`,`not`],[`for`,`content-notExactly`],[`id`,`content-notExactly`,`name`,`notExactly`,`type`,`text`,`placeholder`,`notExactly`],[`for`,`content-contains`],[`id`,`content-contains`,`name`,`contains`,`type`,`text`,`placeholder`,`contains`],[`for`,`content-containsExactly`],[`id`,`content-containsExactly`,`name`,`containsExactly`,`type`,`text`,`placeholder`,`containsExactly`],[`for`,`content-doesntContain`],[`id`,`content-doesntContain`,`name`,`doesntContain`,`type`,`text`,`placeholder`,`doesntContain`],[`for`,`content-doesntContainExactly`],[`id`,`content-doesntContainExactly`,`name`,`doesntContainExactly`,`type`,`text`,`placeholder`,`doesntContainExactly`],[`sui-button`,``,`suiColour`,`primary`,`type`,`submit`],[1,`ui`,`success`,`message`],[1,`header`]],template:function(l,r){l&1&&(rs(0,`form`,0),Wh(`suiOnSuccess`,function(){return r.state=`success`})(`suiOnFailure`,function(){return r.state=`error`}),rs(1,`div`,1)(2,`div`,2)(3,`label`,3),RC(4,`is`),Fu(),Hh(5,`input`,4),Fu(),rs(6,`div`,2)(7,`label`,5),RC(8,`isExactly`),Fu(),Hh(9,`input`,6),Fu()(),rs(10,`div`,1)(11,`div`,2)(12,`label`,7),RC(13,`not`),Fu(),Hh(14,`input`,8),Fu(),rs(15,`div`,2)(16,`label`,9),RC(17,`notExactly`),Fu(),Hh(18,`input`,10),Fu()(),rs(19,`div`,1)(20,`div`,2)(21,`label`,11),RC(22,`contains`),Fu(),Hh(23,`input`,12),Fu(),rs(24,`div`,2)(25,`label`,13),RC(26,`containsExactly`),Fu(),Hh(27,`input`,14),Fu()(),rs(28,`div`,1)(29,`div`,2)(30,`label`,15),RC(31,`doesntContain`),Fu(),Hh(32,`input`,16),Fu(),rs(33,`div`,2)(34,`label`,17),RC(35,`doesntContainExactly`),Fu(),Hh(36,`input`,18),Fu()(),rs(37,`button`,19),RC(38,` Submit `),Fu(),rs(39,`div`,20)(40,`div`,21),RC(41,`Form Submitted`),Fu(),rs(42,`p`),RC(43,`Every field passed validation.`),Fu()()()),l&2&&Bh(`suiState`,r.state)(`suiFields`,r.fields)},dependencies:[hi$1,di$1,xe,Ni,wi,Oi,Ri,Ii],encapsulation:2,changeDetection:1})}}return n})();var Qt=(()=>{class n{constructor(){this.state=null,this.fields={minCount:{rules:[{type:`minCount[2]`,prompt:`Please select at least 2 values`}]},maxCount:{rules:[{type:`maxCount[2]`,prompt:`Please select a max of 2 values`}]},exactCount:{rules:[{type:`exactCount[2]`,prompt:`Please select 2 values`}]}}}static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-validation-rule-selection-count-example`]],standalone:!1,decls:50,vars:2,consts:[[`sui-form`,``,`suiFormValidation`,``,`suiInline`,``,`suiOn`,`change`,3,`suiOnSuccess`,`suiOnFailure`,`suiState`,`suiFields`],[`suiFormField`,``],[`for`,`count-exactCount`],[`id`,`count-exactCount`,`name`,`exactCount`,`multiple`,``],[`value`,`1`],[`value`,`2`],[`value`,`3`],[`value`,`4`],[`value`,`5`],[`for`,`count-minCount`],[`id`,`count-minCount`,`name`,`minCount`,`multiple`,``],[`for`,`count-maxCount`],[`id`,`count-maxCount`,`name`,`maxCount`,`multiple`,``],[`sui-button`,``,`suiColour`,`primary`,`type`,`submit`],[1,`ui`,`success`,`message`],[1,`header`]],template:function(l,r){l&1&&(rs(0,`form`,0),Wh(`suiOnSuccess`,function(){return r.state=`success`})(`suiOnFailure`,function(){return r.state=`error`}),rs(1,`div`,1)(2,`label`,2),RC(3,`Exact Count`),Fu(),rs(4,`select`,3)(5,`option`,4),RC(6,`1`),Fu(),rs(7,`option`,5),RC(8,`2`),Fu(),rs(9,`option`,6),RC(10,`3`),Fu(),rs(11,`option`,7),RC(12,`4`),Fu(),rs(13,`option`,8),RC(14,`5`),Fu()()(),rs(15,`div`,1)(16,`label`,9),RC(17,`Minimum Count`),Fu(),rs(18,`select`,10)(19,`option`,4),RC(20,`1`),Fu(),rs(21,`option`,5),RC(22,`2`),Fu(),rs(23,`option`,6),RC(24,`3`),Fu(),rs(25,`option`,7),RC(26,`4`),Fu(),rs(27,`option`,8),RC(28,`5`),Fu()()(),rs(29,`div`,1)(30,`label`,11),RC(31,`Maximum Count`),Fu(),rs(32,`select`,12)(33,`option`,4),RC(34,`1`),Fu(),rs(35,`option`,5),RC(36,`2`),Fu(),rs(37,`option`,6),RC(38,`3`),Fu(),rs(39,`option`,7),RC(40,`4`),Fu(),rs(41,`option`,8),RC(42,`5`),Fu()()(),rs(43,`button`,13),RC(44,` Submit `),Fu(),rs(45,`div`,14)(46,`div`,15),RC(47,`Form Submitted`),Fu(),rs(48,`p`),RC(49,`Every field passed validation.`),Fu()()()),l&2&&Bh(`suiState`,r.state)(`suiFields`,r.fields)},dependencies:[hi$1,fi$1,pi$1,di$1,xe,Ni,wi,Ri,Ii],encapsulation:2,changeDetection:1})}}return n})();function gn(n,u){n&1&&Hh(0,`doc-form-validation-specifying-rules-example`)}function En(n,u){n&1&&Hh(0,`doc-form-validation-longhand-example`)}function bn(n,u){n&1&&Hh(0,`doc-form-validation-parameters-example`)}function Fn(n,u){n&1&&Hh(0,`doc-form-validation-prompts-example`)}function Cn(n,u){n&1&&Hh(0,`doc-form-validation-matching-fields-example`)}function _n(n,u){n&1&&Hh(0,`doc-form-validation-inline-example`)}function wn(n,u){n&1&&Hh(0,`doc-form-validation-dependent-example`)}function On(n,u){n&1&&Hh(0,`doc-form-validation-optional-example`)}function Vn(n,u){n&1&&Hh(0,`doc-form-validation-programmatic-example`)}function Tn(n,u){n&1&&Hh(0,`doc-form-validation-reactive-example`)}function Pn(n,u){n&1&&Hh(0,`doc-form-validation-rule-empty-example`)}function Dn(n,u){n&1&&Hh(0,`doc-form-validation-rule-content-type-example`)}function Rn(n,u){n&1&&Hh(0,`doc-form-validation-rule-payment-example`)}function kn(n,u){n&1&&Hh(0,`doc-form-validation-rule-matching-example`)}function In(n,u){n&1&&Hh(0,`doc-form-validation-rule-length-example`)}function Mn(n,u){n&1&&Hh(0,`doc-form-validation-rule-specified-content-example`)}function Nn(n,u){n&1&&Hh(0,`doc-form-validation-rule-selection-count-example`)}function Ln(n,u){if(n&1&&(rs(0,`div`)(1,`h2`,2),RC(2,`Usage`),Fu(),rs(3,`doc-code-sample`,3)(4,`h3`,4),RC(5,`Specifying Validation Rules`),Fu(),rs(6,`p`),RC(7,`Pass validation rules for each field to `),rs(8,`code`),RC(9,`suiFields`),Fu(),RC(10,`. Fields are matched by their `),rs(11,`code`),RC(12,`id`),Fu(),RC(13,`, `),rs(14,`code`),RC(15,`name`),Fu(),RC(16,` or `),rs(17,`code`),RC(18,`data-validate`),Fu(),RC(19,` attribute, in that order`),Fu(),rs(20,`div`,5),RC(21,` Rules can be written in shorthand, as a rule name or a list of rule names. `),Fu(),Lh(22,gn,1,0,`ng-template`,6),Fu(),rs(23,`doc-code-sample`,3)(24,`h3`,4),RC(25,`Longhand Rules`),Fu(),rs(26,`p`),RC(27,`Rules can also be written in longhand, which lets you set the identifier and a custom prompt for each rule`),Fu(),Lh(28,En,1,0,`ng-template`,6),Fu(),rs(29,`doc-code-sample`,3)(30,`h3`,4),RC(31,`Passing Parameters to Rules`),Fu(),rs(32,`p`),RC(33,`Rules usually take a parameter in brackets, like `),rs(34,`code`),RC(35,`minLength[2]`),Fu(),RC(36,`. If brackets are awkward, pass the parameter as `),rs(37,`code`),RC(38,`value`),Fu(),RC(39,` instead`),Fu(),Lh(40,bn,1,0,`ng-template`,6),Fu(),rs(41,`doc-code-sample`,3)(42,`h3`,4),RC(43,`Customizing Prompts`),Fu(),rs(44,`p`),RC(45,`Set `),rs(46,`code`),RC(47,`prompt`),Fu(),RC(48,` on a rule to replace the default message. Prompts can use the templates `),rs(49,`code`),RC(50,`{name}`),Fu(),RC(51,`, `),rs(52,`code`),RC(53,`{identifier}`),Fu(),RC(54,`, `),rs(55,`code`),RC(56,`{value}`),Fu(),RC(57,` and `),rs(58,`code`),RC(59,`{ruleValue}`),Fu(),RC(60,`, or be a function of the field value`),Fu(),Lh(61,Fn,1,0,`ng-template`,6),Fu(),rs(62,`doc-code-sample`,3)(63,`h3`,4),RC(64,`Matching Fields`),Fu(),rs(65,`p`),RC(66,`Use `),rs(67,`code`),RC(68,`identifier`),Fu(),RC(69,` when a field's key should not be used to find it, or match fields with a `),rs(70,`code`),RC(71,`data-validate`),Fu(),RC(72,` attribute when the server needs a specific `),rs(73,`code`),RC(74,`name`),Fu()(),Lh(75,Cn,1,0,`ng-template`,6),Fu(),rs(76,`doc-code-sample`,3)(77,`h3`,4),RC(78,`Validating on Blur and Other Events`),Fu(),rs(79,`p`),RC(80,`Set `),rs(81,`code`),RC(82,`suiInline`),Fu(),RC(83,` to show errors in a label next to each field, and `),rs(84,`code`),RC(85,`suiOn`),Fu(),RC(86,` to validate on `),rs(87,`code`),RC(88,`blur`),Fu(),RC(89,` or `),rs(90,`code`),RC(91,`change`),Fu(),RC(92,` instead of submit`),Fu(),Lh(93,_n,1,0,`ng-template`,6),Fu(),rs(94,`doc-code-sample`,3)(95,`h3`,4),RC(96,`Dependent Fields`),Fu(),rs(97,`p`),RC(98,`Add `),rs(99,`code`),RC(100,`depends`),Fu(),RC(101,` with the identifier of another field to only validate a field when that other field has a value`),Fu(),Lh(102,wn,1,0,`ng-template`,6),Fu(),rs(103,`doc-code-sample`,3)(104,`h3`,4),RC(105,`Optional Fields`),Fu(),rs(106,`p`),RC(107,`Add `),rs(108,`code`),RC(109,`optional: true`),Fu(),RC(110,` to only validate a field when it is not empty`),Fu(),Lh(111,On,1,0,`ng-template`,6),Fu(),rs(112,`doc-code-sample`,3)(113,`h3`,4),RC(114,`Validating Programmatically`),Fu(),rs(115,`p`),RC(116,`Export the directive with `),rs(117,`code`),RC(118,`#ref="suiFormValidation"`),Fu(),RC(119,` to validate, read and write values, reset or clear the form`),Fu(),rs(120,`div`,5)(121,`code`),RC(122,`reset()`),Fu(),RC(123,` restores the values the fields had when the form was first validated. `),Fu(),Lh(124,Vn,1,0,`ng-template`,6),Fu(),rs(125,`doc-code-sample`,3)(126,`h3`,4),RC(127,`Reactive Forms`),Fu(),rs(128,`p`)(129,`code`),RC(130,`suiFormValidation`),Fu(),RC(131,` works with `),rs(132,`code`),RC(133,`[formGroup]`),Fu(),RC(134,` and `),rs(135,`code`),RC(136,`ngModel`),Fu(),RC(137,`. Rule failures are added to the matching control's errors under the `),rs(138,`code`),RC(139,`suiFormValidation`),Fu(),RC(140,` key, next to any Angular validator errors`),Fu(),rs(141,`div`,5),RC(142,` With reactive forms, the input's `),rs(143,`code`),RC(144,`id`),Fu(),RC(145,` or `),rs(146,`code`),RC(147,`name`),Fu(),RC(148,` must match the field identifier so errors can be shown next to it. `),Fu(),Lh(149,Tn,1,0,`ng-template`,6),Fu(),Hh(150,`br`),rs(151,`h2`,2),RC(152,`Rules`),Fu(),rs(153,`doc-code-sample`,3)(154,`h3`,4),RC(155,`Empty`),Fu(),rs(156,`p`),RC(157,`Check that a field has a value, or that a checkbox is checked`),Fu(),Lh(158,Pn,1,0,`ng-template`,6),Fu(),rs(159,`doc-code-sample`,3)(160,`h3`,4),RC(161,`Content Type`),Fu(),rs(162,`p`),RC(163,`Inputs can match common content types, or your own regular expression`),Fu(),Lh(164,Dn,1,0,`ng-template`,6),Fu(),rs(165,`doc-code-sample`,3)(166,`h3`,4),RC(167,`Payment`),Fu(),rs(168,`p`),RC(169,`Inputs can validate credit card numbers, optionally limited to some card types`),Fu(),rs(170,`div`,5),RC(171,` Supported types are `),rs(172,`code`),RC(173,`visa`),Fu(),RC(174,`, `),rs(175,`code`),RC(176,`amex`),Fu(),RC(177,`, `),rs(178,`code`),RC(179,`mastercard`),Fu(),RC(180,`, `),rs(181,`code`),RC(182,`discover`),Fu(),RC(183,`, `),rs(184,`code`),RC(185,`unionpay`),Fu(),RC(186,`, `),rs(187,`code`),RC(188,`jcb`),Fu(),RC(189,`, `),rs(190,`code`),RC(191,`dinersClub`),Fu(),RC(192,`, `),rs(193,`code`),RC(194,`maestro`),Fu(),RC(195,`, `),rs(196,`code`),RC(197,`laser`),Fu(),RC(198,` and `),rs(199,`code`),RC(200,`visaElectron`),Fu(),RC(201,`. `),Fu(),Lh(202,Rn,1,0,`ng-template`,6),Fu(),rs(203,`doc-code-sample`,3)(204,`h3`,4),RC(205,`Matching Fields`),Fu(),rs(206,`p`),RC(207,`Fields can be required to match, or differ from, other fields`),Fu(),Lh(208,kn,1,0,`ng-template`,6),Fu(),rs(209,`doc-code-sample`,3)(210,`h3`,4),RC(211,`Length`),Fu(),rs(212,`p`),RC(213,`Inputs can match against the length of their content`),Fu(),Lh(214,In,1,0,`ng-template`,6),Fu(),rs(215,`doc-code-sample`,3)(216,`h3`,4),RC(217,`Specified Content`),Fu(),rs(218,`p`),RC(219,`Rules can specify content that should or should not appear in an input`),Fu(),Lh(220,Mn,1,0,`ng-template`,6),Fu(),rs(221,`doc-code-sample`,3)(222,`h3`,4),RC(223,`Selection Count`),Fu(),rs(224,`p`),RC(225,`Multiple selects can specify how many options should be chosen`),Fu(),Lh(226,Nn,1,0,`ng-template`,6),Fu()()),n&2){let a=tC();HD(3),Bh(`templateCode`,a.snippetSpecifyingRules)(`componentCode`,a.snippetSpecifyingRulesTs),HD(20),Bh(`templateCode`,a.snippetLonghand)(`componentCode`,a.snippetLonghandTs),HD(6),Bh(`templateCode`,a.snippetParameters)(`componentCode`,a.snippetParametersTs),HD(12),Bh(`templateCode`,a.snippetPrompts)(`componentCode`,a.snippetPromptsTs),HD(21),Bh(`templateCode`,a.snippetMatchingFields)(`componentCode`,a.snippetMatchingFieldsTs),HD(14),Bh(`templateCode`,a.snippetInline)(`componentCode`,a.snippetInlineTs),HD(18),Bh(`templateCode`,a.snippetDependent)(`componentCode`,a.snippetDependentTs),HD(9),Bh(`templateCode`,a.snippetOptional)(`componentCode`,a.snippetOptionalTs),HD(9),Bh(`templateCode`,a.snippetProgrammatic)(`componentCode`,a.snippetProgrammaticTs),HD(13),Bh(`templateCode`,a.snippetReactive)(`componentCode`,a.snippetReactiveTs),HD(28),Bh(`templateCode`,a.snippetRuleEmpty)(`componentCode`,a.snippetRuleEmptyTs),HD(6),Bh(`templateCode`,a.snippetRuleContentType)(`componentCode`,a.snippetRuleContentTypeTs),HD(6),Bh(`templateCode`,a.snippetRulePayment)(`componentCode`,a.snippetRulePaymentTs),HD(38),Bh(`templateCode`,a.snippetRuleMatching)(`componentCode`,a.snippetRuleMatchingTs),HD(6),Bh(`templateCode`,a.snippetRuleLength)(`componentCode`,a.snippetRuleLengthTs),HD(6),Bh(`templateCode`,a.snippetRuleSpecifiedContent)(`componentCode`,a.snippetRuleSpecifiedContentTs),HD(6),Bh(`templateCode`,a.snippetRuleSelectionCount)(`componentCode`,a.snippetRuleSelectionCountTs)}}function Bn(n,u){n&1&&(rs(0,`div`)(1,`div`,5)(2,`code`),RC(3,`suiFormValidation`),Fu(),RC(4,` is part of `),rs(5,`code`),RC(6,`SuiFormModule`),Fu(),RC(7,` from `),rs(8,`code`),RC(9,`ngx-semantic/collections/form`),Fu(),RC(10,`. Use it on a `),rs(11,`code`),RC(12,`<form>`),Fu(),RC(13,` together with `),rs(14,`code`),RC(15,`sui-form`),Fu(),RC(16,`. `),Fu(),rs(17,`h2`,2),RC(18,`suiFormValidation`),Fu(),rs(19,`h4`,4),RC(20,`Properties`),Fu(),rs(21,`table`,7)(22,`thead`)(23,`tr`)(24,`th`),RC(25,`Property`),Fu(),rs(26,`th`),RC(27,`Description`),Fu(),rs(28,`th`),RC(29,`Type`),Fu(),rs(30,`th`),RC(31,`Default`),Fu()()(),rs(32,`tbody`)(33,`tr`)(34,`td`),RC(35,` suiFields `),Fu(),rs(36,`td`),RC(37,` Validation rules keyed by field. Each value is a rule, a list of rules, or a longhand field definition `),Fu(),rs(38,`td`)(39,`div`,8),RC(40,` SuiFormValidationFieldsInput `),Fu()(),rs(41,`td`)(42,`div`,9),RC(43,` null `),Fu()()(),rs(44,`tr`)(45,`td`),RC(46,` suiOn `),Fu(),rs(47,`td`),RC(48,` When fields are validated `),Fu(),rs(49,`td`)(50,`div`,8),RC(51,` 'submit' | 'blur' | 'change' `),Fu()(),rs(52,`td`)(53,`div`,9),RC(54,` 'submit' `),Fu()()(),rs(55,`tr`)(56,`td`),RC(57,` suiInline `),Fu(),rs(58,`td`),RC(59,` Show each error in a label next to its field `),Fu(),rs(60,`td`)(61,`div`,8),RC(62,` boolean `),Fu()(),rs(63,`td`)(64,`div`,9),RC(65,` false `),Fu()()(),rs(66,`tr`)(67,`td`),RC(68,` suiRevalidate `),Fu(),rs(69,`td`),RC(70,` Revalidate fields with errors as their value changes `),Fu(),rs(71,`td`)(72,`div`,8),RC(73,` boolean `),Fu()(),rs(74,`td`)(75,`div`,9),RC(76,` true `),Fu()()(),rs(77,`tr`)(78,`td`),RC(79,` suiDelay `),Fu(),rs(80,`td`),RC(81,` Milliseconds to wait after typing before validating with `),rs(82,`code`),RC(83,`change`),Fu(),RC(84,` or revalidation. `),rs(85,`code`),RC(86,`true`),Fu(),RC(87,` uses 300ms `),Fu(),rs(88,`td`)(89,`div`,8),RC(90,` number | boolean `),Fu()(),rs(91,`td`)(92,`div`,9),RC(93,` true `),Fu()()(),rs(94,`tr`)(95,`td`),RC(96,` suiKeyboardShortcuts `),Fu(),rs(97,`td`),RC(98,` Blur the focused field when `),rs(99,`code`),RC(100,`Escape`),Fu(),RC(101,` is pressed `),Fu(),rs(102,`td`)(103,`div`,8),RC(104,` boolean `),Fu()(),rs(105,`td`)(106,`div`,9),RC(107,` true `),Fu()()(),rs(108,`tr`)(109,`td`),RC(110,` suiMarkControlsTouchedOnInvalid `),Fu(),rs(111,`td`),RC(112,` With `),rs(113,`code`),RC(114,`NgForm`),Fu(),RC(115,` or `),rs(116,`code`),RC(117,`[formGroup]`),Fu(),RC(118,`, mark every control as touched after a failed submit `),Fu(),rs(119,`td`)(120,`div`,8),RC(121,` boolean `),Fu()(),rs(122,`td`)(123,`div`,9),RC(124,` true `),Fu()()()()(),rs(125,`h4`,4),RC(126,`Events`),Fu(),rs(127,`table`,7)(128,`thead`)(129,`tr`)(130,`th`),RC(131,`Event`),Fu(),rs(132,`th`),RC(133,`Description`),Fu(),rs(134,`th`),RC(135,`Type`),Fu()()(),rs(136,`tbody`)(137,`tr`)(138,`td`),RC(139,` suiOnSuccess `),Fu(),rs(140,`td`),RC(141,` Emitted when the form is submitted or validated and every field is valid `),Fu(),rs(142,`td`)(143,`div`,8),RC(144,` EventEmitter&lt;Event&gt; `),Fu()()(),rs(145,`tr`)(146,`td`),RC(147,` suiOnFailure `),Fu(),rs(148,`td`),RC(149,` Emitted when validation fails, with the error messages and the identifiers of the invalid fields `),Fu(),rs(150,`td`)(151,`div`,8),RC(152,` EventEmitter&lt;{errors: string[]; fields: string[]}&gt; `),Fu()()()()(),rs(153,`h4`,4),RC(154,`Methods`),Fu(),rs(155,`table`,7)(156,`thead`)(157,`tr`)(158,`th`),RC(159,`Method`),Fu(),rs(160,`th`),RC(161,`Description`),Fu()()(),rs(162,`tbody`)(163,`tr`)(164,`td`),RC(165,` validateForm() `),Fu(),rs(166,`td`),RC(167,` Validates the whole form, shows errors and emits `),rs(168,`code`),RC(169,`suiOnSuccess`),Fu(),RC(170,` or `),rs(171,`code`),RC(172,`suiOnFailure`),Fu(),RC(173,`. Returns whether the form is valid `),Fu()(),rs(174,`tr`)(175,`td`),RC(176,` validateField(identifier) `),Fu(),rs(177,`td`),RC(178,` Validates one field and shows its error. Returns whether it is valid `),Fu()(),rs(179,`tr`)(180,`td`),RC(181,` isValid(identifier?) `),Fu(),rs(182,`td`),RC(183,` Returns whether the form, or one field, passes its rules without updating the UI `),Fu()(),rs(184,`tr`)(185,`td`),RC(186,` getFieldElement(identifier) `),Fu(),rs(187,`td`),RC(188,` Returns the element matching an id, name or `),rs(189,`code`),RC(190,`data-validate`),Fu(),RC(191,` value `),Fu()(),rs(192,`tr`)(193,`td`),RC(194,` getValue(identifier) `),Fu(),rs(195,`td`),RC(196,` Returns the value of a field `),Fu()(),rs(197,`tr`)(198,`td`),RC(199,` getValues(identifiers?) `),Fu(),rs(200,`td`),RC(201,` Returns the values of the given fields, or of every validated field `),Fu()(),rs(202,`tr`)(203,`td`),RC(204,` setValue(identifier, value) `),Fu(),rs(205,`td`),RC(206,` Sets the value of a field `),Fu()(),rs(207,`tr`)(208,`td`),RC(209,` setValues(values) `),Fu(),rs(210,`td`),RC(211,` Sets several field values from an object `),Fu()(),rs(212,`tr`)(213,`td`),RC(214,` reset() `),Fu(),rs(215,`td`),RC(216,` Restores every field to the value it had when the form was first validated `),Fu()(),rs(217,`tr`)(218,`td`),RC(219,` clear() `),Fu(),rs(220,`td`),RC(221,` Clears every field in the form `),Fu()(),rs(222,`tr`)(223,`td`),RC(224,` getAngularForm() `),Fu(),rs(225,`td`),RC(226,` Returns the `),rs(227,`code`),RC(228,`FormGroup`),Fu(),RC(229,` of a `),rs(230,`code`),RC(231,`[formGroup]`),Fu(),RC(232,` or `),rs(233,`code`),RC(234,`NgForm`),Fu(),RC(235,` on the form, if there is one `),Fu()()()(),rs(236,`h4`,4),RC(237,`Field Definition`),Fu(),rs(238,`table`,7)(239,`thead`)(240,`tr`)(241,`th`),RC(242,`Property`),Fu(),rs(243,`th`),RC(244,`Description`),Fu(),rs(245,`th`),RC(246,`Type`),Fu()()(),rs(247,`tbody`)(248,`tr`)(249,`td`),RC(250,` identifier `),Fu(),rs(251,`td`),RC(252,` The id, name or `),rs(253,`code`),RC(254,`data-validate`),Fu(),RC(255,` value of the field. Defaults to the key in `),rs(256,`code`),RC(257,`suiFields`),Fu()(),rs(258,`td`)(259,`div`,8),RC(260,` string `),Fu()()(),rs(261,`tr`)(262,`td`),RC(263,` rules `),Fu(),rs(264,`td`),RC(265,` The rules to check, as rule names or `),rs(266,`code`),RC(267,`{ type, prompt, value }`),Fu(),RC(268,` objects `),Fu(),rs(269,`td`)(270,`div`,8),RC(271,` SuiFormValidationRuleSpec[] | string | string[] `),Fu()()(),rs(272,`tr`)(273,`td`),RC(274,` optional `),Fu(),rs(275,`td`),RC(276,` Only validate the field when it is not empty `),Fu(),rs(277,`td`)(278,`div`,8),RC(279,` boolean `),Fu()()(),rs(280,`tr`)(281,`td`),RC(282,` depends `),Fu(),rs(283,`td`),RC(284,` Only validate the field when this other field has a value `),Fu(),rs(285,`td`)(286,`div`,8),RC(287,` string `),Fu()()()()(),rs(288,`h4`,4),RC(289,`Rules`),Fu(),rs(290,`table`,7)(291,`thead`)(292,`tr`)(293,`th`),RC(294,`Rule`),Fu(),rs(295,`th`),RC(296,`Description`),Fu()()(),rs(297,`tbody`)(298,`tr`)(299,`td`),RC(300,` empty `),Fu(),rs(301,`td`),RC(302,` A field is not empty `),Fu()(),rs(303,`tr`)(304,`td`),RC(305,` checked `),Fu(),rs(306,`td`),RC(307,` A checkbox field is checked `),Fu()(),rs(308,`tr`)(309,`td`),RC(310,` email `),Fu(),rs(311,`td`),RC(312,` A field is a valid e-mail address `),Fu()(),rs(313,`tr`)(314,`td`),RC(315,` url `),Fu(),rs(316,`td`),RC(317,` A field is a url `),Fu()(),rs(318,`tr`)(319,`td`),RC(320,` integer `),Fu(),rs(321,`td`),RC(322,` A field is an integer, or in a range: `),rs(323,`code`),RC(324,`integer[1..10]`),Fu()()(),rs(325,`tr`)(326,`td`),RC(327,` decimal `),Fu(),rs(328,`td`),RC(329,` A field is a decimal number `),Fu()(),rs(330,`tr`)(331,`td`),RC(332,` number `),Fu(),rs(333,`td`),RC(334,` A field is any number, decimal or not `),Fu()(),rs(335,`tr`)(336,`td`),RC(337,` regExp[expression] `),Fu(),rs(338,`td`),RC(339,` A field matches a regular expression: `),rs(340,`code`),RC(341,`regExp[/^[a-z0-9_-]{3,16}$/]`),Fu()()(),rs(342,`tr`)(343,`td`),RC(344,` creditCard `),Fu(),rs(345,`td`),RC(346,` A field is a valid credit card, optionally of some types: `),rs(347,`code`),RC(348,`creditCard[visa,mastercard]`),Fu()()(),rs(349,`tr`)(350,`td`),RC(351,` contains / containsExactly `),Fu(),rs(352,`td`),RC(353,` A field contains text, case insensitive or sensitive: `),rs(354,`code`),RC(355,`contains[foo]`),Fu()()(),rs(356,`tr`)(357,`td`),RC(358,` doesntContain / doesntContainExactly `),Fu(),rs(359,`td`),RC(360,` A field does not contain text: `),rs(361,`code`),RC(362,`doesntContain[foo]`),Fu()()(),rs(363,`tr`)(364,`td`),RC(365,` is / isExactly `),Fu(),rs(366,`td`),RC(367,` A field is a value: `),rs(368,`code`),RC(369,`is[foo]`),Fu()()(),rs(370,`tr`)(371,`td`),RC(372,` not / notExactly `),Fu(),rs(373,`td`),RC(374,` A field is not a value: `),rs(375,`code`),RC(376,`not[foo]`),Fu()()(),rs(377,`tr`)(378,`td`),RC(379,` minLength / exactLength / maxLength `),Fu(),rs(380,`td`),RC(381,` A field's length: `),rs(382,`code`),RC(383,`minLength[5]`),Fu()()(),rs(384,`tr`)(385,`td`),RC(386,` match / different `),Fu(),rs(387,`td`),RC(388,` A field matches, or differs from, another field: `),rs(389,`code`),RC(390,`match[password]`),Fu()()(),rs(391,`tr`)(392,`td`),RC(393,` minCount / exactCount / maxCount `),Fu(),rs(394,`td`),RC(395,` A multiple select has a number of selections: `),rs(396,`code`),RC(397,`minCount[2]`),Fu()()()()()())}var ti=(()=>{class n{constructor(a){this.snippetSpecifyingRules=nt,this.snippetSpecifyingRulesTs=at,this.snippetLonghand=lt,this.snippetLonghandTs=rt,this.snippetParameters=ot,this.snippetParametersTs=st,this.snippetPrompts=mt,this.snippetPromptsTs=dt,this.snippetMatchingFields=ut,this.snippetMatchingFieldsTs=pt,this.snippetInline=ct,this.snippetInlineTs=ft,this.snippetDependent=ht,this.snippetDependentTs=vt,this.snippetOptional=xt,this.snippetOptionalTs=St,this.snippetProgrammatic=yt,this.snippetProgrammaticTs=gt,this.snippetReactive=Et,this.snippetReactiveTs=bt,this.snippetRuleEmpty=Ft,this.snippetRuleEmptyTs=Ct,this.snippetRuleContentType=_t,this.snippetRuleContentTypeTs=wt,this.snippetRulePayment=Ot,this.snippetRulePaymentTs=Vt,this.snippetRuleMatching=Tt,this.snippetRuleMatchingTs=Pt,this.snippetRuleLength=Dt,this.snippetRuleLengthTs=Rt,this.snippetRuleSpecifiedContent=kt,this.snippetRuleSpecifiedContentTs=It,this.snippetRuleSelectionCount=Mt,this.snippetRuleSelectionCountTs=Nt,a.setTitle(`Form Validation | Ngx Semantic`)}static{this.ɵfac=function(l){return new(l||n)(Ce(tV))}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-form-validation`]],standalone:!1,decls:3,vars:2,consts:[[`header`,`Form Validation`,`subHeader`,`A form validation behavior checks data against a set of criteria before passing it along to the server`,`semanticUrl`,`https://semantic-ui.com/behaviors/form.html`],[4,`docPageContent`],[`sui-header`,``,`suiDividing`,``],[3,`templateCode`,`componentCode`],[`sui-header`,``],[`sui-message`,``,`suiState`,`info`],[`docDemo`,``],[`sui-table`,``,`suiCelled`,``,`suiDefinition`,``],[`sui-label`,``,`suiColour`,`teal`],[`sui-label`,``,`suiColour`,`grey`]],template:function(l,r){l&1&&(rs(0,`doc-page`,0),Lh(1,Ln,227,34,`div`,1)(2,Bn,398,0,`div`,1),Fu()),l&2&&(HD(),Bh(`docPageContent`,`definition`),HD(),Bh(`docPageContent`,`api`))},dependencies:[wr,vr,Ri$1,Oi$1,li$1,U$1,Ys,fi$2,Lt,Bt,Gt,At,Ut,Wt,jt,zt,qt,$t,Ht,Yt,Zt,Kt,Jt,Xt,Qt],encapsulation:2,changeDetection:1})}}return n})();var ii=`<div sui-grid>
  <div suiGridColumn
       suiWidth="ten">
    <div class="visibility-scroller"
         #scroller>
      <doc-wireframe type="short-paragraph"></doc-wireframe>
      <doc-wireframe type="paragraph"></doc-wireframe>
      <div sui-segment
           suiVisibility
           [suiContext]="scroller"
           [suiOnce]="false"
           (suiOnUpdate)="calculations = $event">
        <doc-wireframe type="paragraph"></doc-wireframe>
        <doc-wireframe type="short-paragraph"></doc-wireframe>
        <doc-wireframe type="paragraph"></doc-wireframe>
        <doc-wireframe type="paragraph"></doc-wireframe>
        <doc-wireframe type="short-paragraph"></doc-wireframe>
        <doc-wireframe type="paragraph"></doc-wireframe>
      </div>
      <doc-wireframe type="paragraph"></doc-wireframe>
      <doc-wireframe type="short-paragraph"></doc-wireframe>
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
  </div>
  <div suiGridColumn
       suiWidth="six">
    <table sui-table
           suiCelled
           suiCompact="very compact">
      <thead>
      <tr>
        <th>Calculation</th>
        <th>Value</th>
      </tr>
      </thead>
      <tbody>
        @for (key of keys; track key) {
          <tr>
            <td>{{ key }}</td>
            <td>{{ calculations?.[key] }}</td>
          </tr>
        }
      </tbody>
    </table>
  </div>
</div>
`;var ni=`import { SuiVisibilityCalculations } from 'ngx-semantic/modules/visibility';

calculations: SuiVisibilityCalculations | null = null;
keys: (keyof SuiVisibilityCalculations)[] = [
  'pixelsPassed', 'percentagePassed', 'fits', 'width', 'height', 'direction',
  'onScreen', 'offScreen', 'passing', 'topVisible', 'bottomVisible', 'topPassed', 'bottomPassed'
];
`;var ai=`<div sui-buttons
     suiSize="small">
  <button sui-button
          (click)="events = []; tracker.refresh()">
    Clear
  </button>
  <button sui-button
          suiToggle
          [suiActive]="once"
          (click)="once = !once">
    Once
  </button>
  <button sui-button
          suiToggle
          [suiActive]="continuous"
          (click)="continuous = !continuous">
    Continuous
  </button>
</div>
<div sui-grid>
  <div suiGridColumn
       suiWidth="ten">
    <div class="visibility-scroller"
         #scroller>
      <doc-wireframe type="short-paragraph"></doc-wireframe>
      <doc-wireframe type="paragraph"></doc-wireframe>
      <div sui-segment
           suiVisibility
           #tracker="suiVisibility"
           [suiContext]="scroller"
           [suiOnce]="once"
           [suiContinuous]="continuous"
           (suiOnTopVisible)="log('Top visible')"
           (suiOnTopPassed)="log('Top passed')"
           (suiOnBottomVisible)="log('Bottom visible')"
           (suiOnBottomPassed)="log('Bottom passed')"
           (suiOnTopVisibleReverse)="log('Top not visible')"
           (suiOnBottomPassedReverse)="log('Bottom not passed')">
        <doc-wireframe type="paragraph"></doc-wireframe>
        <doc-wireframe type="short-paragraph"></doc-wireframe>
        <doc-wireframe type="paragraph"></doc-wireframe>
        <doc-wireframe type="paragraph"></doc-wireframe>
        <doc-wireframe type="short-paragraph"></doc-wireframe>
      </div>
      <doc-wireframe type="paragraph"></doc-wireframe>
      <doc-wireframe type="short-paragraph"></doc-wireframe>
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
  </div>
  <div suiGridColumn
       suiWidth="six">
    <div sui-segment>
      <h4 sui-header>Event Log</h4>
      @for (event of events; track $index) {
        <div>{{ event }}</div>
      } @empty {
        <em>Scroll the content to log events</em>
      }
    </div>
  </div>
</div>
`;var li=`once = true;
continuous = false;
events: string[] = [];

log(event: string): void {
  this.events = [event, ...this.events].slice(0, 10);
}
`;var ri=`<div sui-grid>
  <div suiGridColumn
       suiWidth="ten">
    <div class="visibility-scroller"
         #scroller>
      <doc-wireframe type="short-paragraph"></doc-wireframe>
      <doc-wireframe type="paragraph"></doc-wireframe>
      <div sui-segment
           suiVisibility
           [suiContext]="scroller"
           [suiPassed]="['25%', '50%', '75%', '100%']"
           (suiOnPassed)="log($event.amount + ' passed')">
        <doc-wireframe type="paragraph"></doc-wireframe>
        <doc-wireframe type="short-paragraph"></doc-wireframe>
        <doc-wireframe type="paragraph"></doc-wireframe>
        <doc-wireframe type="paragraph"></doc-wireframe>
        <doc-wireframe type="short-paragraph"></doc-wireframe>
      </div>
      <doc-wireframe type="paragraph"></doc-wireframe>
      <doc-wireframe type="short-paragraph"></doc-wireframe>
      <doc-wireframe type="paragraph"></doc-wireframe>
    </div>
  </div>
  <div suiGridColumn
       suiWidth="six">
    <div sui-segment>
      <h4 sui-header>Event Log</h4>
      @for (event of events; track $index) {
        <div>{{ event }}</div>
      } @empty {
        <em>Scroll the content to log events</em>
      }
    </div>
  </div>
</div>
`;var oi=`events: string[] = [];

log(event: string): void {
  this.events = [event, ...this.events].slice(0, 10);
}
`;var si=`<div class="visibility-scroller"
     #scroller>
  <div sui-segment
       suiVisibility
       [suiContext]="scroller"
       [suiOnce]="false"
       suiObserveChanges
       (suiOnBottomVisible)="loadMore()">
    @for (item of items; track $index) {
      <doc-wireframe [type]="item"></doc-wireframe>
    }
    @if (loading) {
      <div sui-message
           suiState="info">
        Adding more content...
      </div>
    }
    @if (loads >= maxLoads) {
      <div sui-message>
        That's everything.
      </div>
    }
  </div>
</div>
`;var mi=`items: string[] = ['paragraph', 'short-paragraph', 'paragraph', 'short-paragraph'];
loading = false;
loads = 0;
maxLoads = 5;

loadMore(): void {
  if (this.loading || this.loads >= this.maxLoads) {
    return;
  }
  this.loading = true;
  // simulate a request for more content
  setTimeout(() => {
    this.items = [...this.items, 'paragraph', 'short-paragraph', 'paragraph'];
    this.loads++;
    this.loading = false;
  }, 800);
}
`;var di=`<div class="visibility-scroller"
     #scroller>
  @for (person of people; track person) {
    <h4 sui-header>
      <img sui-image
           suiSize="tiny"
           suiRounded
           suiVisibility
           suiType="image"
           [suiContext]="scroller"
           src="assets/images/wireframes/image.png"
           [attr.data-src]="'assets/images/' + person + '.jpg'"
           (suiOnLoad)="loaded = loaded + 1">
      {{ person | titlecase }}
    </h4>
    <doc-wireframe type="short-paragraph"></doc-wireframe>
  }
</div>
<p>Images loaded: {{ loaded }} / {{ people.length }}</p>
`;var ui=`people = ['elliot', 'helen', 'jenny', 'joe', 'justen', 'laura', 'matt', 'stevie'];
loaded = 0;
`;var pi=`<div class="visibility-scroller"
     #scroller>
      <doc-wireframe type="short-paragraph"></doc-wireframe>
      <doc-wireframe type="paragraph"></doc-wireframe>
  <div sui-segment
       suiVisibility
       [suiContext]="scroller"
       [suiOnce]="false"
       suiContinuous
       (suiOnPassing)="shade = $event.percentagePassed"
       (suiOnTopPassedReverse)="shade = 0"
       [style.background-color]="'rgba(0, 0, 0, ' + shade + ')'">
        <doc-wireframe type="paragraph"></doc-wireframe>
        <doc-wireframe type="short-paragraph"></doc-wireframe>
        <doc-wireframe type="paragraph"></doc-wireframe>
        <doc-wireframe type="paragraph"></doc-wireframe>
  </div>
      <doc-wireframe type="paragraph"></doc-wireframe>
      <doc-wireframe type="short-paragraph"></doc-wireframe>
      <doc-wireframe type="paragraph"></doc-wireframe>
</div>
`;var ci=`<div sui-menu
     class="overlay"
     suiVisibility
     suiType="fixed"
     [suiOffset]="15"
     [suiZIndex]="10"
     (suiOnFixed)="fixed = true"
     (suiOnUnfixed)="fixed = false">
  <div suiMenuItem>Menu</div>
  <a suiMenuItem>Option 1</a>
  <a suiMenuItem>Option 2</a>
  <a suiMenuItem>Option 3</a>
</div>
<doc-wireframe type="paragraph"></doc-wireframe>
<doc-wireframe type="short-paragraph"></doc-wireframe>
<doc-wireframe type="paragraph"></doc-wireframe>
`;function Jn(n){let u=n.offset||0,a=n.element.top,l=n.element.bottom,r=n.element.height;n.includeMargin&&(a-=n.marginTop,l+=n.marginBottom,r+=n.marginTop+n.marginBottom);let s=n.screen.top+u,p=n.screen.top+n.screen.height+u,F=p>=a,ie=s>=a,ve=p>=l,A=s>=l,Oe=F&&!A,Ci=ie&&!A,Ve=Math.max(0,s-a),_i=r>0?Ve/r:0,wi=n.scrollTop<n.lastScrollTop?`up`:`down`;return{topVisible:F,topPassed:ie,bottomVisible:ve,bottomPassed:A,passing:Ci,onScreen:Oe,offScreen:!Oe,fits:r<n.screen.height,width:n.element.width,height:r,pixelsPassed:Ve,percentagePassed:_i,direction:wi}}function Xn(n){return n?Array.isArray(n)?n:Object.keys(n):[]}function Qn(n,u){let a=n.trim();return a.endsWith(`%`)?parseFloat(a)/100*u:parseFloat(a)}function fi(n,u,a,l,r){return n?r?!0:l?!a:!u:!1}function ea(n,u,a,l,r,s){return n||!(a||u)?!1:s?!0:r?!l:u}var ta=[`onScreen`,`offScreen`,`topVisible`,`topPassed`,`bottomVisible`,`bottomPassed`,`passing`];var ia={topVisible:`topVisibleReverse`,topPassed:`topPassedReverse`,bottomVisible:`bottomVisibleReverse`,bottomPassed:`bottomPassedReverse`,passing:`passingReverse`};var G=(()=>{class n{constructor(){this.document=g(Y),this.el=g(Ie),this.renderer=g(yn),this.zone=g(U),this.suiOnce=!0,this.suiContinuous=!1,this.suiContext=`window`,this.suiScrollContext=null,this.suiOffset=0,this.suiIncludeMargin=!1,this.suiInitialCheck=!0,this.suiObserveChanges=!1,this.suiThrottle=!1,this.suiType=!1,this.suiPassed=null,this.suiZIndex=1,this.suiOnOnScreen=new tt,this.suiOnOffScreen=new tt,this.suiOnTopVisible=new tt,this.suiOnTopPassed=new tt,this.suiOnBottomVisible=new tt,this.suiOnBottomPassed=new tt,this.suiOnPassing=new tt,this.suiOnTopVisibleReverse=new tt,this.suiOnTopPassedReverse=new tt,this.suiOnBottomVisibleReverse=new tt,this.suiOnBottomPassedReverse=new tt,this.suiOnPassingReverse=new tt,this.suiOnUpdate=new tt,this.suiOnPassed=new tt,this.suiOnRefresh=new tt,this.suiOnFixed=new tt,this.suiOnUnfixed=new tt,this.suiOnLoad=new tt,this.lastCalculations=null,this.destroy$=new he$1,this.occurred={},this.previous={},this.scrollEl=window,this.lastScrollTop=0,this.disabled=!1,this.mutationObserver=null,this.refreshTimer=null,this.throttleTimer=null,this.rafId=null,this.imageLoaded=!1,this.isFixed=!1,this.placeholder=null,this.emitters={onScreen:this.suiOnOnScreen,offScreen:this.suiOnOffScreen,topVisible:this.suiOnTopVisible,topPassed:this.suiOnTopPassed,bottomVisible:this.suiOnBottomVisible,bottomPassed:this.suiOnBottomPassed,passing:this.suiOnPassing,topVisibleReverse:this.suiOnTopVisibleReverse,topPassedReverse:this.suiOnTopPassedReverse,bottomVisibleReverse:this.suiOnBottomVisibleReverse,bottomPassedReverse:this.suiOnBottomPassedReverse,passingReverse:this.suiOnPassingReverse}}ngOnInit(){this.bindListeners()}ngAfterViewInit(){this.suiObserveChanges&&typeof MutationObserver<`u`&&(this.mutationObserver=new MutationObserver(()=>this.scheduleRefresh()),this.mutationObserver.observe(this.el.nativeElement,{childList:!0,subtree:!0,attributes:!0})),this.suiInitialCheck&&queueMicrotask(()=>this.check())}ngOnDestroy(){this.destroy$.next(),this.destroy$.complete(),this.mutationObserver?.disconnect(),this.refreshTimer&&clearTimeout(this.refreshTimer),this.throttleTimer&&clearTimeout(this.throttleTimer),this.rafId!=null&&cancelAnimationFrame(this.rafId),this.removePlaceholder()}refresh(){Object.keys(this.occurred).forEach(a=>{delete this.occurred[a]}),Object.keys(this.previous).forEach(a=>{delete this.previous[a]}),this.suiOnRefresh.emit(),this.check()}disable(){this.disabled=!0}enable(){this.disabled=!1,this.check()}check(){if(this.disabled)return;this.scrollEl=this.resolveScrollElement();let a=this.readCalculations();this.lastCalculations=a,this.suiOnUpdate.emit(a),this.emitConditions(a),this.emitPassed(a),this.applyImageType(a),this.applyFixedType(a)}bindListeners(){let a=this.document.defaultView;this.scrollEl=this.resolveScrollElement(),this.zone.runOutsideAngular(()=>{let l=this.scrollEl===window?a:this.scrollEl;Ks(l,`scroll`,{passive:!0}).pipe(ny(this.destroy$)).subscribe(()=>this.scheduleCheck()),Ks(a,`resize`,{passive:!0}).pipe(ny(this.destroy$)).subscribe(()=>this.scheduleCheck())})}scheduleCheck(){if(!this.disabled){if(typeof this.suiThrottle==`number`&&this.suiThrottle>0){this.throttleTimer!=null&&clearTimeout(this.throttleTimer),this.throttleTimer=setTimeout(()=>{this.throttleTimer=null,this.zone.run(()=>this.check())},this.suiThrottle);return}this.rafId??=requestAnimationFrame(()=>{this.rafId=null,this.zone.run(()=>this.check())})}}scheduleRefresh(){this.refreshTimer&&clearTimeout(this.refreshTimer),this.refreshTimer=setTimeout(()=>{this.refreshTimer=null,this.refresh()},100)}resolveScrollElement(){let a=this.suiScrollContext??this.suiContext;return!a||a===`window`?window:typeof a!=`string`?a:this.document.querySelector(a)||window}readScrollTop(){return this.scrollEl===window?window.scrollY:this.scrollEl.scrollTop}readCalculations(){let a=this.el.nativeElement,l=a.getBoundingClientRect(),r=getComputedStyle(a),s=parseFloat(r.marginTop)||0,p=parseFloat(r.marginBottom)||0,F=this.readScrollTop(),ie=this.scrollEl===window?{top:0,height:window.innerHeight}:(()=>{let A=this.scrollEl.getBoundingClientRect();return{top:A.top,height:A.height}})(),ve=Jn({element:{top:l.top,bottom:l.bottom,width:l.width,height:l.height},screen:ie,offset:this.suiOffset,includeMargin:this.suiIncludeMargin,marginTop:s,marginBottom:p,lastScrollTop:this.lastScrollTop,scrollTop:F});return this.lastScrollTop=F,ve}emitConditions(a){for(let l of ta){let r=a[l],s=!!this.previous[l],p=ia[l];fi(r,s,!!this.occurred[l],this.suiOnce,this.suiContinuous)&&this.emitters[l].emit(a),p&&ea(r,s,!!this.occurred[l],!!this.occurred[p],this.suiOnce,this.suiContinuous)&&(this.emitters[p].emit(a),this.occurred[p]=!0),r?(this.occurred[l]=!0,!this.suiOnce&&p&&(this.occurred[p]=!1)):this.suiOnce||(this.occurred[l]=!1),this.previous[l]=r}}emitPassed(a){if(!(!a.topPassed&&!a.passing))for(let l of Xn(this.suiPassed)){let r=Qn(l,a.height);if(Number.isNaN(r)||a.pixelsPassed<r)continue;let s=`passed:${l}`;fi(!0,!!this.previous[s],!!this.occurred[s],this.suiOnce,this.suiContinuous)&&this.suiOnPassed.emit({amount:l,calculations:a}),this.occurred[s]=!0,this.previous[s]=!0}}applyImageType(a){if(this.suiType!==`image`||this.imageLoaded||!a.topVisible)return;let l=this.el.nativeElement,r=l.getAttribute(`data-src`);r&&(this.renderer.setAttribute(l,`src`,r),this.renderer.removeAttribute(l,`data-src`),this.imageLoaded=!0,this.suiOnLoad.emit(a))}applyFixedType(a){this.suiType===`fixed`&&(a.topPassed?this.fixElement(a):this.unfixElement(a))}fixElement(a){if(this.isFixed)return;let l=this.el.nativeElement,r=l.getBoundingClientRect(),s=l.parentNode;s&&(this.placeholder=this.renderer.createElement(`div`),this.renderer.setStyle(this.placeholder,`display`,`block`),this.renderer.setStyle(this.placeholder,`width`,`${r.width}px`),this.renderer.setStyle(this.placeholder,`height`,`${r.height}px`),this.renderer.insertBefore(s,this.placeholder,l)),this.renderer.addClass(l,`fixed`),this.renderer.setStyle(l,`position`,`fixed`),this.renderer.setStyle(l,`top`,`${this.suiOffset}px`),this.renderer.setStyle(l,`z-index`,String(this.suiZIndex)),this.isFixed=!0,this.suiOnFixed.emit(a)}unfixElement(a){if(!this.isFixed)return;let l=this.el.nativeElement;this.renderer.removeClass(l,`fixed`),this.renderer.removeStyle(l,`position`),this.renderer.removeStyle(l,`top`),this.renderer.removeStyle(l,`z-index`),this.removePlaceholder(),this.isFixed=!1,this.suiOnUnfixed.emit(a)}removePlaceholder(){if(!this.placeholder)return;let a=this.placeholder.parentNode;a&&this.renderer.removeChild(a,this.placeholder),this.placeholder=null}static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵdir=Ve({type:n,selectors:[[``,`suiVisibility`,``]],inputs:{suiOnce:`suiOnce`,suiContinuous:`suiContinuous`,suiContext:`suiContext`,suiScrollContext:`suiScrollContext`,suiOffset:`suiOffset`,suiIncludeMargin:`suiIncludeMargin`,suiInitialCheck:`suiInitialCheck`,suiObserveChanges:`suiObserveChanges`,suiThrottle:`suiThrottle`,suiType:`suiType`,suiPassed:`suiPassed`,suiZIndex:`suiZIndex`},outputs:{suiOnOnScreen:`suiOnOnScreen`,suiOnOffScreen:`suiOnOffScreen`,suiOnTopVisible:`suiOnTopVisible`,suiOnTopPassed:`suiOnTopPassed`,suiOnBottomVisible:`suiOnBottomVisible`,suiOnBottomPassed:`suiOnBottomPassed`,suiOnPassing:`suiOnPassing`,suiOnTopVisibleReverse:`suiOnTopVisibleReverse`,suiOnTopPassedReverse:`suiOnTopPassedReverse`,suiOnBottomVisibleReverse:`suiOnBottomVisibleReverse`,suiOnBottomPassedReverse:`suiOnBottomPassedReverse`,suiOnPassingReverse:`suiOnPassingReverse`,suiOnUpdate:`suiOnUpdate`,suiOnPassed:`suiOnPassed`,suiOnRefresh:`suiOnRefresh`,suiOnFixed:`suiOnFixed`,suiOnUnfixed:`suiOnUnfixed`,suiOnLoad:`suiOnLoad`},exportAs:[`suiVisibility`]})}}return KT([ve()],n.prototype,`suiOnce`,void 0),KT([ve()],n.prototype,`suiContinuous`,void 0),KT([ve()],n.prototype,`suiIncludeMargin`,void 0),KT([ve()],n.prototype,`suiInitialCheck`,void 0),KT([ve()],n.prototype,`suiObserveChanges`,void 0),n})();var hi=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵmod=Cn$1({type:n})}static{this.ɵinj=bt$1({imports:[rl]})}}return n})();function aa(n,u){if(n&1&&(rs(0,`tr`)(1,`td`),RC(2),Fu(),rs(3,`td`),RC(4),Fu()()),n&2){let a=u.$implicit,l=tC();HD(2),lg(a),HD(2),lg(l.calculations?.[a])}}function la(n,u){if(n&1&&(rs(0,`div`),RC(1),Fu()),n&2){let a=u.$implicit;HD(),lg(a)}}function ra(n,u){n&1&&(rs(0,`em`),RC(1,`Scroll the content to log events`),Fu())}var oa=()=>[`25%`,`50%`,`75%`,`100%`];function sa(n,u){if(n&1&&(rs(0,`div`),RC(1),Fu()),n&2){let a=u.$implicit;HD(),lg(a)}}function ma(n,u){n&1&&(rs(0,`em`),RC(1,`Scroll the content to log events`),Fu())}function da(n,u){if(n&1&&Hh(0,`doc-wireframe`,3),n&2){let a=u.$implicit;Bh(`type`,a)}}function ua(n,u){n&1&&(rs(0,`div`,4),RC(1,` Adding more content... `),Fu())}function pa(n,u){n&1&&(rs(0,`div`,5),RC(1,` That's everything. `),Fu())}function ca(n,u){if(n&1){let a=eC();rs(0,`h4`,2)(1,`img`,3),Wh(`suiOnLoad`,function(){Ld(a);let r=tC();return kd(r.loaded=r.loaded+1)}),Fu(),RC(2),GC(3,`titlecase`),Fu(),Hh(4,`doc-wireframe`,4)}if(n&2){let a=u.$implicit;tC();let l=cC(1);HD(),Bh(`suiContext`,l),Vh(`data-src`,`assets/images/`+a+`.jpg`),HD(),Hu(` `,WC(3,3,a),` `)}}var k=class{constructor(){this.calculations=null,this.keys=[`pixelsPassed`,`percentagePassed`,`fits`,`width`,`height`,`direction`,`onScreen`,`offScreen`,`passing`,`topVisible`,`bottomVisible`,`topPassed`,`bottomPassed`],this.once=!0,this.continuous=!1,this.events=[],this.items=[`paragraph`,`short-paragraph`,`paragraph`,`short-paragraph`],this.loading=!1,this.loads=0,this.maxLoads=5,this.people=[`elliot`,`helen`,`jenny`,`joe`,`justen`,`laura`,`matt`,`stevie`],this.loaded=0,this.shade=0,this.fixed=!1}log(u){this.events=[u,...this.events].slice(0,10)}loadMore(){this.loading||this.loads>=this.maxLoads||(this.loading=!0,setTimeout(()=>{this.items=[...this.items,`paragraph`,`short-paragraph`,`paragraph`],this.loads++,this.loading=!1},800))}};var vi=(()=>{class n extends k{static{this.ɵfac=(()=>{let a;return function(r){return(a||(a=to(n)))(r||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-visibility-usage-example`]],standalone:!1,features:[uo],decls:27,vars:2,consts:[[`scroller`,``],[`sui-grid`,``],[`suiGridColumn`,``,`suiWidth`,`ten`],[1,`visibility-scroller`],[`type`,`short-paragraph`],[`type`,`paragraph`],[`sui-segment`,``,`suiVisibility`,``,3,`suiOnUpdate`,`suiContext`,`suiOnce`],[`suiGridColumn`,``,`suiWidth`,`six`],[`sui-table`,``,`suiCelled`,``,`suiCompact`,`very compact`]],template:function(l,r){if(l&1&&(rs(0,`div`,1)(1,`div`,2)(2,`div`,3,0),Hh(4,`doc-wireframe`,4)(5,`doc-wireframe`,5),rs(6,`div`,6),Wh(`suiOnUpdate`,function(p){return r.calculations=p}),Hh(7,`doc-wireframe`,5)(8,`doc-wireframe`,4)(9,`doc-wireframe`,5)(10,`doc-wireframe`,5)(11,`doc-wireframe`,4)(12,`doc-wireframe`,5),Fu(),Hh(13,`doc-wireframe`,5)(14,`doc-wireframe`,4)(15,`doc-wireframe`,5),Fu()(),rs(16,`div`,7)(17,`table`,8)(18,`thead`)(19,`tr`)(20,`th`),RC(21,`Calculation`),Fu(),rs(22,`th`),RC(23,`Value`),Fu()()(),rs(24,`tbody`),qI(25,aa,5,2,`tr`,null,WI),Fu()()()()),l&2){let s=cC(3);HD(6),Bh(`suiContext`,s)(`suiOnce`,!1),HD(19),ZI(r.keys)}},dependencies:[Dr,mi$1,vi$1,U$1,ze,G],encapsulation:2,changeDetection:1})}}return n})();var xi=(()=>{class n extends k{static{this.ɵfac=(()=>{let a;return function(r){return(a||(a=to(n)))(r||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-visibility-frequency-example`]],standalone:!1,features:[uo],decls:30,vars:6,consts:[[`scroller`,``],[`tracker`,`suiVisibility`],[`sui-buttons`,``,`suiSize`,`small`],[`sui-button`,``,3,`click`],[`sui-button`,``,`suiToggle`,``,3,`click`,`suiActive`],[`sui-grid`,``],[`suiGridColumn`,``,`suiWidth`,`ten`],[1,`visibility-scroller`],[`type`,`short-paragraph`],[`type`,`paragraph`],[`sui-segment`,``,`suiVisibility`,``,3,`suiOnTopVisible`,`suiOnTopPassed`,`suiOnBottomVisible`,`suiOnBottomPassed`,`suiOnTopVisibleReverse`,`suiOnBottomPassedReverse`,`suiContext`,`suiOnce`,`suiContinuous`],[`suiGridColumn`,``,`suiWidth`,`six`],[`sui-segment`,``],[`sui-header`,``]],template:function(l,r){if(l&1){let s=eC();rs(0,`div`,2)(1,`button`,3),Wh(`click`,function(){Ld(s);let F=cC(14);return r.events=[],kd(F.refresh())}),RC(2,` Clear `),Fu(),rs(3,`button`,4),Wh(`click`,function(){return r.once=!r.once}),RC(4,` Once `),Fu(),rs(5,`button`,4),Wh(`click`,function(){return r.continuous=!r.continuous}),RC(6,` Continuous `),Fu()(),rs(7,`div`,5)(8,`div`,6)(9,`div`,7,0),Hh(11,`doc-wireframe`,8)(12,`doc-wireframe`,9),rs(13,`div`,10,1),Wh(`suiOnTopVisible`,function(){return r.log(`Top visible`)})(`suiOnTopPassed`,function(){return r.log(`Top passed`)})(`suiOnBottomVisible`,function(){return r.log(`Bottom visible`)})(`suiOnBottomPassed`,function(){return r.log(`Bottom passed`)})(`suiOnTopVisibleReverse`,function(){return r.log(`Top not visible`)})(`suiOnBottomPassedReverse`,function(){return r.log(`Bottom not passed`)}),Hh(15,`doc-wireframe`,9)(16,`doc-wireframe`,8)(17,`doc-wireframe`,9)(18,`doc-wireframe`,9)(19,`doc-wireframe`,8),Fu(),Hh(20,`doc-wireframe`,9)(21,`doc-wireframe`,8)(22,`doc-wireframe`,9),Fu()(),rs(23,`div`,11)(24,`div`,12)(25,`h4`,13),RC(26,`Event Log`),Fu(),qI(27,la,2,1,`div`,null,zI,!1,ra,2,0,`em`),Fu()()()}if(l&2){let s=cC(10);HD(3),Bh(`suiActive`,r.once),HD(2),Bh(`suiActive`,r.continuous),HD(8),Bh(`suiContext`,s)(`suiOnce`,r.once)(`suiContinuous`,r.continuous),HD(14),ZI(r.events)}},dependencies:[Dr,mi$1,vi$1,Ii,Di,Ys,ze,G],encapsulation:2,changeDetection:1})}}return n})();var Si=(()=>{class n extends k{static{this.ɵfac=(()=>{let a;return function(r){return(a||(a=to(n)))(r||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-visibility-passed-example`]],standalone:!1,features:[uo],decls:22,vars:4,consts:[[`scroller`,``],[`sui-grid`,``],[`suiGridColumn`,``,`suiWidth`,`ten`],[1,`visibility-scroller`],[`type`,`short-paragraph`],[`type`,`paragraph`],[`sui-segment`,``,`suiVisibility`,``,3,`suiOnPassed`,`suiContext`,`suiPassed`],[`suiGridColumn`,``,`suiWidth`,`six`],[`sui-segment`,``],[`sui-header`,``]],template:function(l,r){if(l&1&&(rs(0,`div`,1)(1,`div`,2)(2,`div`,3,0),Hh(4,`doc-wireframe`,4)(5,`doc-wireframe`,5),rs(6,`div`,6),Wh(`suiOnPassed`,function(p){return r.log(p.amount+` passed`)}),Hh(7,`doc-wireframe`,5)(8,`doc-wireframe`,4)(9,`doc-wireframe`,5)(10,`doc-wireframe`,5)(11,`doc-wireframe`,4),Fu(),Hh(12,`doc-wireframe`,5)(13,`doc-wireframe`,4)(14,`doc-wireframe`,5),Fu()(),rs(15,`div`,7)(16,`div`,8)(17,`h4`,9),RC(18,`Event Log`),Fu(),qI(19,sa,2,1,`div`,null,zI,!1,ma,2,0,`em`),Fu()()()),l&2){let s=cC(3);HD(6),Bh(`suiContext`,s)(`suiPassed`,HC(3,oa)),HD(13),ZI(r.events)}},dependencies:[Dr,mi$1,vi$1,Ys,ze,G],encapsulation:2,changeDetection:1})}}return n})();var yi=(()=>{class n extends k{static{this.ɵfac=(()=>{let a;return function(r){return(a||(a=to(n)))(r||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-visibility-infinite-example`]],standalone:!1,features:[uo],decls:7,vars:4,consts:[[`scroller`,``],[1,`visibility-scroller`],[`sui-segment`,``,`suiVisibility`,``,`suiObserveChanges`,``,3,`suiOnBottomVisible`,`suiContext`,`suiOnce`],[3,`type`],[`sui-message`,``,`suiState`,`info`],[`sui-message`,``]],template:function(l,r){if(l&1&&(rs(0,`div`,1,0)(2,`div`,2),Wh(`suiOnBottomVisible`,function(){return r.loadMore()}),qI(3,da,1,1,`doc-wireframe`,3,zI),$I(5,ua,2,0,`div`,4),$I(6,pa,2,0,`div`,5),Fu()()),l&2){let s=cC(1);HD(2),Bh(`suiContext`,s)(`suiOnce`,!1),HD(),ZI(r.items),HD(2),GI(r.loading?5:-1),HD(),GI(r.loads>=r.maxLoads?6:-1)}},dependencies:[Dr,li$1,ze,G],encapsulation:2,changeDetection:1})}}return n})();var gi=(()=>{class n extends k{static{this.ɵfac=(()=>{let a;return function(r){return(a||(a=to(n)))(r||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-visibility-lazy-images-example`]],standalone:!1,features:[uo],decls:6,vars:2,consts:[[`scroller`,``],[1,`visibility-scroller`],[`sui-header`,``],[`sui-image`,``,`suiSize`,`tiny`,`suiRounded`,``,`suiVisibility`,``,`suiType`,`image`,`src`,`assets/images/wireframes/image.png`,3,`suiOnLoad`,`suiContext`],[`type`,`short-paragraph`]],template:function(l,r){l&1&&(rs(0,`div`,1,0),qI(2,ca,5,5,null,null,WI),Fu(),rs(4,`p`),RC(5),Fu()),l&2&&(HD(2),ZI(r.people),HD(3),dg(`Images loaded: `,r.loaded,` / `,r.people.length))},dependencies:[Dr,Ys,z,G,Pw],encapsulation:2,changeDetection:1})}}return n})();var Ei=(()=>{class n extends k{static{this.ɵfac=(()=>{let a;return function(r){return(a||(a=to(n)))(r||n)}})()}static{this.ɵcmp=wI({type:n,selectors:[[`doc-visibility-gradual-example`]],standalone:!1,features:[uo],decls:12,vars:4,consts:[[`scroller`,``],[1,`visibility-scroller`],[`type`,`short-paragraph`],[`type`,`paragraph`],[`sui-segment`,``,`suiVisibility`,``,`suiContinuous`,``,3,`suiOnPassing`,`suiOnTopPassedReverse`,`suiContext`,`suiOnce`]],template:function(l,r){if(l&1&&(rs(0,`div`,1,0),Hh(2,`doc-wireframe`,2)(3,`doc-wireframe`,3),rs(4,`div`,4),Wh(`suiOnPassing`,function(p){return r.shade=p.percentagePassed})(`suiOnTopPassedReverse`,function(){return r.shade=0}),Hh(5,`doc-wireframe`,3)(6,`doc-wireframe`,2)(7,`doc-wireframe`,3)(8,`doc-wireframe`,3),Fu(),Hh(9,`doc-wireframe`,3)(10,`doc-wireframe`,2)(11,`doc-wireframe`,3),Fu()),l&2){let s=cC(1);HD(4),tg(`background-color`,`rgba(0, 0, 0, `+r.shade+`)`),Bh(`suiContext`,s)(`suiOnce`,!1)}},dependencies:[Dr,ze,G],encapsulation:2,changeDetection:1})}}return n})();function ha(n,u){n&1&&Hh(0,`doc-visibility-usage-example`)}function va(n,u){n&1&&Hh(0,`doc-visibility-frequency-example`)}function xa(n,u){n&1&&Hh(0,`doc-visibility-passed-example`)}function Sa(n,u){n&1&&Hh(0,`doc-visibility-infinite-example`)}function ya(n,u){n&1&&Hh(0,`doc-visibility-lazy-images-example`)}function ga(n,u){n&1&&Hh(0,`doc-visibility-gradual-example`)}function Ea(n,u){if(n&1&&(rs(0,`div`)(1,`h2`,2),RC(2,`Usage`),Fu(),rs(3,`doc-code-sample`,3)(4,`h3`,4),RC(5,`How To Use`),Fu(),rs(6,`p`),RC(7,`Add `),rs(8,`code`),RC(9,`suiVisibility`),Fu(),RC(10,` to any element to receive events as it moves through the viewport. Every event receives the element calculations`),Fu(),rs(11,`div`,5),RC(12,` These examples scroll inside a container passed to `),rs(13,`code`),RC(14,`suiContext`),Fu(),RC(15,`. Leave it out to track scrolling of the whole page. `),Fu(),Lh(16,ha,1,0,`ng-template`,6),Fu(),rs(17,`doc-code-sample`,3)(18,`h3`,4),RC(19,`Changing Callback Frequency`),Fu(),rs(20,`p`),RC(21,`By default each event only fires `),rs(22,`b`),RC(23,`the first time`),Fu(),RC(24,` its condition is met. Set `),rs(25,`code`),RC(26,`suiOnce`),Fu(),RC(27,` to `),rs(28,`code`),RC(29,`false`),Fu(),RC(30,` to fire each time a condition `),rs(31,`b`),RC(32,`becomes true`),Fu(),RC(33,`, or `),rs(34,`code`),RC(35,`suiContinuous`),Fu(),RC(36,` to fire on `),rs(37,`b`),RC(38,`every scroll`),Fu(),RC(39,` while it holds`),Fu(),rs(40,`div`,5),RC(41,` Call `),rs(42,`code`),RC(43,`refresh()`),Fu(),RC(44,` to reset which events have already fired. `),Fu(),Lh(45,va,1,0,`ng-template`,6),Fu(),rs(46,`doc-code-sample`,3)(47,`h3`,4),RC(48,`Passed Amounts`),Fu(),rs(49,`p`)(50,`code`),RC(51,`suiPassed`),Fu(),RC(52,` takes a list of distances, as percentages or pixels, and `),rs(53,`code`),RC(54,`suiOnPassed`),Fu(),RC(55,` fires as each one is scrolled past`),Fu(),Lh(56,xa,1,0,`ng-template`,6),Fu(),Hh(57,`br`),rs(58,`h2`,2),RC(59,`Examples`),Fu(),rs(60,`doc-code-sample`,3)(61,`h3`,4),RC(62,`Infinite Scroll`),Fu(),rs(63,`p`),RC(64,`As an alternative to pagination you can use `),rs(65,`code`),RC(66,`suiOnBottomVisible`),Fu(),RC(67,` to load content when the bottom of a container is reached`),Fu(),rs(68,`div`,5)(69,`code`),RC(70,`suiObserveChanges`),Fu(),RC(71,` recalculates positions after new content is added. `),Fu(),Lh(72,Sa,1,0,`ng-template`,6),Fu(),rs(73,`doc-code-sample`,3)(74,`h3`,4),RC(75,`Lazy Loading Images`),Fu(),rs(76,`p`),RC(77,`Setting `),rs(78,`code`),RC(79,`suiType`),Fu(),RC(80,` to `),rs(81,`code`),RC(82,`image`),Fu(),RC(83,` swaps an image's `),rs(84,`code`),RC(85,`data-src`),Fu(),RC(86,` into its `),rs(87,`code`),RC(88,`src`),Fu(),RC(89,` once its top is visible. Keep a placeholder in `),rs(90,`code`),RC(91,`src`),Fu(),RC(92,` so the layout does not jump when the image loads`),Fu(),Lh(93,ya,1,0,`ng-template`,6),Fu(),rs(94,`doc-code-sample`,7)(95,`h3`,4),RC(96,`Gradual Changes`),Fu(),rs(97,`p`),RC(98,`Each event receives the calculated values, so you can adjust an element as it is scrolled past`),Fu(),Lh(99,ga,1,0,`ng-template`,6),Fu(),rs(100,`doc-code-sample`,7)(101,`h3`,4),RC(102,`Fixing Content To Viewport`),Fu(),rs(103,`p`),RC(104,`Setting `),rs(105,`code`),RC(106,`suiType`),Fu(),RC(107,` to `),rs(108,`code`),RC(109,`fixed`),Fu(),RC(110,` fixes an element to the viewport once its top is passed, adds the class `),rs(111,`code`),RC(112,`fixed`),Fu(),RC(113,`, and inserts a placeholder so the page does not shift. It is unfixed when you scroll back`),Fu(),rs(114,`div`,8),RC(115,` This example is not run here because this site is wrapped in a sidebar container, and a transformed ancestor stops `),rs(116,`code`),RC(117,`position: fixed`),Fu(),RC(118,` from attaching to the viewport. Use `),rs(119,`code`),RC(120,`suiZIndex`),Fu(),RC(121,` to keep fixed content above the rest of the page. `),Fu()()()),n&2){let a=tC();HD(3),Bh(`templateCode`,a.snippetUsage)(`componentCode`,a.snippetUsageTs),HD(14),Bh(`templateCode`,a.snippetFrequency)(`componentCode`,a.snippetFrequencyTs),HD(29),Bh(`templateCode`,a.snippetPassed)(`componentCode`,a.snippetPassedTs),HD(14),Bh(`templateCode`,a.snippetInfinite)(`componentCode`,a.snippetInfiniteTs),HD(13),Bh(`templateCode`,a.snippetLazyImages)(`componentCode`,a.snippetLazyImagesTs),HD(21),Bh(`templateCode`,a.snippetGradual),HD(6),Bh(`templateCode`,a.snippetFixed)}}function ba(n,u){n&1&&(rs(0,`div`)(1,`h2`,2),RC(2,`suiVisibility`),Fu(),rs(3,`h4`,4),RC(4,`Properties`),Fu(),rs(5,`table`,9)(6,`thead`)(7,`tr`)(8,`th`),RC(9,`Property`),Fu(),rs(10,`th`),RC(11,`Description`),Fu(),rs(12,`th`),RC(13,`Type`),Fu(),rs(14,`th`),RC(15,`Default`),Fu()()(),rs(16,`tbody`)(17,`tr`)(18,`td`),RC(19,` suiOnce `),Fu(),rs(20,`td`),RC(21,` Fire each event only the first time its condition is met, until `),rs(22,`code`),RC(23,`refresh()`),Fu(),RC(24,` is called `),Fu(),rs(25,`td`)(26,`div`,10),RC(27,` boolean `),Fu()(),rs(28,`td`)(29,`div`,11),RC(30,` true `),Fu()()(),rs(31,`tr`)(32,`td`),RC(33,` suiContinuous `),Fu(),rs(34,`td`),RC(35,` Fire events on every check while their condition holds `),Fu(),rs(36,`td`)(37,`div`,10),RC(38,` boolean `),Fu()(),rs(39,`td`)(40,`div`,11),RC(41,` false `),Fu()()(),rs(42,`tr`)(43,`td`),RC(44,` suiType `),Fu(),rs(45,`td`)(46,`code`),RC(47,`image`),Fu(),RC(48,` loads `),rs(49,`code`),RC(50,`data-src`),Fu(),RC(51,` into `),rs(52,`code`),RC(53,`src`),Fu(),RC(54,` when visible. `),rs(55,`code`),RC(56,`fixed`),Fu(),RC(57,` fixes the element to the viewport once passed `),Fu(),rs(58,`td`)(59,`div`,10),RC(60,` false | 'image' | 'fixed' `),Fu()(),rs(61,`td`)(62,`div`,11),RC(63,` false `),Fu()()(),rs(64,`tr`)(65,`td`),RC(66,` suiContext `),Fu(),rs(67,`td`),RC(68,` The scroll context: `),rs(69,`code`),RC(70,`'window'`),Fu(),RC(71,`, a CSS selector or an element `),Fu(),rs(72,`td`)(73,`div`,10),RC(74,` 'window' | string | HTMLElement `),Fu()(),rs(75,`td`)(76,`div`,11),RC(77,` 'window' `),Fu()()(),rs(78,`tr`)(79,`td`),RC(80,` suiScrollContext `),Fu(),rs(81,`td`),RC(82,` Alias of `),rs(83,`code`),RC(84,`suiContext`),Fu(),RC(85,`; takes precedence when set `),Fu(),rs(86,`td`)(87,`div`,10),RC(88,` 'window' | string | HTMLElement `),Fu()(),rs(89,`td`)(90,`div`,11),RC(91,` null `),Fu()()(),rs(92,`tr`)(93,`td`),RC(94,` suiOffset `),Fu(),rs(95,`td`),RC(96,` Pixels to adjust the scroll position by, e.g. to account for a fixed menu. Also the top offset for `),rs(97,`code`),RC(98,`fixed`),Fu()(),rs(99,`td`)(100,`div`,10),RC(101,` number `),Fu()(),rs(102,`td`)(103,`div`,11),RC(104,` 0 `),Fu()()(),rs(105,`tr`)(106,`td`),RC(107,` suiIncludeMargin `),Fu(),rs(108,`td`),RC(109,` Include the element's margins in its calculations `),Fu(),rs(110,`td`)(111,`div`,10),RC(112,` boolean `),Fu()(),rs(113,`td`)(114,`div`,11),RC(115,` false `),Fu()()(),rs(116,`tr`)(117,`td`),RC(118,` suiInitialCheck `),Fu(),rs(119,`td`),RC(120,` Check visibility conditions as soon as the element initializes `),Fu(),rs(121,`td`)(122,`div`,10),RC(123,` boolean `),Fu()(),rs(124,`td`)(125,`div`,11),RC(126,` true `),Fu()()(),rs(127,`tr`)(128,`td`),RC(129,` suiObserveChanges `),Fu(),rs(130,`td`),RC(131,` Refresh automatically when the element's content changes `),Fu(),rs(132,`td`)(133,`div`,10),RC(134,` boolean `),Fu()(),rs(135,`td`)(136,`div`,11),RC(137,` false `),Fu()()(),rs(138,`tr`)(139,`td`),RC(140,` suiThrottle `),Fu(),rs(141,`td`),RC(142,` Debounce scroll checks by this many milliseconds. `),rs(143,`code`),RC(144,`false`),Fu(),RC(145,` uses `),rs(146,`code`),RC(147,`requestAnimationFrame`),Fu()(),rs(148,`td`)(149,`div`,10),RC(150,` number | false `),Fu()(),rs(151,`td`)(152,`div`,11),RC(153,` false `),Fu()()(),rs(154,`tr`)(155,`td`),RC(156,` suiPassed `),Fu(),rs(157,`td`),RC(158,` Distances, as percentages or pixels, that fire `),rs(159,`code`),RC(160,`suiOnPassed`),Fu(),RC(161,` when scrolled past, e.g. `),rs(162,`code`),RC(163,`['50%', '200px']`),Fu()(),rs(164,`td`)(165,`div`,10),RC(166,` string[] | Record&lt;string, unknown&gt; `),Fu()(),rs(167,`td`)(168,`div`,11),RC(169,` null `),Fu()()(),rs(170,`tr`)(171,`td`),RC(172,` suiZIndex `),Fu(),rs(173,`td`),RC(174,` The z-index applied when using `),rs(175,`code`),RC(176,`suiType="fixed"`),Fu()(),rs(177,`td`)(178,`div`,10),RC(179,` number `),Fu()(),rs(180,`td`)(181,`div`,11),RC(182,` 1 `),Fu()()()()(),rs(183,`h4`,4),RC(184,`Events`),Fu(),rs(185,`table`,9)(186,`thead`)(187,`tr`)(188,`th`),RC(189,`Event`),Fu(),rs(190,`th`),RC(191,`Description`),Fu(),rs(192,`th`),RC(193,`Type`),Fu()()(),rs(194,`tbody`)(195,`tr`)(196,`td`),RC(197,` suiOnOnScreen `),Fu(),rs(198,`td`),RC(199,` Any part of the element is in the scroll viewport `),Fu(),rs(200,`td`)(201,`div`,10),RC(202,` EventEmitter&lt;SuiVisibilityCalculations&gt; `),Fu()()(),rs(203,`tr`)(204,`td`),RC(205,` suiOnOffScreen `),Fu(),rs(206,`td`),RC(207,` No part of the element is in the scroll viewport `),Fu(),rs(208,`td`)(209,`div`,10),RC(210,` EventEmitter&lt;SuiVisibilityCalculations&gt; `),Fu()()(),rs(211,`tr`)(212,`td`),RC(213,` suiOnTopVisible `),Fu(),rs(214,`td`),RC(215,` The element's top edge has passed the bottom of the screen `),Fu(),rs(216,`td`)(217,`div`,10),RC(218,` EventEmitter&lt;SuiVisibilityCalculations&gt; `),Fu()()(),rs(219,`tr`)(220,`td`),RC(221,` suiOnTopPassed `),Fu(),rs(222,`td`),RC(223,` The element's top edge has passed the top of the screen `),Fu(),rs(224,`td`)(225,`div`,10),RC(226,` EventEmitter&lt;SuiVisibilityCalculations&gt; `),Fu()()(),rs(227,`tr`)(228,`td`),RC(229,` suiOnBottomVisible `),Fu(),rs(230,`td`),RC(231,` The element's bottom edge has passed the bottom of the screen `),Fu(),rs(232,`td`)(233,`div`,10),RC(234,` EventEmitter&lt;SuiVisibilityCalculations&gt; `),Fu()()(),rs(235,`tr`)(236,`td`),RC(237,` suiOnBottomPassed `),Fu(),rs(238,`td`),RC(239,` The element's bottom edge has passed the top of the screen `),Fu(),rs(240,`td`)(241,`div`,10),RC(242,` EventEmitter&lt;SuiVisibilityCalculations&gt; `),Fu()()(),rs(243,`tr`)(244,`td`),RC(245,` suiOnPassing `),Fu(),rs(246,`td`),RC(247,` The element's top has passed the top of the screen but its bottom has not `),Fu(),rs(248,`td`)(249,`div`,10),RC(250,` EventEmitter&lt;SuiVisibilityCalculations&gt; `),Fu()()(),rs(251,`tr`)(252,`td`),RC(253,` suiOnTopVisibleReverse `),Fu(),rs(254,`td`),RC(255,` Scrolling back up, the element's top edge is no longer visible `),Fu(),rs(256,`td`)(257,`div`,10),RC(258,` EventEmitter&lt;SuiVisibilityCalculations&gt; `),Fu()()(),rs(259,`tr`)(260,`td`),RC(261,` suiOnTopPassedReverse `),Fu(),rs(262,`td`),RC(263,` Scrolling back up, the element's top edge is no longer passed `),Fu(),rs(264,`td`)(265,`div`,10),RC(266,` EventEmitter&lt;SuiVisibilityCalculations&gt; `),Fu()()(),rs(267,`tr`)(268,`td`),RC(269,` suiOnBottomVisibleReverse `),Fu(),rs(270,`td`),RC(271,` Scrolling back up, the element's bottom edge is no longer visible `),Fu(),rs(272,`td`)(273,`div`,10),RC(274,` EventEmitter&lt;SuiVisibilityCalculations&gt; `),Fu()()(),rs(275,`tr`)(276,`td`),RC(277,` suiOnBottomPassedReverse `),Fu(),rs(278,`td`),RC(279,` Scrolling back up, the element's bottom edge is no longer passed `),Fu(),rs(280,`td`)(281,`div`,10),RC(282,` EventEmitter&lt;SuiVisibilityCalculations&gt; `),Fu()()(),rs(283,`tr`)(284,`td`),RC(285,` suiOnPassingReverse `),Fu(),rs(286,`td`),RC(287,` Scrolling back up, the element is no longer being passed `),Fu(),rs(288,`td`)(289,`div`,10),RC(290,` EventEmitter&lt;SuiVisibilityCalculations&gt; `),Fu()()(),rs(291,`tr`)(292,`td`),RC(293,` suiOnPassed `),Fu(),rs(294,`td`),RC(295,` A distance listed in `),rs(296,`code`),RC(297,`suiPassed`),Fu(),RC(298,` has been scrolled past `),Fu(),rs(299,`td`)(300,`div`,10),RC(301,` EventEmitter&lt;SuiVisibilityPassedEvent&gt; `),Fu()()(),rs(302,`tr`)(303,`td`),RC(304,` suiOnUpdate `),Fu(),rs(305,`td`),RC(306,` Emitted every time the calculations are updated `),Fu(),rs(307,`td`)(308,`div`,10),RC(309,` EventEmitter&lt;SuiVisibilityCalculations&gt; `),Fu()()(),rs(310,`tr`)(311,`td`),RC(312,` suiOnRefresh `),Fu(),rs(313,`td`),RC(314,` Emitted when the directive is refreshed `),Fu(),rs(315,`td`)(316,`div`,10),RC(317,` EventEmitter&lt;void&gt; `),Fu()()(),rs(318,`tr`)(319,`td`),RC(320,` suiOnLoad `),Fu(),rs(321,`td`),RC(322,` With `),rs(323,`code`),RC(324,`suiType="image"`),Fu(),RC(325,`, emitted when the image source is swapped in `),Fu(),rs(326,`td`)(327,`div`,10),RC(328,` EventEmitter&lt;SuiVisibilityCalculations&gt; `),Fu()()(),rs(329,`tr`)(330,`td`),RC(331,` suiOnFixed `),Fu(),rs(332,`td`),RC(333,` With `),rs(334,`code`),RC(335,`suiType="fixed"`),Fu(),RC(336,`, emitted when the element becomes fixed `),Fu(),rs(337,`td`)(338,`div`,10),RC(339,` EventEmitter&lt;SuiVisibilityCalculations&gt; `),Fu()()(),rs(340,`tr`)(341,`td`),RC(342,` suiOnUnfixed `),Fu(),rs(343,`td`),RC(344,` With `),rs(345,`code`),RC(346,`suiType="fixed"`),Fu(),RC(347,`, emitted when the element returns to its position `),Fu(),rs(348,`td`)(349,`div`,10),RC(350,` EventEmitter&lt;SuiVisibilityCalculations&gt; `),Fu()()()()(),rs(351,`h4`,4),RC(352,`Methods`),Fu(),rs(353,`table`,9)(354,`thead`)(355,`tr`)(356,`th`),RC(357,`Method`),Fu(),rs(358,`th`),RC(359,`Description`),Fu()()(),rs(360,`tbody`)(361,`tr`)(362,`td`),RC(363,` check() `),Fu(),rs(364,`td`),RC(365,` Recalculates and fires any events whose conditions are met `),Fu()(),rs(366,`tr`)(367,`td`),RC(368,` refresh() `),Fu(),rs(369,`td`),RC(370,` Resets which events have fired, then checks again `),Fu()(),rs(371,`tr`)(372,`td`),RC(373,` disable() `),Fu(),rs(374,`td`),RC(375,` Stops events temporarily, e.g. while you adjust the scroll position `),Fu()(),rs(376,`tr`)(377,`td`),RC(378,` enable() `),Fu(),rs(379,`td`),RC(380,` Turns events back on and checks again `),Fu()()()(),rs(381,`h4`,4),RC(382,`SuiVisibilityCalculations`),Fu(),rs(383,`table`,9)(384,`thead`)(385,`tr`)(386,`th`),RC(387,`Field`),Fu(),rs(388,`th`),RC(389,`Description`),Fu(),rs(390,`th`),RC(391,`Type`),Fu()()(),rs(392,`tbody`)(393,`tr`)(394,`td`),RC(395,` pixelsPassed `),Fu(),rs(396,`td`),RC(397,` Pixels of the element scrolled past the top of the screen `),Fu(),rs(398,`td`)(399,`div`,10),RC(400,` number `),Fu()()(),rs(401,`tr`)(402,`td`),RC(403,` percentagePassed `),Fu(),rs(404,`td`),RC(405,` Fraction of the element scrolled past, from 0 to 1 `),Fu(),rs(406,`td`)(407,`div`,10),RC(408,` number `),Fu()()(),rs(409,`tr`)(410,`td`),RC(411,` fits `),Fu(),rs(412,`td`),RC(413,` Whether the element is shorter than the screen `),Fu(),rs(414,`td`)(415,`div`,10),RC(416,` boolean `),Fu()()(),rs(417,`tr`)(418,`td`),RC(419,` width / height `),Fu(),rs(420,`td`),RC(421,` Size of the element `),Fu(),rs(422,`td`)(423,`div`,10),RC(424,` number `),Fu()()(),rs(425,`tr`)(426,`td`),RC(427,` direction `),Fu(),rs(428,`td`),RC(429,` Scroll direction since the last check `),Fu(),rs(430,`td`)(431,`div`,10),RC(432,` 'up' | 'down' `),Fu()()(),rs(433,`tr`)(434,`td`),RC(435,` onScreen / offScreen `),Fu(),rs(436,`td`),RC(437,` Whether any part of the element is in the viewport `),Fu(),rs(438,`td`)(439,`div`,10),RC(440,` boolean `),Fu()()(),rs(441,`tr`)(442,`td`),RC(443,` passing `),Fu(),rs(444,`td`),RC(445,` Whether the element is being scrolled past `),Fu(),rs(446,`td`)(447,`div`,10),RC(448,` boolean `),Fu()()(),rs(449,`tr`)(450,`td`),RC(451,` topVisible / bottomVisible `),Fu(),rs(452,`td`),RC(453,` Whether the top or bottom edge has passed the bottom of the screen `),Fu(),rs(454,`td`)(455,`div`,10),RC(456,` boolean `),Fu()()(),rs(457,`tr`)(458,`td`),RC(459,` topPassed / bottomPassed `),Fu(),rs(460,`td`),RC(461,` Whether the top or bottom edge has passed the top of the screen `),Fu(),rs(462,`td`)(463,`div`,10),RC(464,` boolean `),Fu()()()()()())}var bi=(()=>{class n{constructor(a){this.snippetUsage=ii,this.snippetUsageTs=ni,this.snippetFrequency=ai,this.snippetFrequencyTs=li,this.snippetPassed=ri,this.snippetPassedTs=oi,this.snippetInfinite=si,this.snippetInfiniteTs=mi,this.snippetLazyImages=di,this.snippetLazyImagesTs=ui,this.snippetGradual=pi,this.snippetFixed=ci,a.setTitle(`Visibility | Ngx Semantic`)}static{this.ɵfac=function(l){return new(l||n)(Ce(tV))}}static{this.ɵcmp=wI({type:n,selectors:[[`doc-visibility`]],standalone:!1,decls:3,vars:2,consts:[[`header`,`Visibility`,`subHeader`,`Visibility provides a set of callbacks for when a content appears in the viewport`,`semanticUrl`,`https://semantic-ui.com/behaviors/visibility.html`],[4,`docPageContent`],[`sui-header`,``,`suiDividing`,``],[3,`templateCode`,`componentCode`],[`sui-header`,``],[`sui-message`,``,`suiState`,`info`],[`docDemo`,``],[3,`templateCode`],[`sui-message`,``,`suiState`,`warning`],[`sui-table`,``,`suiCelled`,``,`suiDefinition`,``],[`sui-label`,``,`suiColour`,`teal`],[`sui-label`,``,`suiColour`,`grey`]],template:function(l,r){l&1&&(rs(0,`doc-page`,0),Lh(1,Ea,122,12,`div`,1)(2,ba,465,0,`div`,1),Fu()),l&2&&(HD(),Bh(`docPageContent`,`definition`),HD(),Bh(`docPageContent`,`api`))},dependencies:[wr,vr,Ri$1,Oi$1,li$1,U$1,Ys,fi$2,vi,xi,Si,yi,gi,Ei],styles:[`[_nghost-%COMP%]     .visibility-scroller{height:22rem;overflow-y:auto;padding-right:.5rem}`],changeDetection:1})}}return n})();var Fa=[{path:`form`,component:ti},{path:`visibility`,component:bi}];var Fi=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵmod=Cn$1({type:n})}static{this.ɵinj=bt$1({imports:[Ms.forChild(Fa),Ms]})}}return n})();var eo=(()=>{class n{static{this.ɵfac=function(l){return new(l||n)}}static{this.ɵmod=Cn$1({type:n})}static{this.ɵinj=bt$1({imports:[rl,Kr,Fi,xi$1,yi$1,At$1,ci$1,K,bi$2,Js,B,gi$1,bi$1,hi]})}}return n})();export{eo as BehaviorsModule};