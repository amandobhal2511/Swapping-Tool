const input1 = document.querySelector('#number1');
const input2 = document.querySelector('#number2');
const button = document.querySelector('button');

button.addEventListener( 'click' , function(e){
    e.preventDefault();
    if(input1.value == "" && input2.value == "" )
        alert('Please fill valid values for both numbers');
    else if( input1.value == "" )
        alert('Please fill a valid value for the 1st no');
    else if( input2.value == "" )
        alert('Please fill a valid value for 2nd no');
    else{
        let temp = input1.value;
        input1.value = input2.value;
        input2.value = temp;
        input1.innerHTML = 'input1.value';
        input2.innerHTML = 'input2.value';
    }
})