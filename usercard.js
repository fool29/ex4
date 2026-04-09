angular.module("myapp").directive("usercard", function () {
    return {
        restrict: "E",
        template: "<div style='border:1px solid black; padding:10px; margin:10px;'> \
                    <h4>User Card</h4> \
                    <p>Name: {{name}}</p> \
                    <p>Email: {{email}}</p> \
                   </div>",
        scope: {},
        controller: function ($scope) {
            $scope.name = "Satyakiran";
            $scope.email = "Satyakiran29@gmail.com";
        }
    };
});