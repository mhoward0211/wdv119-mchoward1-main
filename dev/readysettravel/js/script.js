//Menu Dropdown

function myFunction() {
    document.getElementById("myDropdown").classList.toggle("show");
}

window.onclick = function(event){
    if(!event.target.matches(".dropbtn")){
        var dropdowns = document.getElementsByClassName("dropdownContent");
        var i;
        for (i = 0; i < dropdowns.length; i++){
            var openDropdown = dropdowns[i];
            if (openDropdown.classList.contains("show")){
                openDropdown.classList.remove("show");
            }
        }
    }
}

//Background Image Cycle

function randomBackground(){
    var images = [
        "/Users/michaelhoward/Desktop/WDV119/wdv119-mchoward1/dev/readysettravel/img/hero-bg.jpg", 
        "/Users/michaelhoward/Desktop/WDV119/wdv119-mchoward1/dev/readysettravel/imgAbout/About_BG.jpg", 
        "/Users/michaelhoward/Desktop/WDV119/wdv119-mchoward1/dev/readysettravel/imgBlog/blog_BG.jpg", 
        "/Users/michaelhoward/Desktop/WDV119/wdv119-mchoward1/dev/readysettravel/imgDestinations/destination_BG.jpg", 
        "/Users/michaelhoward/Desktop/WDV119/wdv119-mchoward1/dev/readysettravel/imgTours/tour_BG.jpg"];
    var size = images.length;
    var x = Math.floor(size * Math.random(5));
    console.log(x);
    var element = document.getElementsByClassName('headerBackground');
    console.log(element);
    element[0].style["background-image"] = "url("+ images[x] + ")";
}
document.addEventListener("DOMContentLoaded", randomBackground);




