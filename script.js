document.getElementById('passportForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const formData = new FormData(this);
    const data = {};
    formData.forEach((value, key) => {
        data[key] = value;
    });
    console.log('Form Data Submitted:', data);
    alert('Your passport application has been submitted successfully!');
    this.reset();
});