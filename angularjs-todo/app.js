var app = angular.module("todoApp", []);

/* ================= LOGIN ================= */
app.controller("LoginController", function($scope) {

    $scope.login = function() {
        if ($scope.username === "sri" && $scope.password === "4444") {
            localStorage.setItem("isLoggedIn", "true");
            window.location.href = "todo.html";
        } else {
            $scope.error = "Invalid credentials!";
        }
    };

});

/* ================= TODO ================= */
app.controller("TodoController", function($scope, $interval) {

    if (localStorage.getItem("isLoggedIn") !== "true") {
        window.location.href = "login.html";
    }

    $scope.darkMode = false;
    $scope.toggleDark = function() {
        $scope.darkMode = !$scope.darkMode;
    };

    let savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

    $scope.tasks = savedTasks.map(task => ({
        title: task.title,
        date: new Date(task.date),
        category: task.category || "Work",
        completed: task.completed || false,
        editing: false
    }));

    $scope.filterType = "all";

    $scope.addTask = function() {
        if ($scope.newTask && $scope.newDate) {
            $scope.tasks.push({
                title: $scope.newTask,
                date: new Date($scope.newDate),
                category: $scope.newCategory || "Work",
                completed: false,
                editing: false
            });

            $scope.newTask = "";
            $scope.newDate = "";
            $scope.newCategory = "";

            $scope.saveTasks();
        }
    };

    $scope.deleteTask = function(index) {
        $scope.tasks.splice(index, 1);
        $scope.saveTasks();
    };

    $scope.saveTasks = function() {
        localStorage.setItem("tasks", JSON.stringify($scope.tasks));
    };

    $scope.taskFilter = function(task) {
        if ($scope.filterType === "active") return !task.completed;
        if ($scope.filterType === "completed") return task.completed;
        return true;
    };

    $scope.completedCount = function() {
        return $scope.tasks.filter(t => t.completed).length;
    };

    $scope.progress = function() {
        if ($scope.tasks.length === 0) return 0;
        let completed = $scope.completedCount();
        return (completed / $scope.tasks.length) * 100;
    };

    $scope.isOverdue = function(task) {
        if (task.completed) return false;
        let today = new Date();
        today.setHours(0,0,0,0);
        let taskDate = new Date(task.date);
        taskDate.setHours(0,0,0,0);
        return taskDate < today;
    };

    $interval(function() {
        $scope.tasks.forEach(task => {
            if ($scope.isOverdue(task)) {
                alert("⚠ Reminder: Task '" + task.title + "' is overdue!");
            }
        });
    }, 60000);

    $scope.logout = function() {
        localStorage.removeItem("isLoggedIn");
        window.location.href = "login.html";
        /* ================= PARTICLE ANIMATION ================= */

window.onload = function() {

    const canvas = document.getElementById("particleCanvas");
    if (!canvas) return; // safety check

    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particlesArray = [];

    window.addEventListener("resize", function() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = (Math.random() - 0.5) * 0.4;
            this.speedY = (Math.random() - 0.5) * 0.4;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(255,255,255,0.7)";
            ctx.shadowBlur = 12;
            ctx.shadowColor = "white";
            ctx.fill();
        }
    }

    function init() {
        particlesArray = [];
        for (let i = 0; i < 90; i++) {
            particlesArray.push(new Particle());
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particlesArray.forEach(p => {
            p.update();
            p.draw();
        });

        requestAnimationFrame(animate);
    }

    init();
    animate();
};

    };

});
