const { userSchema } = require("../validation/userSchema");
const { taskSchema, patchTaskSchema } = require("../validation/taskSchema");

describe("user object validation tests", () => {
  it("1. doesn't permit a trivial password", () => {
    const { error } = userSchema.validate(
      { name: "Bob", email: "bob@sample.com", password: "password" },
      { abortEarly: false },
    );
    expect(
      error.details.find((detail) => detail.context.key == "password"),
    ).toBeDefined();
  });

  it("2. requires an email", () => {
    const { error } = userSchema.validate(
      { name: "Bob", password: "Pa$$word20" },
      { abortEarly: false },
    );
    expect(
      error.details.find((detail) => detail.context.key == "email"),
    ).toBeDefined();
  });

  it("3. rejects an invalid email", () => {
    const { error } = userSchema.validate(
      { name: "Bob", email: "invalid-email", password: "Pa$$word20" },
      { abortEarly: false },
    );
    expect(
      error.details.find((detail) => detail.context.key == "email"),
    ).toBeDefined();
  });

  it("4. requires a password", () => {
    const { error } = userSchema.validate(
      { name: "Bob", email: "bob@sample.com" },
      { abortEarly: false },
    );
    expect(
      error.details.find((detail) => detail.context.key == "password"),
    ).toBeDefined();
  });

  it("5. requires a name", () => {
    const { error } = userSchema.validate(
      { email: "bob@sample.com", password: "Pa$$word20" },
      { abortEarly: false },
    );
    expect(
      error.details.find((detail) => detail.context.key == "name"),
    ).toBeDefined();
  });

  it("6. requires a name between 3 and 30 characters", () => {
    const shortName = userSchema.validate({
      name: "Bo",
      email: "bob@sample.com",
      password: "Pa$$word20",
    });

    const longName = userSchema.validate({
      name: "A".repeat(31),
      email: "bob@sample.com",
      password: "Pa$$word20",
    });

    expect([
      shortName.error?.details[0].context.key,
      longName.error?.details[0].context.key,
    ]).toEqual(["name", "name"]);
  });

  it("7. accepts a valid user object", () => {
    const { error } = userSchema.validate({
      name: "Bob",
      email: "bob@sample.com",
      password: "Pa$$word20",
    });
    expect(error).toBeFalsy();
  });
});

describe("task object validation tests", () => {
  it("8. requires a title", () => {
    const { error } = taskSchema.validate(
      { isCompleted: false },
      { abortEarly: false },
    );
    expect(
      error.details.find((detail) => detail.context.key == "title"),
    ).toBeDefined();
  });

  it("9. rejects an invalid isCompleted value", () => {
    const { error } = taskSchema.validate(
      { title: "first task", isCompleted: "invalid" },
      { abortEarly: false },
    );
    expect(
      error.details.find((detail) => detail.context.key == "isCompleted"),
    ).toBeDefined();
  });

  it("10. defaults isCompleted to false", () => {
    const { value } = taskSchema.validate({
      title: "first task",
    });
    expect(value.isCompleted).toBe(false);
  });

  it("11. preserves isCompleted when true", () => {
    const { value } = taskSchema.validate({
      title: "first task",
      isCompleted: true,
    });
    expect(value.isCompleted).toBe(true);
  });
});

describe("patch task validation tests", () => {
  it("12. does not require a title", () => {
    const { error } = patchTaskSchema.validate({
      isCompleted: true,
    });
    expect(error).toBeFalsy();
  });

  it("13. leaves isCompleted undefined when omitted", () => {
    const { value } = patchTaskSchema.validate({
      title: "updated task",
    });
    expect(value.isCompleted).toBeUndefined();
  });
});