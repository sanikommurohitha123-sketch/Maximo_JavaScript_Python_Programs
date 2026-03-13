#function to count log levels given in the list of logs
def count_log_levels(logs):
    #created a dictionary to store the count of each log level
    result={"Error":0, "Info":0, "Warn":0}
    #loop through each log in the list
    for log in logs:
        #splitting the log message with : and getting the fisrt log level
        level=log.split(":")[0]
        #increase the count for log level 
        result[level]+=1
    #returning the result 
    return result
#listing the logs
logs=["Error: Disk full", "Info: started", "Error: timeout", "Warn: low memory"]
#calling the function to count
print(count_log_levels(logs))