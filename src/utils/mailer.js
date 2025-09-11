import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "matiaspekarek@gmail.com", 
    pass: "gehv zhkv jxsp idka"           
  }
});

export const enviarEmailRecuperacion = async (email, link) => {
  await transporter.sendMail({
    from: "Ecommerce App",
    to: email,
    subject: "Recuperación de contraseña",
    html: `<p>Haz clic en el siguiente enlace para restablecer tu contraseña:</p>
           <a href="${link}">Restablecer contraseña</a>
           <p>Este enlace expirará en 1 hora.</p>`
  });
};