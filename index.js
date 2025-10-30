var voice = new Audio("./assets/voice.mp3");
var press = new Audio("./assets/click.mp3");

let player = document.querySelector(".playerOption img");
let computer = document.querySelector(".computerOption img");
let option = document.querySelectorAll("button");




option.forEach(option => {
    option.addEventListener('click', () => {
        press.play();
        voice.play();
        let left = document.querySelector('.playerOption');
        let right = document.querySelector('.computerOption');

        left.classList.add('left-animate');
        right.classList.add('right-animate');

        setTimeout(() => {
            left.classList.remove('left-animate');
            right.classList.remove('right-animate');

            let playerChoice = option.innerHTML;
            player.src = './assets/' +playerChoice +'.webp';

            let ranChoice = ['STONE','PAPER','SCISSOR'];
            let computerChoice = ranChoice[Math.floor(Math.random()*2)];
            computer.src = './assets/COMPUTER-' + computerChoice +'.webp';

            showResult(playerChoice,computerChoice);
        },1400)

    })
});


showResult = (playerChoice,computerChoice) =>{

    let winPoint = document.querySelector('#win');
    let losePoint = document.querySelector('#lose');
    let drawPoint = document.querySelector('#draw');

    let wpoint = parseInt(winPoint.innerHTML);
    let lpoint = parseInt(losePoint.innerHTML);
    let dpoint = parseInt(drawPoint.innerHTML);

    if (playerChoice === computerChoice){
        drawPoint.innerHTML = dpoint + 1;
        // console.log('draw');
    }
    else if (playerChoice === 'PAPER' && computerChoice === 'STONE'){
        winPoint.innerHTML = wpoint + 1;
    }
    else if (playerChoice === 'SCISSOR' && computerChoice === 'PAPER'){
        winPoint.innerHTML = wpoint + 1;
    }
    else if (playerChoice === 'STONE' && computerChoice === 'SCISSOR'){
        winPoint.innerHTML = wpoint + 1;
    }
    else if (playerChoice === 'STONE' && computerChoice === 'PAPER'){
        losePoint.innerHTML = lpoint + 1;
    }
    else if (playerChoice === 'PAPER' && computerChoice === 'SCISSOR'){
        losePoint.innerHTML = lpoint + 1;
    }
    else if (playerChoice === 'SCISSOR' && computerChoice === 'STONE'){
        losePoint.innerHTML = lpoint + 1;
    }
    

}
