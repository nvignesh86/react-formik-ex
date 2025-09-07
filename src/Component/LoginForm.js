import { Formik, ErrorMessage } from 'formik';
import React from 'react';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';

const LoginForm = () => {
    const navigate = useNavigate();
    return (
        <div className={"login-container"}>
            <div> Login Form </div>
            <Formik 
                initialValues={{
                    userName: '',
                    password: ''
                }}
                validationSchema={Yup.object({
                    userName: Yup.string().required("This is field required"),
                    password: Yup.string().required("This is field required")
                })}
                onSubmit={(values, {setSubmitting})=>{
                    alert(JSON.stringify(values, null ,2));
                    setSubmitting(false)
                    navigate("/home", {state: {...values}});
                }}
            >
                {(formik)=>{
                    return (
                        <form onSubmit={formik.handleSubmit}>
                            <div className={'field-container'}>
                                <label className={"field-label"} htmlFor="userName" >User Name</label>
                                <div className="field-input">
                                    <input type="text" {...formik.getFieldProps('userName')}/>
                                    <ErrorMessage name='userName' className="form-error" component='div'/>
                                </div>
                            </div>
                            <div className={'field-container'}>
                                <label className={"field-label"} htmlFor="password">Password</label>
                                <div className="field-input">
                                    <input type="text" {...formik.getFieldProps('password')}/>
                                    <ErrorMessage name='password' className="form-error"  component='div' />
                                </div>
                            </div>
                            <div className={'field-submit'}>
                                <button type="submit" disabled={formik.isSubmitting}>Login</button>
                            </div>
                        </form>
                    )
                }}
            </Formik>
        </div>
    );
}
export default LoginForm;