#include <stdio.h>
#include <unistd.h>
#include <sys/types.h>
#include <sys/wait.h>

int main()
{
    int x = 1;                 /* your value of D */
    pid_t p = fork();

    if (p == 0) {
        x = x + 5;
        printf("A %d\n", x);
    } else {
        wait(NULL);
        x = x * 2;
        printf("B %d\n", x);
    }
    fork();
    printf("C %d\n", x);
    return 0;
}

