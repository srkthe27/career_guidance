from transformers import AutoModelForCausalLM, AutoTokenizer, pipeline
import torch
import os
from django.http import JsonResponse
from rest_framework.decorators import api_view
from rest_framework.response import Response
import json
from rest_framework import status
from django.views.decorators.csrf import csrf_exempt

# Set up device for inference
os.environ["CUDA_VISIBLE_DEVICES"] = "0"
DEVICE = "cuda" if torch.cuda.is_available() else "cpu"

# Define the model path
model_name_or_path = "TheBloke/Mistral-7B-Instruct-v0.2-AWQ"
#model_name_or_path = "gpt2"

# Load tokenizer and model
tokenizer = AutoTokenizer.from_pretrained(model_name_or_path)
model = AutoModelForCausalLM.from_pretrained(model_name_or_path, torch_dtype=torch.float16, low_cpu_mem_usage=True, device_map="cuda" if DEVICE == "cuda" else None)
model = torch.compile(model)

# Create a text generation pipeline
text_gen_pipeline = pipeline("text-generation", model=model, tokenizer=tokenizer)

# Initialize memory to store conversation history
memory = []

# Generalized function to handle career guidance for various fields
def get_career_guidance(prompt, career_name, age, max_length_per_step=200, total_max_length=1000):
    # Modify the prompt to focus on the given career based on the age group
    if 6 <= age <= 10:
        prompt = f"Explain the field of {career_name} and career opportunities to a child aged {age}: " + prompt
    elif 11 <= age <= 14:
        prompt = f"Explain exciting career paths in {career_name} to a child aged {age}: " + prompt
    elif 15 <= age <= 17:
        prompt = f"Describe detailed career paths in {career_name} to a teenager interested in this field: " + prompt

    # Initialize the generated text
    generated_text = ""
    current_prompt = prompt
    current_length = 0

    while current_length < total_max_length:
        response = text_gen_pipeline(current_prompt, max_length=max_length_per_step, truncation=True, num_return_sequences=1)
        text_chunk = response[0]['generated_text']
        generated_text += text_chunk
        current_prompt = text_chunk[-100:]  # Keep context from the last 100 characters
        current_length = len(generated_text)

        if generated_text.endswith(('.', '!', '?')):  # Stop early if the text ends naturally
            break

    formatted_text = format_text_with_linebreaks(generated_text)
    return formatted_text

# Helper function to format text with line breaks
def format_text_with_linebreaks(text):
    return text.replace('. ', '.\n').replace('! ', '!\n').replace('? ', '?\n')

# Store memory (optional feature, if needed)
def store_in_memory(user_input, bot_response):
    memory.append({
        "user_input": user_input,
        "bot_response": bot_response
    })

# API view to handle career guidance requests
@csrf_exempt
@api_view(['POST'])  # Ensure only POST method is allowed
def get_career_guidance_api(request):
    try:
        # Parse JSON data from the request
        data = request.data  # DRF automatically parses the request body to JSON
        prompt = data.get('prompt')
        career_name = data.get('career_name')
        age = data.get('age')

        # Validate inputs
        if not prompt or not career_name or age is None or not (6 <= age <= 17):
            return JsonResponse({"error": "Invalid input data. Ensure prompt, career_name, and age (6-17) are provided."}, status=400)

        # Generate career guidance response
        guidance = get_career_guidance(prompt, career_name, age)

        # Optional: store conversation history
        store_in_memory(prompt, guidance)

        # Return the generated guidance as JSON
        return JsonResponse({"guidance": guidance}, status=200)

    except json.JSONDecodeError:
        return JsonResponse({"error": "Invalid JSON format."}, status=400)
    
    except Exception as e:
        # Log error (for debugging purposes in a real app, you'd log this)
        return JsonResponse({"error": f"An error occurred: {str(e)}"}, status=500)

# Placeholder for sign-up, sign-in, and quiz submission functionality
def submit_quiz(request):
    return JsonResponse({"message": "Quiz submission not implemented yet."}, status=501)

def sign_up(request):
    return JsonResponse({"message": "Sign-up functionality not implemented yet."}, status=501)

def sign_in(request):
    return JsonResponse({"message": "Sign-in functionality not implemented yet."}, status=501)
