function login(){
	let user=document.getElementById("username").value;
	let pass=document.getElementById("password").value;
	if(user=="student"&&pass=="12345"){
		document.getElementById("message").innerHTML="Login successful!Welcome student";
		document.getElementById("message").style.color="dark green";
	}
	else{
		document.getElementById("message").innerHTML="Login error! Plese Enter username OR Password.";
		document.getElementById("message").style.color="red";
	}
		return false;
}