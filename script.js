const getImage = async () => {
    try {
        document.querySelector('.mask').style.display = 'flex';
                
        let response = await fetch('https://dog.ceo/api/breeds/image/random/50');
        
        if (!response.ok) {
            throw new Error('При получении картинок возникла ошибка');            
        }
        let data = await response.json();

        const content = document.querySelector('.main__content');
                
        let div_images = document.querySelectorAll('.main__div-img');
        div_images.forEach(div_image =>{
            content.removeChild(div_image);
        })        

        data.message.forEach(element => {
            let div_img = document.createElement('div');
            div_img.className = 'main__div-img';
            content.appendChild(div_img);
            
            let img = document.createElement('img');
            img.className = 'main__img';
            img.src = element;        
            
            div_img.appendChild(img);            
        });             
    } catch(err) {
        console.log('Произошла ошибка: ' + err.message);
    } finally {
        document.querySelector('.mask').style.display = 'none';    
    }        
}

const button = document.querySelector('.header__button');
button.addEventListener('click', getImage);






