function isAuthenticated(req,res,next){
    if(req.session.user){
        next()
    }else{
        return res.redirect('/')
    }
}
module.exports=isAuthenticated;