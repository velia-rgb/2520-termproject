import express from "express";
import passport from "../middleware/passport";
const router = express.Router();
const devMdoe = process.env.MODE === "dev";

//Production mode
// router.get("/login", async (req, res) => {
//   res.render("login");
// });

//DEv mode
router.get("/login", async (req, res) => {
  res.render("login", { devMode });
})

router.post(
  "/login",
  passport.authenticate("local", {
    successRedirect: "/posts",
    failureRedirect: "/auth/login",
  })
);

router.get("/logout", (req, res, next) => {
  req.logout(function (err) {
    if (err) {
      return next(err);
    }
  });
  res.redirect("/");
});

export default router;
