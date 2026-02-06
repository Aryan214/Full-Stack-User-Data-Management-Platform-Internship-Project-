import React,{useState, forwardRef} from 'react'

const Single_Input = forwardRef((props, ref) => {

  const [input1, setInput1] = useState('');  // For first input
  const [err1, setErr1] = useState(null);    // Error state for first input

  function check(value, regex, errorString, setError) {
    if (!(regex).test(value)) {
      setError(errorString);  // Set the error if validation fails
    } else {
      setError(null);         // Clear the error if validation passes
    }
  }

  return (
    <div>
        <div className="pb-1 row text-start">
                <div className="col-md-12 justify-content-center">{props.heading}
                    <input
                      type={props.type}
                      className="form-control"
                      style={{height:"fit-content"}}
                      placeholder={props.placeholder}
                      value={input1}
                      ref={ref}
                      onChange={(e)=>{
                        setInput1(e.target.value)
                        check(e.target.value,RegExp(props.regex1), (props.msg1), setErr1)
                      }}
                    />
                </div>
                <span style={{ color:'red'}}>{err1}</span>
            </div>
    </div>
  )
});

export default Single_Input
