jQuery.fn.display=function(){
    return this.each(function(){
        alert($(this).text("element name:"+$(this).prop("tagName")))
    })
}