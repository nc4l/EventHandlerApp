document.getElementById('myButton').addEventListener('mouseover', function() { //Research the mouseover event and replace it within the .addEventListener method
    image = document.createElement('img');
    image.src = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIXMqZgwmK23J-jsnT15-tNy6rUDySsWxjsQ&s'; //change the image to something else 
    document.body.appendChild(image);
});