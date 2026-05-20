const switches = document.querySelectorAll('.switch');
const good = switches[0];
const cheap = switches[1];
const fast = switches [2];
switches.forEach(item => {
    item.addEventListener('click', function() {
        item.classList.toggle('active');
        if (
            good.classList.contains('active')
            &&cheap.classList.contains('active')
            &&fast.classList.contains('active')
            ){
            if(item===good){
                cheap.classList.remove('active');
            }
            else if(item===cheap){
                fast.classList.remove('active');
            }
            else{
                good.classList.remove('active');
            }
        }
    });
});