 export const checkCredentials = (req, res, next) => {
    const { email, password } = req.body;
  
    if (!email || !password) {
      return res.status(400).json({
        ok: false,
        message: "Debes enviar email y password",
      });
    }
  
    next();
  };
  