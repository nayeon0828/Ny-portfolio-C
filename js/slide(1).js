$(document).ready(function(){

    
    //$("div#imgWrap>div#allPage>ul#content").css("width",288*$("div#imgWrap>div#allPage>ul#content>li").length);
    $("div#imgWrap>div#allPage>ul#content>li:last").prependTo("div#imgWrap>div#allPage>ul#content");
    $("div#imgWrap>div#allPage>ul#content").css("margin-left","-360px");

    $("div#leftP").click(function(){
        //$("div#leftP, div#rightP").hide();
        $("div#imgWrap>div#allPage>ul#content").animate({
            marginLeft : "+=360px"
        },"slow",function(){
        $("div#imgWrap>div#allPage>ul#content>li:last").prependTo("div#imgWrap>div#allPage>ul#content");
        $("div#imgWrap>div#allPage>ul#content").css("margin-left","-360px");
        //$("div#leftP, div#rightP").show();
        })
    })
    $("div#rightP").click(function(){
        //$("div#leftP, div#rightP").hide();
        $("div#imgWrap>div#allPage>ul#content").animate({
            marginLeft : "-=360px"
        },"slow",function(){
        $("div#imgWrap>div#allPage>ul#content>li:first").appendTo("div#imgWrap>div#allPage>ul#content");
        $("div#imgWrap>div#allPage>ul#content").css("margin-left","-360px");
        //$("div#leftP, div#rightP").show();
        })
    })
})