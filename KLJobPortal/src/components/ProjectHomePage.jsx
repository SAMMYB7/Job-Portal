import React, { Component } from "react";
import "../css/ProjectHomePage.css";
import { BASEURL, callApi, setSession } from "../api";

export class ProjectHomePage extends Component {
  constructor() {
    super();
    this.userRegistration = this.userRegistration.bind(this);
    this.getResponse = this.getResponse.bind(this); // Correct binding
    this.forgotPassword = this.forgotPassword.bind(this);
    this.forgotPasswordResponse = this.forgotPasswordResponse.bind(this);
    this.signin = this.signin.bind(this);
  }
  showSignin() {
    let popup = document.getElementById("popup");
    let signIn = document.getElementById("signIn");
    let signup = document.getElementById("signup");
    let popupHeader = document.getElementById("popupHeader");
    popupHeader.innerHTML = "Login";
    signIn.style.display = "block";
    signup.style.display = "none";
    popup.style.display = "block";

    let username = document.querySelector(".username"); 
    let password = document.querySelector(".password"); 
    username.value = "";
    password.value = "";
  }

  showSignup() {
    let popup = document.getElementById("popup");
    let signIn = document.getElementById("signIn");
    let signup = document.getElementById("signup");
    let popupHeader = document.getElementById("popupHeader");
    popupHeader.innerHTML = "Signup";
    signIn.style.display = "none";
    signup.style.display = "block";
    popup.style.display = "block";

    let fullname = document.getElementById("fullname");
    let email = document.getElementById("email");
    let role = document.getElementById("role");
    let signuppassword = document.getElementById("signuppassword");
    let confirmpassword = document.getElementById("confirmpassword");
    fullname.value = "";
    email.value = "";
    role.value = "";
    signuppassword.value = "";
    confirmpassword.value = "";
  }

  closeSignin(event) {
    if (event.target.id === "popup") {
      let popup = document.getElementById("popup");
      popup.style.display = "none";
    }
  }
  userRegistration() {
    let fullname = document.getElementById("fullname");
    let email = document.getElementById("email");
    let role = document.getElementById("role");
    let signuppassword = document.getElementById("signuppassword");
    let confirmpassword = document.getElementById("confirmpassword");

    fullname.style.border = "";
    email.style.border = "";
    role.style.border = "";
    signuppassword.style.border = "";
    confirmpassword.style.border = "";
    if (fullname.value == "") {
      fullname.style.border = "1px solid red";
      fullname.focus();
      return;
    }
    if (email.value == "") {
      email.style.border = "1px solid red";
      email.focus();
      return;
    }
    if (role.value == "") {
      role.style.border = "1px solid red";
      role.focus();
      return;
    }
    if (signuppassword.value == "") {
      signuppassword.style.border = "1px solid red";
      signuppassword.focus();
      return;
    }
    if (confirmpassword.value == "") {
      confirmpassword.style.border = "1px solid red";
      confirmpassword.focus();
      return;
    }
    if (signuppassword.value !== confirmpassword.value) {
      signuppassword.style.border = "1px solid red";
      signuppassword.focus();
      return;
    }
    var data = JSON.stringify({
      fullname: fullname.value,
      email: email.value,
      role: role.value,
      password: signuppassword.value,
    });
    callApi(
      "POST",
      "http://localhost:8080/users/signup",
      data,
      this.getResponse
    );
  }
  getResponse(res) {
    let resp = res.split("::");
    alert(resp[1]);
    if (resp[0] === "200") {
      let signin = document.getElementById("signIn"); // Corrected ID
      let signup = document.getElementById("signup");
      signin.style.display = "block";
      signup.style.display = "none";
    }
  }

  forgotPassword() {
    let username = document.querySelector(".username"); // Corrected
    username.style.border = "";
    if (username.value === "") {
      username.style.border = "1px solid red";
      username.focus();
      return;
    }

    let url = "http://localhost:8080/users/forgotpassword/" + username.value;
    callApi("GET", url, null, this.forgotPasswordResponse);
  }

