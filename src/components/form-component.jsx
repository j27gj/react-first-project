export default function FormComponent() {
    function formSubmit(formData){
      const email = formData.get('email');
      const password = formData.get('password');
      console.log(`Email: ${email}, Password: ${password}`, formData);
    }
    return (
        <div >
            <form action={formSubmit}>
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email" />
                <label htmlFor="password">Password:</label>
                <input type="password" id="password" name="password" />
                <button type="submit">Submit</button>
            </form>
        </div>

    )
}