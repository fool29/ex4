angular.module("myapp").directive("clickCount", function () {
    return {
        restrict: "A",
        link: function ($scope, element) {
            let count = 0;
            element.on("click", function () {
                count++;
                element.text("Clicked " + count + " times");
            });
        }
    };
});