  forgotPasswordResponse(res) {
    let data = res.split('::');
    let responseDiv = document.getElementById("responseDiv"); // Corrected
  
    if (data[0] === "200")
      responseDiv.innerHTML = `<br/><label style='color:green'>${data[1]}</label>`;
    else
      responseDiv.innerHTML = `<br/><label style='color:red'>${data[1]}</label>`;
  }

  signin(){
    let username = document.querySelector(".username");
    let password = document.querySelector(".password");
    let responseDiv = document.getElementById("responseDiv");
    username.style.border = "";
    password.style.border = "";
    responseDiv.innerHTML = "";
    if(username.value===""){
      username.style.border="1px solid red";
      username.focus();
      return;
    }
    if(password.value===""){
      password.style.border="1px solid red";
      password.focus();
      return;
    }
    let data = JSON.stringify({
      email:username.value,
      password:password.value
    });
    callApi("POST", "http://localhost:8080/users/signin", data,this.signinResponse);
  }

  signinResponse(res){
    let rdata=res.split("::");
    if(rdata[0]==='200'){
      setSession("csrid",rdata[1],1);
      window.location.replace("/dashboard");
    }
    else{
      responseDiv.innerHTML = `<br/><br/><label style="color:red">${rdata[1]}</label>`;
    }
  }

  render() {
    return (
      <div id="root">
        <div id="popup" onClick={this.closeSignin}>
          <div className="popupWindow">
            <div id="popupHeader">Login</div>
            <div id="signIn">
              <label className="usernameLabel">Username:</label>
              <input type="text" className="username" />
              <label className="passwordLabel">Password:</label>
              <input type="password" className="password" />
              <div className="forgotPassword">
                Forgot <label onClick={this.forgotPassword}>Password?</label>
              </div>
              <button className="signinButton" onClick={this.signin}>Sign In</button>
              <div className="div1" id="responseDiv"></div>
              <div className="div2">
                Don't have an account?{" "}
                <label onClick={this.showSignup}>SIGN UP NOW</label>
              </div>
            </div>
            <div id="signup">
              <label>Full Name:</label>
              <input type="text" id="fullname" />
              <label>Email:</label>
              <input type="email" id="email" />
              <label>Select Role:</label>
              <select id="role">
                <option value></option>
                <option value="1">Admin</option>
                <option value="2">Employer</option>
                <option value="3">Job Seeker</option>
              </select>
              <br />
              <label>Password:</label>
              <input type="password" id="signuppassword" />
              <label>Confirm Password:</label>
              <input type="password" id="confirmpassword" />
              <button className="signinButton" onClick={this.userRegistration}>
                Register Now
              </button>
              <div>
                Already have an account?{" "}
                <span onClick={this.showSignin}>SIGN IN</span>
              </div>
            </div>
            <div className="div1"></div>
          </div>
        </div>

        <div id="header">
          <img id="logo" src="./images/logo1.png" alt="npo" />
          <img
            id="signinIcon"
            src="./images/user.png"
            alt="sign"
            onClick={this.showSignin}
          />
          <label id="signinText" onClick={this.showSignin}>
            SignIn
          </label>
        </div>

        <div id="content">
          <div id="text1">INDIA's #1 JOB PORTAL - KLJobPortal</div>
          <div id="text2">Your Job Search Ends Here</div>
          <div id="text3">Discover career opportunities</div>
          <div id="searchBar">
            <input type="text" id="searchText" placeholder="Search by Skill" />
            <input type="text" id="searchLocation" placeholder="Job Location" />
            <button id="searchButton">Search Job</button>
          </div>
        </div>

        <div id="footer">
          <label id="copyrightText">
            Copyright &copy; B. Shyamsundar - K L University. All Rights
            Reserved
          </label>
          <img
            id="socialmediaIcon"
            src="./images/facebook.png"
            alt="facebook"
          />
          <img
            id="socialmediaIcon"
            src="./images/linkedin.png"
            alt="linkedin"
          />
          <img id="socialmediaIcon" src="./images/twitter.png" alt="twitter" />
        </div>
      </div>
    );
  }
}

export default ProjectHomePage;
