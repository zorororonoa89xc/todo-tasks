var mongoose = require("mongoose");
var express = require("express");
var router = express.Router();
var TaskModel = require('./task_schema');

let environment = null;

if (!process.env.ON_HEROKU) {
    console.log("Cargando variables de entorno desde archivo");
    const env = require('node-env-file');
    env(__dirname + '/.env');
}

environment = {
    DBMONGOUSER: process.env.DBMONGOUSER,
    DBMONGOPASS: process.env.DBMONGOPASS,
    DBMONGOSERV: process.env.DBMONGOSERV,
    DBMONGO: process.env.DBMONGO,
};

var query = 'mongodb+srv://' +
    environment.DBMONGOUSER + ':' +
    environment.DBMONGOPASS + '@' +
    environment.DBMONGOSERV + '/' +
    environment.DBMONGO +
    '?retryWrites=true&w=majority';

mongoose.Promise = global.Promise;

mongoose.connect(query)
    .then(() => {
        console.log('Conexión a la base de datos exitosa');
    })
    .catch((err) => {
        console.error('Error al conectar a la base de datos', err);
    });

/* CREATE */
router.post('/create-task', function (req, res) {

    let task = {
        TaskId: req.body.TaskId,
        Name: req.body.Name,
        Deadline: req.body.Deadline
    }

    var newTask = new TaskModel(task);

    newTask.save()
        .then(data => {
            res.status(200).send("OK\n");
        })
        .catch(err => {
            console.log(err);
            res.status(500).send("Internal error\n");
        });
});

/* READ */
router.get('/all-tasks', function (req, res) {
    TaskModel.find()
        .then(data => {
            res.status(200).send(data);
        })
        .catch(err => {
            console.log(err);
            res.status(500).send("Internal error\n");
        });
});

/* UPDATE */
router.post('/update-task', function (req, res) {
    TaskModel.updateOne(
        { TaskId: req.body.TaskId },
        {
            Name: req.body.Name,
            Deadline: req.body.Deadline
        }
    )
        .then(data => {
            res.status(200).send("OK\n");
        })
        .catch(err => {
            console.log(err);
            res.status(500).send("Internal error\n");
        });
});

/* DELETE */
router.delete('/delete-task', function (req, res) {
    TaskModel.deleteOne({ TaskId: req.body.TaskId })
        .then(data => {
            res.status(200).send("OK\n");
        })
        .catch(err => {
            console.log(err);
            res.status(500).send("Internal error\n");
        });
});

module.exports = router;