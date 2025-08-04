import * as yup from "yup";

export const registerSchema = yup.object({
    fname: yup.string()
        .matches(/^[A-Za-z]+$/, "First name must contain only letters")
        .required("First Name is required")
        .min(3, "Min 3 letters are required")
        .max(10, 'First name can maximum have 10 letters'),
    lname: yup.string()
        .matches(/^[A-Za-z]+$/, "Last name must contain only letters")
        .required("Last Name is required")
        .min(3, "Min 3 letters are required")
        .max(10, 'Last name can maximum have 10 letters'),
    username: yup.string()
        .matches(/^[A-Za-z0-9_]+$/, "Only letters, numbers and underscore are allowed")
        .min(5, "Min length of useername is 5")
        .max(10, 'Username can maximum have 10 letters')
        .required("Username is required"),
    email: yup.string()
        .email("Invalid email")
        .required("Email is required")
        .matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.com$/, 'Enter valid email'),
    phoneno: yup.string()
        .matches(/^\d{10}$/, "Phone number must be 10 digits")
        .required("Phone no is required"),
    password: yup.string()
        .min(8, "Password must be 8 characters")
        .max(8, "Password must be 8 characters")
        .required("Password is required"),
    reppassword: yup.string()
        .oneOf([yup.ref("password")], "Passwords must match")
        .required("Repeat Password is required")
}).required()


export const courseSchema = yup.object({
    coursename: yup.string()
        .min(5, "Course name must contain 5 letters.")
        .matches(/^[A-Za-z\s,]+$/, "Must contain only letters and spaces")
        .required("Course name is required"),
    courseabb: yup.string()
        .matches(/^[A-Za-z]+$/, "Must contain only letters")
        .min(3, "Course name must contain at least 3 letters.")
        .required("Course abbreviation is required"),
    totalsem: yup.string()
        .matches(/^[1-9]$/, "Only valid number is allowed")
        .required("Total Semester is required"),
}).required()

export const categorySchema = yup.object({
    catname: yup.string()
        .min(5, "Category name must contain 5 letters.")
        .max(20, 'maximum can have 20 letters')
        .matches(/^[a-zA-Z\s]+$/, "Must contain only letters and spaces")
        .required("Category name is required"),
    catabb: yup.string()
        .matches(/^[A-Z]+$/, "Only capital letters are allowed")
        .min(3, "Category name must have 3 letters")
        .max(10, 'Category abbrevation can maximum have 10 letters')
        .required("Category abbreviation is required")
}).required()

export const semesterSchema = yup.object({
    coursename: yup.string().required("Course is required"),
    semnum: yup.number()
        .required("Semester is required")
        .min(1, "At least 1 semester must be selected"),
    totalcat: yup
        .number()
        .typeError("Max category must be a number")
        .required("Maximum category is required")
        .min(1, "Minimum value is 1")
        .max(5, "Maximum allowed is 5"),
    catoptions: yup
        .array()
        .of(yup.number())
        .min(1, "At least one category must be selected")
        .when('totalcat', {
            is: (totalcatValue) => totalcatValue > 0,
            then: (schema) => schema.min(
                yup.ref('totalcat'),
                (options) => {
                    return `You can select a maximum of ${options.min} categories`;
                }
            ),
        }),
}).required()

export const subjectSchema = yup.object({
    subcat: yup.string()
        .notOneOf(['0'], 'Please select a category')
        .required('Category is required'),
    subname: yup.string()
        .matches(/^[A-Za-z\s,]+$/, "Must contain only letters and spaces")
        .min(5, 'Subject name must be at least 5 letters')
        .required('Subject name is required'),
}).required()

export const bookSchema = yup.object({
    bookname: yup.string()
        .required('Please Enter Book name')
        .matches(/^[a-zA-Z\s:&,]+$/, "Must contain only letters and spaces")
        .min(5, 'Book name must be at least 5 letters')
        .max(100, 'Book name can maximum have 30 letters'),

    pubname: yup.string()
        .required('Please Enter Publisher name')
        .matches(/^[a-zA-Z\s-]+$/, "Must contain only letters and spaces")
        .min(5, 'Publisher name must be at least 5 letters')
        .max(100, 'Publisher name can maximum have 30 letters'),

    auname: yup.string()
        .required('Please Enter Author name')
        .matches(/^[a-zA-Z\s,&.]+$/, "Must contain only letters and spaces")
        .min(5, 'Author name must be at least 5 letters')
        .max(100, 'Author name can maximum have 30 letters'),

    quant: yup.number()
        .required('Please Enter Quantity')
        .typeError('Quantity must be a number')
        .min(1, 'At least 1 book required')
        .max(50, 'maximum can be 50 quantities'),

    selcourse: yup.string()
        .required('Please select a course'),

    selsem: yup.string()
        .required('Please select a semester'),

    selcat: yup.string()
        .required('Please select a category'),

    selsub: yup.string()
        .required('Please select a subject'),

    imgpath: yup.mixed()
        .required('Book image is required')
}).required()

