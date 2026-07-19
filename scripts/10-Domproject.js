function handleCostkeydown (event) {
        console.log(event.key);
    if (event.key === 'Enter') {
      calculatetotalcost ();
      }}

      function calculatetotalcost () {
        const inputElement = document.querySelector('.js-cost');
        let cost =  Number(inputElement.value);


        if (cost <= 40) {
          cost = cost + 10;
        }
        document.querySelector('.js-totalcost')
         .innerHTML = `$${cost}`;

      }

      function subscribe() {
            const buttonElement = document.querySelector('.js-subscribe-button');

        if (buttonElement.innerText === 'Subscribe' ) {
          buttonElement.innerHTML = 'Subscribed';
          buttonElement.classList.add('is-subscribed');
        } else {
          buttonElement.innerHTML = 'subscribe';
          buttonElement.classList.remove('is-subscribed');
        }
      }