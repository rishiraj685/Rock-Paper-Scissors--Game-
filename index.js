let score = JSON.parse(localStorage.getItem('score')) || {
        wins:0,
        losses:0,
        ties:0
      };
      
      updateScoreElem();
      
     /* 
      if(!score){
        score ={
          wins:0,
          losses:0,
          ties:0
        };
      };*/
      
      
      /*{
        wins:0,
        losses:0,
        ties:0
      };*/

     /*console.log(JSON.parse(localStorage.getItem('score'))) ;*/

      function playGame(playerMove){
        const computerMove=pickComputerMove();
        
        let result ='';

        if(playerMove === 'scissors'){
          if(computerMove === 'rock'){
          
          result='You loose.';
          

        }
        else if(computerMove === 'paper'){
          result='You win';
        }
        else if(computerMove === 'scissors'){
          
          result='Tie';
        }
        
        }
        else if(playerMove==='rock'){

          if(computerMove === 'rock'){
          result='Tie';
          
          

        }
        else if(computerMove === 'paper'){
          
          result='You loose.';
        }
        else if(computerMove === 'scissors'){
          result='You win';
          
        }
        
        }
        else if(playerMove==='paper'){
          if(computerMove === 'rock'){
          
            result='You win';
          

          }
          else if(computerMove === 'paper'){
            result='Tie';
            
          }
          else if(computerMove === 'scissors'){
            result='You loose.';
            
          }
        
        }
        if(result === 'You win'){
          score.wins+=1;
        }
        else if(result === 'Tie'){
          score.ties+=1;
        }
        else if(result === 'You loose.'){
          score.losses+=1;
        }

        localStorage.setItem('score',JSON.stringify(score));

       updateScoreElem();

       document.querySelector('.js-result').innerHTML=`${result}`;
       document.querySelector('.js-moves').innerHTML = ` You
      <img class="move-icon" src="images/${playerMove}.png" alt="">
      <img class="move-icon" src="images/${computerMove}.png" alt="">
      Computer`;
      
        
        /*alert(`You picked ${playerMove}. Computer picked ${computerMove}. ${result}\n wins:${score.wins} , losses:${score.losses}, Ties:${score.ties}`);*/
        
      }

      function updateScoreElem(){
        document.querySelector('.js-score').innerHTML = `wins:${score.  wins} , losses:${score.losses}, Ties:${score.ties}`;
      }
      
        
      
      function pickComputerMove(){

        let randomNumber = Math.random();
        let computerMove='';
        
        if(randomNumber >= 0 && randomNumber<1/3){
          computerMove='rock';
          
        }
        else if(randomNumber>=1/3 && randomNumber<2/3){
          computerMove='paper';
        }
        else if(randomNumber>=2/3 && randomNumber<1){
          computerMove='scissors';
        }

        return computerMove;
    
      }