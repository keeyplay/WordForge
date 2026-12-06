const users5000 = document.getElementById('users5000');

async function users5000Animation() {
    time_repeat = 0.001;

    for(let i = 0; i <= 5000; i += 10){
        if(i >= 4000) time_repeat = 5;
        if(i >= 4500) time_repeat = 50;
        if(i >= 4900) time_repeat = 200;

        users5000.innerText = i + "+";
        await new Promise(resolve => setTimeout(resolve, time_repeat));
    }
}

users5000Animation()