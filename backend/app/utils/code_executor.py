"""
Code executor for running and testing submitted code
This is a placeholder implementation.
For production, consider using:
- Docker containers for isolated execution
- Online judge APIs (Judge0, Sphere Engine)
- AWS Lambda for serverless execution
"""

import subprocess
import tempfile
import os
import time

def execute_python_code(code, input_data, time_limit=5):
    """
    Execute Python code with given input
    Returns: (output, execution_time, error)
    """
    try:
        # Create temporary file
        with tempfile.NamedTemporaryFile(mode='w', suffix='.py', delete=False) as f:
            f.write(code)
            temp_file = f.name
        
        # Create input file
        input_file = tempfile.NamedTemporaryFile(mode='w', delete=False)
        input_file.write(input_data)
        input_file.close()
        
        # Execute code
        start_time = time.time()
        
        try:
            result = subprocess.run(
                ['python3', temp_file],
                stdin=open(input_file.name, 'r'),
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                timeout=time_limit,
                text=True
            )
            
            execution_time = time.time() - start_time
            
            if result.returncode == 0:
                return result.stdout.strip(), execution_time, None
            else:
                return None, execution_time, result.stderr
                
        except subprocess.TimeoutExpired:
            return None, time_limit, "Time Limit Exceeded"
        
    except Exception as e:
        return None, 0, str(e)
    
    finally:
        # Cleanup
        try:
            os.unlink(temp_file)
            os.unlink(input_file.name)
        except:
            pass

def execute_cpp_code(code, input_data, time_limit=5):
    """Execute C++ code"""
    try:
        # Create temporary files
        with tempfile.NamedTemporaryFile(mode='w', suffix='.cpp', delete=False) as f:
            f.write(code)
            source_file = f.name
        
        executable = source_file.replace('.cpp', '.out')
        
        # Compile
        compile_result = subprocess.run(
            ['g++', source_file, '-o', executable],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            timeout=10,
            text=True
        )
        
        if compile_result.returncode != 0:
            return None, 0, f"Compilation Error: {compile_result.stderr}"
        
        # Execute
        input_file = tempfile.NamedTemporaryFile(mode='w', delete=False)
        input_file.write(input_data)
        input_file.close()
        
        start_time = time.time()
        
        try:
            result = subprocess.run(
                [executable],
                stdin=open(input_file.name, 'r'),
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                timeout=time_limit,
                text=True
            )
            
            execution_time = time.time() - start_time
            
            if result.returncode == 0:
                return result.stdout.strip(), execution_time, None
            else:
                return None, execution_time, result.stderr
                
        except subprocess.TimeoutExpired:
            return None, time_limit, "Time Limit Exceeded"
        
    except Exception as e:
        return None, 0, str(e)
    
    finally:
        # Cleanup
        try:
            os.unlink(source_file)
            os.unlink(executable)
            os.unlink(input_file.name)
        except:
            pass

def execute_code(code, language, input_data, time_limit=5):
    """
    Execute code in specified language
    """
    if language == 'python':
        return execute_python_code(code, input_data, time_limit)
    elif language in ['cpp', 'c++']:
        return execute_cpp_code(code, input_data, time_limit)
    else:
        return None, 0, f"Language {language} not supported"

def evaluate_submission(submission, test_cases):
    """
    Evaluate a submission against test cases
    Returns: (passed_count, total_count, total_score, status, error_message)
    """
    passed = 0
    total = len(test_cases)
    score = 0
    error_message = None
    
    for test_case in test_cases:
        output, exec_time, error = execute_code(
            submission.code,
            submission.language,
            test_case.input_data,
            submission.question.time_limit or 5
        )
        
        if error:
            error_message = error
            break
        
        if output and output.strip() == test_case.expected_output.strip():
            passed += 1
            score += test_case.points
    
    if error_message:
        status = 'error'
    elif passed == total:
        status = 'accepted'
    else:
        status = 'wrong'
    
    return passed, total, score, status, error_message
