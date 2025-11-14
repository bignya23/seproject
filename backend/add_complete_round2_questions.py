"""
Script to add comprehensive AI/ML MCQ questions for Round 2
Covers ML algorithms, deep learning, NLP, computer vision, and AI fundamentals
"""
from app import create_app
from app.database import db
from app.models import Question

app = create_app()

def add_round2_ai_ml_questions():
    print("Adding comprehensive AI/ML questions for Round 2...")
    
    with app.app_context():
        round2_questions = [
            # Machine Learning Fundamentals
            {
                "title": "Supervised vs Unsupervised Learning",
                "description": "Which of the following is an example of unsupervised learning?",
                "difficulty": "easy",
                "points": 5,
                "option_a": "Linear Regression",
                "option_b": "K-Means Clustering",
                "option_c": "Logistic Regression",
                "option_d": "Decision Trees",
                "correct_option": "b"
            },
            {
                "title": "Overfitting",
                "description": "Which technique is commonly used to prevent overfitting in machine learning models?",
                "difficulty": "easy",
                "points": 5,
                "option_a": "Increasing training data",
                "option_b": "Regularization",
                "option_c": "Cross-validation",
                "option_d": "All of the above",
                "correct_option": "d"
            },
            {
                "title": "Bias-Variance Tradeoff",
                "description": "In the bias-variance tradeoff, what happens when model complexity increases?",
                "difficulty": "medium",
                "points": 10,
                "option_a": "Bias increases, variance decreases",
                "option_b": "Bias decreases, variance increases",
                "option_c": "Both bias and variance increase",
                "option_d": "Both bias and variance decrease",
                "correct_option": "b"
            },
            {
                "title": "K-Nearest Neighbors",
                "description": "What is a disadvantage of the K-Nearest Neighbors (KNN) algorithm?",
                "difficulty": "medium",
                "points": 10,
                "option_a": "Cannot handle multi-class problems",
                "option_b": "Computationally expensive during prediction",
                "option_c": "Only works with numerical features",
                "option_d": "Requires labeled training data",
                "correct_option": "b"
            },
            {
                "title": "Decision Tree Splitting",
                "description": "Which metric is commonly used for splitting nodes in a decision tree for classification?",
                "difficulty": "medium",
                "points": 10,
                "option_a": "Mean Squared Error",
                "option_b": "R-squared",
                "option_c": "Gini Index",
                "option_d": "Mean Absolute Error",
                "correct_option": "c"
            },
            {
                "title": "Ensemble Methods",
                "description": "Which ensemble method uses bagging technique?",
                "difficulty": "medium",
                "points": 10,
                "option_a": "AdaBoost",
                "option_b": "Gradient Boosting",
                "option_c": "Random Forest",
                "option_d": "XGBoost",
                "correct_option": "c"
            },
            
            # Deep Learning
            {
                "title": "Activation Functions",
                "description": "Which activation function is commonly used in the output layer for binary classification?",
                "difficulty": "easy",
                "points": 5,
                "option_a": "ReLU",
                "option_b": "Sigmoid",
                "option_c": "Tanh",
                "option_d": "Softmax",
                "correct_option": "b"
            },
            {
                "title": "Vanishing Gradient Problem",
                "description": "Which activation function helps mitigate the vanishing gradient problem?",
                "difficulty": "medium",
                "points": 10,
                "option_a": "Sigmoid",
                "option_b": "Tanh",
                "option_c": "ReLU",
                "option_d": "Linear",
                "correct_option": "c"
            },
            {
                "title": "Convolutional Neural Networks",
                "description": "What is the primary purpose of pooling layers in CNNs?",
                "difficulty": "medium",
                "points": 10,
                "option_a": "Increase spatial dimensions",
                "option_b": "Reduce spatial dimensions and computational cost",
                "option_c": "Add non-linearity",
                "option_d": "Normalize activations",
                "correct_option": "b"
            },
            {
                "title": "Backpropagation",
                "description": "What algorithm is used to train neural networks by computing gradients?",
                "difficulty": "easy",
                "points": 5,
                "option_a": "Forward propagation",
                "option_b": "Gradient descent",
                "option_c": "Backpropagation",
                "option_d": "Batch normalization",
                "correct_option": "c"
            },
            {
                "title": "Batch Normalization",
                "description": "What is the main benefit of batch normalization in deep neural networks?",
                "difficulty": "medium",
                "points": 10,
                "option_a": "Reduces overfitting",
                "option_b": "Stabilizes training and allows higher learning rates",
                "option_c": "Reduces model size",
                "option_d": "Increases accuracy",
                "correct_option": "b"
            },
            {
                "title": "Recurrent Neural Networks",
                "description": "Which type of RNN architecture is better at capturing long-term dependencies?",
                "difficulty": "hard",
                "points": 15,
                "option_a": "Vanilla RNN",
                "option_b": "LSTM",
                "option_c": "Feed-forward network",
                "option_d": "Convolutional network",
                "correct_option": "b"
            },
            {
                "title": "Dropout",
                "description": "What is the purpose of dropout in neural networks?",
                "difficulty": "medium",
                "points": 10,
                "option_a": "Speed up training",
                "option_b": "Reduce overfitting",
                "option_c": "Increase model capacity",
                "option_d": "Normalize inputs",
                "correct_option": "b"
            },
            {
                "title": "Transfer Learning",
                "description": "In transfer learning, which layers are typically fine-tuned for a new task?",
                "difficulty": "medium",
                "points": 10,
                "option_a": "Early layers",
                "option_b": "Middle layers",
                "option_c": "Final layers",
                "option_d": "All layers equally",
                "correct_option": "c"
            },
            {
                "title": "Neural Network Layers",
                "description": "What is the purpose of a dense (fully connected) layer in a neural network?",
                "difficulty": "easy",
                "points": 5,
                "option_a": "Reduce dimensionality",
                "option_b": "Connect every neuron to every neuron in the next layer",
                "option_c": "Apply convolution operations",
                "option_d": "Normalize data",
                "correct_option": "b"
            },
            {
                "title": "Loss Functions",
                "description": "Which loss function is typically used for multi-class classification problems?",
                "difficulty": "medium",
                "points": 10,
                "option_a": "Mean Squared Error",
                "option_b": "Binary Cross-Entropy",
                "option_c": "Categorical Cross-Entropy",
                "option_d": "Hinge Loss",
                "correct_option": "c"
            },
            {
                "title": "Convolutional Filters",
                "description": "What do convolutional filters detect in CNNs?",
                "difficulty": "medium",
                "points": 10,
                "option_a": "Only edges and corners",
                "option_b": "Patterns and features at different levels of abstraction",
                "option_c": "Only color information",
                "option_d": "Text characters",
                "correct_option": "b"
            },
            
            # Natural Language Processing
            {
                "title": "Word Embeddings",
                "description": "Which technique converts words into dense vector representations?",
                "difficulty": "easy",
                "points": 5,
                "option_a": "One-hot encoding",
                "option_b": "Word2Vec",
                "option_c": "Bag of Words",
                "option_d": "TF-IDF",
                "correct_option": "b"
            },
            {
                "title": "Attention Mechanism",
                "description": "What is the main advantage of the attention mechanism in sequence-to-sequence models?",
                "difficulty": "medium",
                "points": 10,
                "option_a": "Reduces training time",
                "option_b": "Allows the model to focus on relevant parts of input",
                "option_c": "Reduces model size",
                "option_d": "Eliminates the need for embeddings",
                "correct_option": "b"
            },
            {
                "title": "BERT Architecture",
                "description": "What type of architecture is BERT (Bidirectional Encoder Representations from Transformers) based on?",
                "difficulty": "hard",
                "points": 15,
                "option_a": "RNN",
                "option_b": "CNN",
                "option_c": "Transformer",
                "option_d": "LSTM",
                "correct_option": "c"
            },
            {
                "title": "Named Entity Recognition",
                "description": "What type of NLP task is Named Entity Recognition (NER)?",
                "difficulty": "easy",
                "points": 5,
                "option_a": "Sequence classification",
                "option_b": "Token classification",
                "option_c": "Text generation",
                "option_d": "Question answering",
                "correct_option": "b"
            },
            {
                "title": "Tokenization",
                "description": "What is the purpose of tokenization in NLP?",
                "difficulty": "easy",
                "points": 5,
                "option_a": "Convert text to numbers",
                "option_b": "Split text into smaller units",
                "option_c": "Remove stop words",
                "option_d": "Generate embeddings",
                "correct_option": "b"
            },
            
            # Computer Vision
            {
                "title": "Image Classification vs Object Detection",
                "description": "What is the key difference between image classification and object detection?",
                "difficulty": "easy",
                "points": 5,
                "option_a": "Classification uses CNNs, detection doesn't",
                "option_b": "Detection localizes objects, classification doesn't",
                "option_c": "Classification is faster",
                "option_d": "Detection only works on colored images",
                "correct_option": "b"
            },
            {
                "title": "YOLO Architecture",
                "description": "What does YOLO (You Only Look Once) architecture do?",
                "difficulty": "medium",
                "points": 10,
                "option_a": "Image segmentation",
                "option_b": "Real-time object detection",
                "option_c": "Image generation",
                "option_d": "Style transfer",
                "correct_option": "b"
            },
            {
                "title": "Image Augmentation",
                "description": "Which technique is NOT a common image augmentation method?",
                "difficulty": "easy",
                "points": 5,
                "option_a": "Rotation",
                "option_b": "Flipping",
                "option_c": "Cropping",
                "option_d": "Backpropagation",
                "correct_option": "d"
            },
            {
                "title": "ResNet Innovation",
                "description": "What innovative technique does ResNet (Residual Network) introduce?",
                "difficulty": "hard",
                "points": 15,
                "option_a": "Dropout layers",
                "option_b": "Skip connections",
                "option_c": "Batch normalization",
                "option_d": "Max pooling",
                "correct_option": "b"
            },
            {
                "title": "Semantic Segmentation",
                "description": "What is semantic segmentation in computer vision?",
                "difficulty": "medium",
                "points": 10,
                "option_a": "Classifying each pixel in an image",
                "option_b": "Detecting objects in an image",
                "option_c": "Recognizing faces",
                "option_d": "Generating new images",
                "correct_option": "a"
            },
            
            # Advanced AI Concepts
            {
                "title": "Generative Adversarial Networks",
                "description": "What are the two main components of a GAN?",
                "difficulty": "hard",
                "points": 15,
                "option_a": "Encoder and Decoder",
                "option_b": "Generator and Discriminator",
                "option_c": "CNN and RNN",
                "option_d": "Teacher and Student",
                "correct_option": "b"
            },
            {
                "title": "Reinforcement Learning",
                "description": "In reinforcement learning, what is the agent's goal?",
                "difficulty": "medium",
                "points": 10,
                "option_a": "Minimize loss function",
                "option_b": "Maximize cumulative reward",
                "option_c": "Classify data points",
                "option_d": "Generate new data",
                "correct_option": "b"
            },
            {
                "title": "Q-Learning",
                "description": "What does Q-Learning aim to learn?",
                "difficulty": "hard",
                "points": 15,
                "option_a": "Policy directly",
                "option_b": "Value function for state-action pairs",
                "option_c": "Feature representations",
                "option_d": "Probability distributions",
                "correct_option": "b"
            },
            {
                "title": "AutoEncoder",
                "description": "What is the primary purpose of an autoencoder?",
                "difficulty": "medium",
                "points": 10,
                "option_a": "Classification",
                "option_b": "Dimensionality reduction and feature learning",
                "option_c": "Object detection",
                "option_d": "Time series prediction",
                "correct_option": "b"
            },
            {
                "title": "Gradient Descent Optimization",
                "description": "Which optimizer uses adaptive learning rates for each parameter?",
                "difficulty": "medium",
                "points": 10,
                "option_a": "SGD",
                "option_b": "Momentum",
                "option_c": "Adam",
                "option_d": "Batch Gradient Descent",
                "correct_option": "c"
            },
            {
                "title": "Cross-Validation",
                "description": "What is the purpose of k-fold cross-validation?",
                "difficulty": "easy",
                "points": 5,
                "option_a": "Increase training speed",
                "option_b": "Better estimate model performance",
                "option_c": "Reduce overfitting",
                "option_d": "Generate more data",
                "correct_option": "b"
            },
            {
                "title": "Feature Scaling",
                "description": "Why is feature scaling important in machine learning?",
                "difficulty": "easy",
                "points": 5,
                "option_a": "It reduces training time",
                "option_b": "It ensures features contribute equally to distance calculations",
                "option_c": "It increases model accuracy",
                "option_d": "It removes outliers",
                "correct_option": "b"
            },
            {
                "title": "Precision vs Recall",
                "description": "When should you prioritize recall over precision?",
                "difficulty": "medium",
                "points": 10,
                "option_a": "When false positives are costly",
                "option_b": "When false negatives are costly (e.g., disease detection)",
                "option_c": "When dataset is balanced",
                "option_d": "Always",
                "correct_option": "b"
            },
            {
                "title": "Learning Rate",
                "description": "What happens if the learning rate is too high in gradient descent?",
                "difficulty": "easy",
                "points": 5,
                "option_a": "Training is very slow",
                "option_b": "Model may not converge or diverge",
                "option_c": "Model underfits",
                "option_d": "Nothing, it's always better",
                "correct_option": "b"
            },
            {
                "title": "Principal Component Analysis",
                "description": "What does PCA (Principal Component Analysis) do?",
                "difficulty": "medium",
                "points": 10,
                "option_a": "Classifies data points",
                "option_b": "Reduces dimensionality while preserving variance",
                "option_c": "Generates new data",
                "option_d": "Detects anomalies",
                "correct_option": "b"
            },
        ]
        
        # Add all questions
        for q_data in round2_questions:
            question = Question(
                round_number=2,
                question_type="mcq",
                title=q_data["title"],
                description=q_data["description"],
                difficulty=q_data["difficulty"],
                points=q_data["points"],
                option_a=q_data["option_a"],
                option_b=q_data["option_b"],
                option_c=q_data["option_c"],
                option_d=q_data["option_d"],
                correct_option=q_data["correct_option"],
                is_active=True
            )
            db.session.add(question)
        
        db.session.commit()
        
        print(f"\n{'='*60}")
        print(f"Successfully added {len(round2_questions)} AI/ML questions for Round 2!")
        print(f"{'='*60}")
        print("Categories covered:")
        print("  - Machine Learning Fundamentals: 6 questions")
        print("  - Deep Learning: 11 questions")
        print("  - Natural Language Processing: 5 questions")
        print("  - Computer Vision: 5 questions")
        print("  - Advanced AI Concepts: 10 questions")
        print(f"  - Total: {len(round2_questions)} MCQ questions")
        print(f"{'='*60}")

if __name__ == "__main__":
    add_round2_ai_ml_questions()
