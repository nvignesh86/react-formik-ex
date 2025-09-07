
import React from 'react'
import {Formik, ErrorMessage} from 'formik';
import * as Yup from 'yup';

const LoginForm = () => {
    return (
        <div className={"login-container"}>
        <div>Signup Form</div>
        <Formik
            initialValues={{
                userName:'',
                email:'',
                password:'',
                confirmPassword:''
            }}
            validate={(values)=>{
                const errors = {};
                if(values.password !== values.confirmPassword){
                    errors.confirmPassword = 'confirm password is mismatch'
                }
                return errors;
            }}
            validationSchema={Yup.object({
                email:Yup.string().email('Invalid Email format').required("This field is required"),
                userName:Yup.string().required("This field is required").min(8,'length should be greater than 8 character'),
                password:Yup.string().required("This field is required")
               // confirmPassword: Yup.string().oneOf([Yup.ref('password'), null], 'confirm password is mismatch')
            })}
            onSubmit={
                (values, {setSubmitting, resetForm})=>{
                    setTimeout(() => {
                        alert(JSON.stringify(values, null, 2));
                        setSubmitting(false);
                        resetForm();
                    },2000);
                
                }
            }
        >
            {(formik)=>{
                return (
                    <form onSubmit={formik.handleSubmit}>
                        <div className={'field-container'}>
                            <label htmlFor='userName' className={"field-label"}>User Name</label>
                            <div className="field-input">
                                <input type='text' {...formik.getFieldProps('userName')}></input>
                                <ErrorMessage name='userName' component='div'/>
                            </div>
                        </div>
                        <div className={'field-container'}>
                            <label htmlFor='email' className={"field-label"}>Email</label>
                            <div className="field-input">
                                <input type='email' {...formik.getFieldProps('email')}></input>
                                <ErrorMessage name='email' component='div'/>
                            </div>
                        </div>
                        <div className={'field-container'}>
                            <label htmlFor='password' className={"field-label"}>Password</label>
                            <div className="field-input">
                                <input type='password' {...formik.getFieldProps('password')}></input>
                                <ErrorMessage name='password' component='div'/>
                            </div>
                        </div>
                        <div className={'field-container'}>
                            <label htmlFor='confirmPassword' className={"field-label"}>Confirm Password</label>
                            <div className="field-input">
                                <input type='password'
                                 {...formik.getFieldProps('confirmPassword')}></input>
                                { formik.errors.confirmPassword && formik.touched.confirmPassword && <div style={{color:'red'}}>{formik.errors.confirmPassword}</div>}
                            </div>
                        </div>
                        <div className={'field-submit'}>
                            <button type="submit" disabled={formik.isSubmitting}>Sign up</button>
                        </div>
                    </form>    
                )
            }}
        </Formik>
        </div>
    );
}
export default LoginForm;
