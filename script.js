
function scrollToJobs(){
document.getElementById('jobs').scrollIntoView({behavior:'smooth'});
}

function openApply(job){
document.getElementById('popup').style.display='flex';
document.getElementById('jobTitle').innerText='Apply for ' + job;
}

function closeApply(){
document.getElementById('popup').style.display='none';
}

function submitApplication(){
alert('Application Submitted Successfully!');
}
