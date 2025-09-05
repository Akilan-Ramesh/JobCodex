-- Insert the three sample questions into the questions table

-- Question 1: Class Design - Basketball Conference System
INSERT INTO questions (category, question_number, problem_name, date_created, problem_statement, starter_code) VALUES
('Class Design', 1, 'Design a Basketball Conference System', '2024-01-15', 
'Consider a basketball conference. 
Each conference has exactly 10 teams.  
Each team has 12 players. 
Each player has a specific height, speed, and accuracy. 
Players know which team they belong to. 
Some players are scholarship players.
Scholarship players need to record their current grade-point average. 
Players may be transferred between teams. 
Teams play basketball games against other teams in the conference. 
The result of each game is determined using a function based 
on the height, strength, speed, and accuracy of the players on each team. 
Design a system for simulating this basketball conference. 
Draw a UML class diagram. In the diagram,  
Identify the classes and for each class, 
list the attributes and operations (no need for getters and setters)
 identify the types of relationship between the classes and multiplicities.', 
'');

-- Question 2: Prompt Engineering - FastAPI Duplicate Orders
INSERT INTO questions (category, question_number, problem_name, date_created, problem_statement, starter_code) VALUES
('Prompt Engineering', 2, 'Improve AI Prompt for Code Generation', '2024-01-16', 
'Your Python FastAPI microservice that processes order events occasionally writes duplicate entries to the PostgreSQL orders table after a service restart because RabbitMQ re-delivers unacknowledged messages.
Bad prompt:
Why are my orders duplicated?', 
'');

-- Question 3: Debugging - Prime Number Filter
INSERT INTO questions (category, question_number, problem_name, date_created, problem_statement, starter_code) VALUES
('Debugging', 3, 'Fix Prime Number Filter Function', '2024-01-17', 
'The function `filter_and_sort_primes(numbers)` is supposed to:

1. Take a list of integers as input.
2. Return a new list containing only the prime numbers, sorted in ascending order.
3. If no prime numbers are found, return [-1].

However, the implementation below contains bugs.

Your Task:
----------
1. Run the program and observe the output.
2. Debug the issues so that the function works correctly.
3. Explain what the bugs were and why they caused incorrect behavior.

Example:
--------
Input: [10, 3, 5, 7, 12, 13, 4]
Expected Output: [3, 5, 7, 13]', 
'def is_prime(n: int) -> bool:
    if n < 2:
        return False
    for i in range(2, n // 2):
        if n % i == 0:
            return False
    return True

def filter_and_sort_primes(numbers: list[int]) -> list[int]:
    primes = []
    for num in numbers:
        if is_prime(num):
            primes.append(num)
    if len(primes) == 0:
        return [-1]
    return primes.sort()

# Example test
nums = [10, 3, 5, 7, 12, 13, 4]
print(filter_and_sort_primes(nums))  # Expected: [3, 5, 7, 13]');
