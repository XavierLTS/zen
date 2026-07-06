function calculateBMI(){
    const height = parseFloat(document.getElementById('height').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const bmiField = document.getElementById('bmi');

    if(!height || !weight || height <= 0 || weight <= 0){
        bmiField.value = "Please enter vaild height and weight.";
        return;
    }

    const bmi = weight / ((height / 100) ** 2);
    bmiField.value = bmi.toFixed(2)
}