const express = require('express')
const app = express()
const fs = require('fs')
const { buffer } = require('stream/consumers')

//write File
// app.get('/write-file', (req, res) => {
//     fs.writeFile('./public/output.txt', ' this is a text message', (err) => {
//         if (err) {
//             return res.status(500).send('Faild to delete')
//         }
//         res.send('File Written successfully')
//     })
// })


//read file
// app.get('/read-file', (req, res) => {
//     fs.readFile('./public/output.txt', (err, data) => {
//         if (err) {
//             res.send(500).send('file not found')
//         }
//         res.setHeader('Content-Type', 'text/plain')
//         res.send(data)
//     })
// })

//append file
// app.get('/append-file', (req, res) => {
//     fs.appendFile('./public/output.txt', '\nNew File appended', (err) => {
//         if (err) {
//             res.send('file not appended')
//         }
//         res.send('success ful appedned')
//     })
// })

//delete File
app.get('/delete-file', (req, res) => {
    fs.unlink('./public/output.txt', (err) => {
        res.status(400).send('not delete not found')
    })
    res.send('file delete successfully')
})


//read folder
app.get('/read-folder', (req, res) => {
    fs.readdir('./public', (err, files) => {
        if (err) {
            console.log('error not found');
        }
        // console.log(files);

        //next line
        files.forEach((file) => {
            console.log(file);
        })
        res.send('I am sending in console')

    })
})

app.get('/rename-file', (req, res) => {
    fs.rename('./public/File.txt', './public/Files.txt', (err) => {
        if (err) {
            res.send('rename file not success')
        }
        res.send('rename file succewsfully')
    })
})


//stream data
app.get('/stream-text', (req, res) => {
    const fileStream = fs.createReadStream('./public/File.txt')
    fileStream.on('open', () => {
        fileStream.pipe(res)
    })

    fileStream.on('error', () => {
        res.status(500).send('error not file found')
    })
})

//create folder
app.get('/create-folder', (req, res) => {
    fs.mkdir('./public/newFolder', (err) => {
        if (err) {
            res.send('file not created')
        }
        res.send('create folder')
    })
})

app.get('/rename-folder', (req, res) => [
    fs.rename('./public/newFolder', './public/renamefolder', (err) => {
        if (err) {
            res.send('rename not folder')
        }
        res.send('renam successfully')
    })
])

//delete directry or folder
app.get('/delete-folder', (req, res) => {
    fs.rmdir('./public/newFolders', (err) => {
        if (err) {
            return res.send('not delete folder')
        }
        res.send('delete successfully')
    })
})

//read pdf
app.get('/read-pdf', (req, res) => {
    fs.readFile('./public/ADCA.pdf', (err, data) => {
        if (err) {
            return res.send('not found pdf', err)
        }
        res.setHeader('Content-Type', 'application/pdf')
        res.send(data)
    })
})

//read json
app.get('/read-json', (req, res) => {
    fs.readFile('./public/data.json', (err, data) => {
        if (err) {
            return res.send('not found json data', err)
        }
        res.setHeader('Content-Type', 'application/json')
        res.send(data)
    })
})

//write json
app.get('/write-json', (req, res) => {
    const filepath = './public/data.json'
    const data = { "name": "digvijay", "email": "kumar@gmail.com" }
    fs.writeFile(filepath, JSON.stringify(data), (err) => {
        if (err) {
            return res.status(500).send('error not write json write')
        }
        res.send('successfull writen')
    })
})


//read file
app.get('/read-image', (req, res) => {
    fs.readFile('./public/imgs.jpg', (err, data) => {
        if (err) {
            return res.status(500).send('image not found')
        }
        res.setHeader('Content-Type', 'image/jpeg')
        res.send(data)
    })
})

//video read
app.get('/read-video', (req, res) => {
    fs.readFile('./public/video.mp4', (err, data) => {
        if (err) {
            return res.status(500).send('video not found', err)
        }
        res.setHeader('Content-Type', 'video/mp4')
        res.send(data)
    })
})

//getinhg file information
app.get('/file-info', (req, res) => {
    fs.stat('./public/video.mp4', (err, stats) => {
        if (err) {
            return res.status(500).send('info not found', err)
        }
        res.send(stats.size)
        // res.send(stats)
    })
})

//access and exist file
app.get('/file-exists', (req, res) => {
    fs.access('./public/video.mp4', (err) => {
        if (err) {
            return res.status(500).send('file not exist', err)
        }
        res.send('file exists')
        // res.send(stats)
    })
})








app.listen(3000, () => {
    console.log('listen on 3000');

})