export const studentSchema = yup.object({
    firstname: yup.string()
        .required('Please Enter First name')
        .min(5, "Min 5 letters are required")
        .matches(/^[A-Za-z]+$/, "First name must contain only letters")
        .max(10, 'First name can maximum have 10 letters'),

    lastname: yup.string()
        .required('Please Enter Last name')
        .min(5, "Min 5 letters are required")
        .matches(/^[A-Za-z]+$/, "Last name must contain only letters")
        .max(10, 'Last name can maximum have 10 letters'),

    phoneno: yup.string()
        .required('Please Enter Phone number')
        .matches(/^\d{10}$/, "Phone number must be 10 digits"),

    stumail: yup.string()
        .required('Email is required')
        .email("Invalid email")
        .matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.com$/, 'Enter valid email'),

    studcourse: yup.string()
        .required('Please Select Course'),

    gender: yup.string()
        .required('Please Select Gender'),

    studstatus: yup.boolean(),
}).required()

export const staffSchema = yup.object({
    firstname: yup.string()
        .required('First name is required')
        .min(5, "Min 5 letters are required")
        .max(10, 'First name can maximum have 10 letters')
        .matches(/^[A-Za-z]+$/, "First name must contain only letters"),

    lastname: yup.string()
        .required('Last name is required')
        .min(5, "Min 5 letters are required")
        .max(10, 'Last name can maximum have 10 letters')
        .matches(/^[A-Za-z]+$/, "First name must contain only letters"),

    phoneno: yup.string()
        .required('Phone number is required')
        .matches(/^\d{10}$/, "Phone number must be 10 digits"),

    stfmail: yup.string()
        .required('Email is required')
        .email("Invalid email")
        .matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.com$/, 'Enter valid email'),

    username: yup.string()
        .required('Username is required')
        .matches(/^[A-Za-z0-9_]+$/, "Only letters, numbers and underscore are allowed")
        .min(5, "Min length of useername is 5"),
    gender: yup.string().oneOf(['M', 'F', 'O'], 'Select gender').required(),
    position: yup.string().required('Position is required'),
}).required()

export const profileSchema = yup.object({
    fname: yup.string()
        .matches(/^[A-Za-z]+$/, "First name must contain only letters")
        .min(5, "First name 5 letters are required")
        .max(10, 'First name can maximum have 10 letters')
        .required('First name is required'),
    lname: yup.string()
        .matches(/^[A-Za-z]+$/, "Last name must contain only letters")
        .min(5, "Min 5 letters are required")
        .max(10, 'First name can maximum have 10 letters')
        .required('Last name is required'),
    email: yup.string()
        .email('Invalid email')
        .required('Email is required')
        .matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.com$/, 'Enter valid email'),
    image: yup.mixed()
        .notRequired()
}).required()

export const loginSchema = yup.object({
    loginid: yup.string()
        .required('Username/Enrollment id is required')
        .min(5, "must be 5 characters long")
        .matches(/^[A-Za-z0-9_]+$/, "Only letters, numbers and underscore are allowed"),
    password: yup.string()
        .required('Please Enter Password')
        .min(8, "Must have atleast 8 characters")
        .max(8, "Must have atleast 8 characters"),
}).required()

export const passwardChangeSchema = yup.object({
    password: yup.string()
    .when('$isTokenLogin', {
        is: false,
        then: yup.string().required('Current password is required')
    })
        .required('Please Enter Password')
        .min(8, "Must have atleast 8 characters")
        .max(8, "Must have atleast 8 characters"),
    newpsw: yup.string()
        .required('New password is required')
        .min(8, "Must have atleast 8 characters")
        .max(8, "Must have atleast 8 characters"),
}).required()