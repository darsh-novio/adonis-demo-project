import vine, { SimpleMessagesProvider } from '@vinejs/vine'

/**
 * Shared rules for email and password.
 */
const email = () => vine.string().email().maxLength(254)

const password = () =>
  vine
    .string()
    .minLength(8)
    .maxLength(16)
    .regex(/^[a-zA-Z0-9]+$/)

/**
 * Validator to use when performing self-signup
 */
export const signupValidator = vine.create({
  email: email().unique({ table: 'users', column: 'email' }),
  password: password(),
  confirm_password: password().sameAs('password'),
  role: vine.enum(['user', 'admin_1', 'admin_2'] as const),
})

signupValidator.messagesProvider = new SimpleMessagesProvider({
  'email.email': 'Email address must be a valid mail address.',
  'email.unique': 'Email address already exists.',
  'password.minLength':
    'Password should be at least 8 characters and max 16 characters with alphabets and numbers only.',
  'password.maxLength':
    'Password should be at least 8 characters and max 16 characters with alphabets and numbers only.',
  'password.regex':
    'Password should be at least 8 characters and max 16 characters with alphabets and numbers only.',
  'confirm_password.sameAs': 'Password confirmation does not match the password.',
  'role.required': 'Role is required.',
  'role.enum': 'Role must be user, admin_1, or admin_2.',
})

/**
 * Validator to use before validating user credentials
 * during login
 */
export const loginValidator = vine.create({
  email: email(),
  password: vine.string(),
})

/**
 * Validator to use when creating or updating a profile
 */
export const profileValidator = vine.create({
  fullName: vine.string().minLength(3).maxLength(30),
  mobile: vine
    .string()
    .regex(/^[0-9]+$/)
    .minLength(10)
    .maxLength(10),
  gender: vine.enum(['MALE', 'FEMALE'] as const),
  dateOfBirth: vine.date(),
})

profileValidator.messagesProvider = new SimpleMessagesProvider({
  'fullName.minLength': 'Name must be of minimum 3 characters and maximum 30 characters.',
  'fullName.maxLength': 'Name must be of minimum 3 characters and maximum 30 characters.',
  'fullName.required': 'Name is required.',
  'mobile.required': 'Mobile number is required.',
  'mobile.regex': 'Mobile number must contains numbers only and length should be 10.',
  'mobile.minLength': 'Mobile number must contains numbers only and length should be 10.',
  'mobile.maxLength': 'Mobile number must contains numbers only and length should be 10.',
  'gender.required': 'Gender is required.',
  'gender.enum': 'Gender can be Either MALE or FEMALE only',
  'dateOfBirth.required': 'Date of birth is required.',
  'dateOfBirth.date': 'Date of birth must be a valid date.',
})

/**
 * Validator to use when deleting a profile
 */
export const deleteProfileValidator = vine.create({
  mobile: vine
    .string()
    .regex(/^[0-9]+$/)
    .minLength(10)
    .maxLength(10),
})

deleteProfileValidator.messagesProvider = new SimpleMessagesProvider({
  'mobile.required': 'Mobile number is required.',
  'mobile.regex': 'Mobile number must contains numbers only and length should be 10.',
  'mobile.minLength': 'Mobile number must contains numbers only and length should be 10.',
  'mobile.maxLength': 'Mobile number must contains numbers only and length should be 10.',
})
