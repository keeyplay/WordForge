const users5000 = document.getElementById('users5000');

async function users5000Animation() {
    time_repeat = 0.000000000000000001;

    for(let i = 0; i <= 5000; i += 10){
        users5000.innerText = i;
        await new Promise(resolve => setTimeout(resolve, time_repeat));
        time_repeat *= 1.1;
    }
    users5000.innerText = 5000 + "+";
}

users5000Animation()