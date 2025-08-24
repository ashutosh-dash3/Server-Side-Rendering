const UserModel = require('../Models/UserModel');
const crypt = require('bcryptjs')

exports.register = async (req, res) => {
    const body = req.body;
    if (!body || !body.name || !body.email || !body.password || !body.age || !body.phone || !body.gender || !body.role) {
        return res.json({ 'message': 'All Fields are Required' });
    } else {
        let hashpassword = await crypt.hashSync(body.password, 10)
        const user = await UserModel.create({
            name: body.name,
            email: body.email,
            password: hashpassword,
            age: body.age,
            phone: body.phone,
            gender: body.gender,
            role: body.role
        });
        if (user) {
            return res.redirect('/');

        } else {
            return res.redirect('/register');
        }
    }
}

exports.login = async (req, res) => {
    const { email, password } = req.body;
    const user = await UserModel.findOne({ email: email });
    if (user) {
        const match = await crypt.compareSync(password, user.password);
        if (match) {
            req.session.user=user;
            if (user.role == 'admin') {
                if(req.session.user){
                   return res.redirect('/admin') 
                }
            
            } else {
                return res.redirect('/user')
            }
        } else {
            return res.redirect('/')
        }

    } else {
        return res.redirect('/');
    }
}
exports.delete = async (req, res) => {
    const id = req.params.id;
    await UserModel.findByIdAndDelete(id);
    return res.redirect('/admin');
}
exports.edit = async (req, res) => {
    const id = req.params.id;
    const user= await UserModel.findById(id);
    return res.render ('edit', { user: user });
}
exports.update = async (req, res) => {
    const { id, name, email, age, phone, gender } = req.body;
    await UserModel.findByIdAndUpdate(id, {
        name: name,
        email: email,
        age: age,
        phone: phone,
        gender: gender
    });
    return res.redirect('/admin');
}