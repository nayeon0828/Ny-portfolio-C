$(document).ready(function(){
    $("div#allpage").css("width",1030*$("div#allpage ul").length);
    $("div#allpage ul:last").prependTo("div#allpage");
    $("div#allpage").css("margin-left","-1030px");

    $("div#all>div#prev").click(function(){
        $("div#all>div#prev, div#all>div#next").hide();
        $("div#allpage").animate({
            marginLeft : "+=1030px"
        },"slow",function(){
            $("#allpage ul:last").prependTo("#allpage");
            $("#allpage").css("margin-left","-1030px" );
            $("#prev, #next").show();
        })
    })
    $("div#all>div#next").click(function(){
        $("div#all>div#prev, div#all>div#next").hide();
        $("div#allpage").animate({
            marginLeft : "-=1030px"
        },"slow",function(){
            $("#allpage ul:first").appendTo("#allpage");
            $("#allpage").css("margin-left","-1030px" );
            $("#prev, #next").show();
        })
    })
})