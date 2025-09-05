import boto3

def fetch_s3_file(bucket_name, folder_path, file_name, aws_access_key_id=None, aws_secret_access_key=None, region_name=None):
    """
    Fetches a file from a folder in an Amazon S3 bucket.

    Args:
        bucket_name (str): Name of the S3 bucket.
        folder_path (str): Path to the folder in the bucket (can be empty string for root).
        file_name (str): Name of the file to fetch.
        aws_access_key_id (str, optional): AWS access key ID.
        aws_secret_access_key (str, optional): AWS secret access key.
        region_name (str, optional): AWS region.

    Returns:
        bytes: The contents of the file.
    """
    s3 = boto3.client(
        's3',
        aws_access_key_id=aws_access_key_id,
        aws_secret_access_key=aws_secret_access_key,
        region_name=us-east-1
    )
    key = f"{folder_path.rstrip('/')}/{file_name}" if folder_path else file_name
    response = s3.get_object(Bucket=bucket_name, Key=key)
    return response['Body'].read()

def main():
    print("Hello from fetch.py")

    # Example usage
    bucket_name = 'your-bucket-name'
    folder_path = 'your/folder/path'  # Use '' for root
    file_name = 'yourfile.txt'
    
    file_content = fetch_s3_file(bucket_name, folder_path, file_name)
    print(file_content.decode('utf-8'))

if __name__ == "__main__":
    main()