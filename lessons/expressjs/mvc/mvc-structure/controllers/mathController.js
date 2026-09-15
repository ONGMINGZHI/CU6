const addAllNumbers = (req, res) => {
    let total = 0
    const allNumbers = req.body
    allNumbers.map((number) => {
        total += Number(number)
    })
    res.send({status:"success",total:total})
}

exports.addAllNumbers = addAllNumbers


const multiplyAllNumbers = (req, res) => {
    let total = 1
    const allNumbers = req.body
    allNumbers.map((number) => {
        total *= Number(number)
    })
    res.send({status:"success",product:total})
}

exports.multiplyAllNumbers = multiplyAllNumbers