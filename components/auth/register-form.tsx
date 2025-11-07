import Input from "../common/input";

const RegisterForm = () => {
  return (
    <form className="space-y-4">
      <Input
        placeholder="John Doe"
        id="name"
        name="name"
        label="Name"
        optional
        autoFocus
      />
      <Input
        placeholder="john@example.com"
        id="email"
        name="email"
        label="Email"
      />
      <Input
        type="password"
        placeholder="********"
        id="password"
        name="password"
        label="Password"
      />
      <Input
        type="password"
        placeholder="********"
        id="confirm-password"
        name="password"
        label="Confirm Password"
      />
      <button
        className="text-center font-semibold bg-foreground text-background w-full block p-3 rounded-xl mt-6 hover:bg-foreground/80 hover:text-background/80"
        type="submit"
      >
        Create Account
      </button>
    </form>
  );
};

export default RegisterForm;
