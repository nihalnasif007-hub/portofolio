function bb() {
    let ll = new Date;
    document.getElementById("time").innerHTML = ll.toLocaleString();
}
bb();
setInterval(bb, 1000);



form.addEventListener('submit', event => {
    if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
        form.classList.add('was-validated')
    } else alert("submited")


}, false)