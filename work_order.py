#writing the function to get sla hours 
def get_sla_hours(priority):
    #created dictionary to store teh sla hours accoding to the priority
    sla = {
        "P1": 4,
        "P2": 8,
        "P3": 24,
        "P4": 72
    }
    #checking the entered priority is in the dictionary or not 
    if priority in sla:
        #printing them if the priority is in the dictionary
        print("SLA Hours:", sla[priority])
    else:
        #if priority is not valid then printing -1
        print("SLA Hours: -1")
#taking input from the user
priority=input("enter the priority level (P1-P4):")
#call the function to get the sla hours
print(get_sla_hours(priority))