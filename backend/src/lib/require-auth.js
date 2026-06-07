import { auth } from "./auth.js";

export async function requireAuth(req, res, next) {
  try {
    const session = await auth.api.getSession({ headers: req.headers });

    if (!session?.user?.id) {
      return res.status(401).json({ message: "User Not Logged In" });
    }

    req.user = session?.user;
    req.session = session;

    return next();
  } catch (error) {
    console.log(error);
    return res.status(401).json({ message: "UnAuthorized" });
  }
}
