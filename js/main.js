//Action for submit
document.getElementById('myForm').addEventListener('submit',addbookmarks)
result=document.getElementById('bookmarksResults')

function addbookmarks(e){
    e.preventDefault()
    let sitename=document.getElementById('siteName').value
    let url=document.getElementById('siteUrl').value
    
    let bookmark={
        name:sitename,
        url:url
    }


    if(localStorage.getItem('bookmarks')===null){
        var bookmarks=[]
        bookmarks.push(bookmark)

        localStorage.setItem('bookmarks',JSON.stringify(bookmarks))

    }
    else{
        var bookmarks = JSON.parse(localStorage.getItem('bookmarks'));
        bookmarks.push(bookmark)
        localStorage.setItem('bookmarks',JSON.stringify(bookmarks))
    
    
    

        

    }
    document.getElementById('myForm').reset();
    fetchBookmarks();
    

}

function deleteBookmark(url) {

  var bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];

  for (var i = 0; i < bookmarks.length; i++) {
    if (bookmarks[i].url === url) {
      bookmarks.splice(i, 1);
      break; // stop loop after deleting
    }
  }

  localStorage.setItem('bookmarks', JSON.stringify(bookmarks));

  fetchBookmarks();
}


function fetchBookmarks(){
    var bookmarks = JSON.parse(localStorage.getItem('bookmarks'));
    result.innerHTML = "";
    for (let i = 0; i < bookmarks.length; i++){
       let name = bookmarks[i].name;
       let url = bookmarks[i].url;
       console.log(url)
        result.innerHTML += `
    <div class="bookmark-card">
        <span class="bookmark-name">${name}</span>
        <a href="${url}" target="_blank" class="btn btn-success btn-sm">Visit</a>
         <button onclick="deleteBookmark('${url}')" 
                    class="btn btn-danger btn-sm">
                Delete
            </button>
    </div>
`;
    }
}