export default function LoginForm(){
    return(
        <>
        <form id="login-form" method="post">
            <div className="form-group">
                <label for="login-email">University Email</label>
                <input type="email" id="login-email" name="email" required 
                pattern=".+@nust\.edu\.pk$" placeholder="student@nust.edu.pk" />
            </div>

            <div className="form-group">
                <label for="login-password">Password</label>
                <input type="text" id="login-password" name="password" required
                    minlength="6" placeholder="Enter your password" />
            </div>

            <button type="submit" id="login-submit-btn">Sign In</button>
        </form>
        </>
    );


}