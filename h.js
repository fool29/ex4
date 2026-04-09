angular.module("myapp").directive("highlight", function () {
    return {
        restrict: "A",
        link: function ($scope, element) {
            element.on("mouseenter", function () {
                element.css("background-color", "yellow");
            });
            element.on("mouseleave", function () {
                element.css("background-color", "red");
            });
        }
    };
});