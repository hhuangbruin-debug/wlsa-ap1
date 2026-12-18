# Unit 5 · Torque & Rotational Dynamics

## Rotational Kinematics

### Rotating Systems


- The rotation of a rigid system can be described over time by its:
  - angular displacement
  - angular velocity
  - angular acceleration
- These are the rotational analogs of the linear variables that describe an object moving in a straight line

##### Rigid systems

- A **rigid system** is a system that does not change shape, but different points within the system may move in different directions and with different speeds
- In **linear** motion, objects are usually modeled as **point particles**, which means:
  - all the mass is located at a single point
  - the size, shape, and internal configuration are ignored
- In **rotational** motion, objects and systems are modeled as **rigid**, **extended bodies**, which means:
  - the mass is distributed throughout the object (or system)
  - the size, shape, and internal configuration cannot be ignored
- Therefore, a rigid system **cannot** be modeled as an object

##### Center of mass

- Calculations involving rotating systems can be simplified by considering the motion of the system’s center of mass
- If the rotation of a system about an axis can be described by the displacement, velocity, and acceleration of its center of mass, the system may be treated as a **single object**
  - For example, the rotation of Earth about its axis may be considered negligible when considering the revolution of Earth about the center of mass of the Earth-Sun system

##### Worked Example

If the gravitational force between the Earth and the Sun were to stop acting, which of the following statements best describes the resulting motion of the Earth?

**A.** It would continue revolving around the Sun and rotating on its axis.

**B.** It would continue rotating on its axis but stop revolving around the Sun.

**C.** It would stop rotating on its axis but continue revolving around the Sun.

**D.** It would stop revolving around the Sun and rotating on its axis.

**Answer:**

The correct answer is B

**Step 1: Analyze the scenario**

- The gravitational force between the Sun and the Earth provides the centripetal force which keeps the Earth orbiting the Sun in uniform circular motion
- This force acts at the Earth's center of mass, which lies on the Earth's axis of rotation, so it exerts no torque about that axis

**Step 2: Eliminate incorrect options**

- If the gravitational force suddenly stopped acting, then there would be **no centripetal force**
- Therefore, the Earth would **no longer revolve** around the Sun
- Instead, it would continue to move along a straight line in whichever direction it was moving at that moment
  - This eliminates options **A** and **C**

**Step 3: Deduce the correct option**

- The gravitational force affects the Earth's center of mass but does not have any effect on its rotational motion
- Therefore, the Earth would **continue rotating** on its axis
  - Therefore option **B** is correct

---

### Angular Displacement


##### Angular position

- **Angular position** is the rotational location (angle) of a point on a rigid system, relative to a reference line
- In **linear** motion, the **position** of an object is measured relative to the origin of a coordinate system
- In **rotational** motion, the **angular position** of a point on a rigid system is measured relative to the **axis of rotation**

> **Figure:** Diagram of a circle representing a rotating system with an axis at O. Labels indicate position vector, radius, point on the rotating system, angular position, arc length, and direction of rotation.

> **Caption:** ***The angular position*** *θ* ***of a point on a rigid system is measured from a reference line, here the positive x-axis, as the point rotates about an axis through O. As the point moves along its circular path, the position vector r sweeps out an angle*** *θ****, which increases in the counterclockwise direction.***

- The angular position of a point on a rigid system *θ* is measured relative to a reference line
- As the point moves, the only quantity that changes is *θ*
- The **reference line** could be a coordinate axis or another position vector
  - For example, point A is at an angle of 30° with respect to the x-axis
  - Or, point P on an extended rigid object rotates clockwise by 75° with respect to its initial position vector

##### Rotation of an extended object about a fixed reference axis

> **Figure:** Diagram showing a circular motion with points P at initial and final positions, connected to a fixed reference axis O, illustrating angular position θ.

> **Caption:** ***When a rigid, extended object rotates about an axis through the point O, its angular position is described by the angle through which a point P has rotated about that axis relative to a fixed reference axis***

- The relative nature of a point's angular position gives it a **directional** component
- As a result, angular position is a **vector** quantity with both **magnitude** and **direction**

##### Angular displacement

- **Angular displacement** is the change in angle through which a point on a rigid system rotates about a specified axis
- The angular displacement of a rotating rigid system describes the **difference in angular position** between a point's starting position vector and its finishing position vector
- This can be described by the equation:

$$
\Delta\,\theta\,=\,\theta\,-\,\theta_{0}
$$

- Where:
  - ∆*θ* = angular displacement, in *rad*
  - *θ* = final angular position, in *rad*
  - ${\mathcal{O}}_{0}$ = initial angular position, in *rad*

##### Defining angular displacement

> **Figure:** The radius drawn to a point on a rotating circle moves from A to B. The diagram marks the initial angular position, the final angular position, and their difference Δθ.

> **Caption:** ***When a point on a rotating rigid body moves from initial position A to final position B, the angular displacement*** *Δ**θ* ***is equal to the difference between the initial and final angular positions***

##### Direction of angular displacement

- Like linear displacement, angular displacement is a **vector** quantity with both **magnitude** and **direction**
  - The **direction** of a system's angular displacement can be described as **clockwise** or **counterclockwise** with respect to a given axis of rotation
  - Mathematically, either direction can be assigned as **positive** only if the opposing direction is **negative**
- For example, consider a disk rotating about an axis of rotation at its center, where counterclockwise is defined as the positive direction
  - If the disk rotates **counterclockwise**, its angular displacement is **positive**
  - If the disk rotates **clockwise**, its angular displacement is **negative**

> **Figure:** Three diagrams showing rotation of a disc with a reference line. Left: point P; center: counterclockwise path is positive θ; right: clockwise path is negative θ.

> **Caption:** ***If counterclockwise is defined as the positive direction, then when the disk rotates counterclockwise, its angular displacement relative to the reference line is positive, and negative when it rotates clockwise***

##### Units of angular displacement

- Angular displacement is measured in **radians**
- A **radian**, or rad, is the angle subtended at the center of a circle by an arc equal in length to the radius of the circle
- It can be expressed as:

$$
\theta={\frac{S}{r}}
$$

- Where:
  - *θ* = angle subtended from the center of the circle, in *rad*
  - *s* = arc length, in *m*
  - *r* = radius of the circle, in *m*

##### Definition of a radian

> **Figure:** Illustration showing a circle with radius r, an angle Δθ, and an arc length S. It states "1 rad when S = r" indicating radians measurement.

> **Caption:** ***When the angle is equal to one radian, the length of the arc (S) is equal to the radius (r) of the circle***

- Any angle in degrees can be converted into radians using the equation:

$$
\theta(\mathrm{rad})\,=\,\theta(^\mathrm{\circ})\,\times\,\frac{\pi}{180^{\circ}}
$$

- Radians are commonly written in terms of π, where:
  - 360° is equivalent to *2*π

$$
27\mathrm{O}^{\circ}\mathrm{i}\mathrm{S}\in\mathrm{ClUiVa}|\mathrm{ept}\mathrm{t}\mathrm{t}\mathrm{T}\mathrm{d}{\mathrm{~}}{\frac{\mathrm{3\,}{\bf T}}{2}}
$$

  - 180° is equivalent to π

$$
90^{\circ}{\mathrm{i}}\mathrm{S}\in\mathrm{ClM}\mathrm{i}\mathrm{V}\mathrm{d}\mathrm{S}\mp\mathrm{t}\mathrm{C}\mathrm{~}\frac{\mathrm{T}}{2}
$$

##### Examiner Tips and Tricks

You should be aware that a radian is a dimensionless unit. It is a ratio of two lengths, as the units of arc length and radius cancel. This means "rad" can be left out of a unit, so rad/s can also be written as 1/s. However, we often write "rad" after an angle measured in radians to remind ourselves that the quantity describes an angle. You still need to convert an angle in degrees into radians before using it in an equation such as

$$
\theta={\frac{s}{r}}.
$$

---

### Angular Velocity


- **Angular velocity** is the change in angular position per unit time
- In other words, it describes the rate of change of a system's angular position
- The magnitude of the angular velocity is the **angular speed**

> **Figure:** Diagram showing a circle with points A, B, and C. Line AB rotates to AC by angle Δθ. Time taken is Δt. ω = Δθ/Δt. Descriptions in boxes.

> **Caption:** ***The angular velocity*** *ω* ***is the rate at which the line AB rotates to line AC by angular displacement*** *Δ**θ*

##### Average angular velocity

- The **average angular velocity** of a rigid rotating system is the average rate at which angular position changes with respect to time
- Average angular velocity considers the initial and final states of a system over an interval of time
  - In other words, the **change in angular position** over the **time interval** for which the system rotated
- This can be expressed as an equation:

$$
\omega_{\mathrm{avg}}=\frac{\Delta\,\theta}{\Delta\,t}
$$

- Where:
  - $\omega_{\mathrm{avg}}$ = average angular velocity, in rad/s
  - ∆*θ* = angular displacement, in rad
  - ∆*t* = change in time, in s
- This can also be expressed as:

$$
\omega_{\mathrm{avg}}={\frac{\theta-\theta_{0}}{\Delta t}}
$$

- Where:
  - *θ* = final angular position, in rad
  - ${\mathcal{O}}_{0}$ = initial angular position, in rad

##### Direction of angular velocity

- Like linear velocity, angular velocity is a **vector** quantity with both **magnitude** and **direction**
  - Angular velocity acts in the **same direction** as the angular displacement
- For example, consider a disk rotating about an axis of rotation at its center, where counterclockwise is defined as the positive direction
  - If the disk rotates **counterclockwise**, its angular velocity is **positive**
  - If the disk rotates **clockwise**, its angular velocity is **negative**

> **Figure:** Two diagrams show counterclockwise (left, positive direction) and clockwise (right, negative direction) rotations with labeled angles, reference lines, and rotational arrows.

> **Caption:** ***If counterclockwise is defined as the positive direction, then when the disk rotates counterclockwise, its angular velocity is positive, and negative when it rotates clockwise***

##### Units of angular velocity

- Angular velocity is measured in **radians per second** or rad/s
  - Since radians can be omitted, it can also be written as 1/s
- It is also sometimes expressed in units of **revolutions per minute**, or rpm
- The rotation angle for one complete revolution is equal to

$$
1\text{ revolution}=360^{\circ}=2\pi\,\mathrm{rad}
$$

- Therefore, to convert from rpm to rad/s, multiply by 2π radians per revolution and divide by 60 seconds per minute:

$$
\omega\,(\mathrm{rad/s})\,=\,\omega\,(\mathrm{ppm})\times\frac{2\,\pi\,\mathrm{rad}}{60\,\mathrm{s}}
$$

##### Worked Example

What is the angular velocity, in rad/s, of a flywheel that spins at a rate of 1200 rpm?

**Answer:**

**Step 1: List the known quantities**

- Rate of rotation = 1200 rpm
  - This means the flywheel completes 1200 revolutions per minute

**Step 2: Convert from rpm to rad/s**

- There are 2π radians in one complete revolution and 60 seconds in one minute, so its angular velocity is:

$$
\omega\,=\,1200\times\frac{2\,\pi}{60}\,=\,40\,\pi
$$

$$
\omega\,=\,126\,\mathrm{rad/}\,\mathrm{s}
$$

---

### Angular Acceleration


- **Angular acceleration** is the change in angular velocity per unit time
- In other words, it describes the rate of change of a system's angular velocity

##### Average angular acceleration

- The **average angular acceleration** of a rigid rotating system is the average rate at which the angular velocity changes with respect to time
- Average angular acceleration considers the **initial** and **final** states of a system over an interval of time
  - In other words, the **change in angular velocity** over the **time interval** for which the angular acceleration occurred
- This can be expressed as an equation:

$$
\alpha_{\mathrm{avg}}=\,\frac{\Delta\,\omega}{\Delta\,t}
$$

- Where:
  - $\alpha_{\mathrm{avg}}$ = average angular acceleration, in rad/s2
  - ∆*ω* = change in angular velocity, in rad/s
  - ∆*t* = change in time, in s
- This can also be expressed as:

$$
\alpha_{\mathrm{avg}}={\frac{\omega-\omega_{0}}{\Delta t}}
$$

- Where:
  - *ω* = final angular velocity, in rad/s
  - ${\mathcal{O}}_{0}$ = initial angular velocity, in rad/s

##### Direction of angular acceleration

- Like linear acceleration, angular acceleration is a **vector** quantity with both **magnitude** and **direction**
- Therefore, an angular acceleration can be due to:
  - a change in the **magnitude** of a system's angular velocity (i.e. angular speed)
  - a change in the **direction** of rotation
- Since angular acceleration is a vector quantity, it can have a **positive** or **negative** value
- However, the negative or positive value of angular acceleration does **not** always describe whether the system is rotating faster or slower
  - The ± sign of an **angular position** value describes **where** a point on a system is in relation to the reference line
  - The ± sign of an **angular velocity** value describes the **direction** in which the system is rotating
  - The ± sign of an angular acceleration value only consistently describes the **direction** of the **angular acceleration vector**
- For example, consider a disk rotating about an axis of rotation at its center, where counterclockwise is defined as the positive direction
  - If the disk rotates counterclockwise at a **constant** rate:
    - its angular speed is **unchanged**
    - its angular velocity is **positive** and **constant**
    - its angular acceleration is **zero**
  - If the disk is made to spin **faster**:
    - its angular speed **increases**
    - its angular velocity is **positive** and **increasing**
    - its angular acceleration is **positive**
  - If the disk is made to spin **slower**:
    - its angular speed **decreases**
    - its angular velocity is **positive** and **decreasing**
    - its angular acceleration is **negative**
  - If the disk is made to rotate in the **opposite** direction (**clockwise**) at an increasing rate:
    - at the instant the disk changes direction, its angular speed is momentarily **zero** before it **increases**
    - its angular velocity is **negative** and becoming **more negative** (its magnitude increases)
    - its angular acceleration is **negative**
- Angular velocity and angular acceleration do **not** always point in the same direction
  - The direction of the angular acceleration is set by the net torque, so if the net torque reverses, the angular acceleration reverses at that instant
  - The angular velocity cannot change instantly, so just after the net torque reverses, the system is still rotating in its original direction
  - For a short time after this, the angular velocity and angular acceleration point in **opposite** directions
- A large angular velocity does **not** mean a large angular acceleration
  - For example, a disk rotating quickly at a constant rate has a large angular velocity but zero angular acceleration

##### Units of angular acceleration

- Angular acceleration is measured in **radians per second squared** or rad/s2
  - Since radians can be omitted, it can also be written as 1/s2
- Angular acceleration is sometimes given in other units, such as revolutions per second squared
  - Convert these into rad/s2 before using them in equations

##### Worked Example

What is the average angular deceleration of a spinning top that spins at a frequency of 12 Hz and comes to rest in 50 s?

**Answer:**

**Step 1: List the known quantities**

- Frequency, *f* = *12 Hz*
  - This means the spinning top completes 12 revolutions every second
- Final angular velocity, *ω* = *0 rad*/*s*
- Time taken, ∆*t* = *50 s*

**Step 2: Calculate the initial angular velocity of the spinning top**

- There are 2π radians in one complete revolution, so the initial angular velocity is:

$$
\omega_{_0}\,=\,12\times2\,\pi=\,24\,\pi\,\mathrm{rad/s}
$$

**Step 3: Calculate the average angular deceleration of the spinning top**

- The average angular acceleration is equal to the average rate of change of angular velocity

$$
\alpha_{\mathrm{avg}}={\frac{\Delta\,\omega}{\Delta\,t}}\,=\,{\frac{\omega\,-\,\omega_{0}}{\Delta\,t}}
$$

$$
\alpha_{\mathrm{avg}}={\frac{0-24\,\pi}{50}}\,=\,-\,1.5\,\mathrm{rad/s^{2}}
$$

- The angular acceleration is negative because the spinning top is slowing down, so its average angular deceleration is:

$$
\alpha_{\mathrm{avg}}=1.5\,\mathrm{rad/s^{2}}
$$

---

### Connecting Linear & Rotational Motion


- The **rotational quantities** that describe a point on a rotating rigid body can be related to their corresponding **linear quantities**

##### Summary of linear and angular variables

> **Figure:** Table for Connecting Linear & Rotational Motion. Variable Linear variable Angular variable; displacement s θ; velocity v ω; acceleration a α

##### Linear and angular displacement

- For a point on a rigid system that rotates about a fixed axis of rotation, the linear distance traveled by the point is given by:

$$
\Delta s\,=\,r\Delta\,\theta
$$

- Where:
  - ∆*s* = linear distance traveled by the point, in *m*
  - ∆*θ* = angular displacement of the point, in *rad*
  - *r* = distance from a fixed axis of rotation, in *m*

> **Figure:** Diagram showing rotational motion with labeled elements: axis of rotation, radius (r), angular displacement (Δθ), linear distance (arc length Δs), and direction of rotation.

> **Caption:** ***Using the definition of a radian, the linear distance*** *Δ****s traveled by a point on a rotating rigid system can be related to the angular displacement*** *Δ**θ*

##### Linear and angular velocity

- The **linear velocity** of a **point** on a rotating rigid body is equal to the linear distance traveled by the point divided by the time ∆*t*

$$
V=~\frac{\Delta\,s}{\Delta\,t}\:=\:\frac{r\Delta\,\theta}{\Delta\,t}
$$

- The **angular velocity** of the **system** is equal to the rate of change of angular displacement

$$
{\boldsymbol{\omega}}={\frac{\Delta\,\theta}{\Delta\,t}}
$$

- Therefore, the linear speed of a point is related to the angular speed of the system by the equation:

$$
V=~r\omega
$$

- Where:
  - *v* = linear speed of a point, in *m*/*s*
  - *ω* = angular speed of the system, in *rad*/*s*
  - *r* = distance from a fixed axis of rotation, in *m*
- For a rigid system, all points within that system have the **same angular velocity**
  - However, **not** all points have the same linear velocity
- The relationship above tells us the linear velocity of a point:
  - **increases** with distance from the axis of rotation
  - has a **maximum** value at the radius of the system
  - is **zero** at the axis of rotation
- The linear velocity of a point on a rigid rotating body is also known as its **tangential velocity**
  - This is because the instantaneous direction of the velocity is always along a tangent to the point's circular path

> **Figure:** Diagram of a rotating circle showing angular velocity (ω) as constant. Linear velocity (v) varies with distance from the axis, greatest at the circumference.

> **Caption:** ***All points on the rigid object will have the same angular velocity, but not the same linear velocity***

##### Linear and angular acceleration

- The tangential acceleration of a **point** on a rotating rigid body is equal to the rate of change of linear speed at that point

$$
a_{_T}=\frac{\Delta\,v}{\Delta\,t}\,=\,\frac{r\Delta\,\omega}{\Delta\,t}
$$

- The **angular acceleration** of the **system** is equal to the rate of change of angular velocity

$$
\alpha=\,\frac{\Delta\,\omega}{\Delta\,t}\,
$$

- Therefore, the tangential acceleration of a point is related to the angular acceleration of the system by the equation:

$$
a_{T}=\,m
$$

- Where:
  - ${d}_{T}$ = tangential acceleration of a point, in $\operatorname{I\!D}S^{2}$
  - *α* = angular acceleration of the system, in $\mathrm{rad/s^{2}}$
  - *r* = distance from a fixed axis of rotation, in *m*
- For a rigid system, all points within that system have the **same angular acceleration**

##### Examiner Tips and Tricks

While there are many similarities between the quantities used in this topic and those used in the circular motion topic, make sure you are clear on the distinctions between them. For example, **angular** acceleration and **centripetal** acceleration are **not** the same thing.

---

### Rotational Kinematics Equations


- Rotating systems in a state of **constant angular acceleration** can be described by three **rotational kinematics equations**
- These are analogous to the linear kinematic equations
  - Each of the three rotational kinematics equations is listed on the equation sheet and is provided in the exam
- For all of these equations, the following conditions apply:
  - **angular acceleration is constant**
  - **motion is relative to an axis of rotation**
- For all these equations:
  - Time interval, ∆*t* = *t* (i.e. the timer is assumed to start from zero, ${t}_{0}=0$)
  - Change in angular velocity, $\Delta\,\omega\,=\,\omega\,-\,\omega_{0}$
  - Angular displacement, $\Delta\,\theta\,=\,\theta\,-\,\theta_{0}$

##### Rotational kinematics equation 1

- This equation is used **when angular displacement is not required**

$$
{\boldsymbol{\omega}}\,=\,\omega_{0}\,+\,\alpha t
$$

- Where:
  - *ω* = final angular velocity, in rad/s
  - ${\mathcal{O}}_{0}$ = initial angular velocity, in rad/s
  - *α* = angular acceleration, in rad/s2
  - *t* = time interval, in s

##### Rotational kinematics equation 2

- This equation is used **when final angular velocity is not required**

$$
\theta=\,\theta_{_0}\,+\,\omega_{_0}t\,+\,\frac{1}{2}\alpha t^{2}
$$

- Where:
  - *θ* = final angular position, in rad
  - ${\mathcal{O}}_{0}$ = initial angular position, in rad
  - ${\mathcal{O}}_{0}$ = initial angular velocity, in rad/s
  - *α* = angular acceleration, in rad/s2
  - *t* = time interval, in s

##### Rotational kinematics equation 3

- This equation is used **when time is not required**

$$
\omega^{2}\,=\,\omega_{0}^{2}\,+\,2\alpha\bigl(\theta\,-\,\theta_{0}\bigr)
$$

- Where:
  - *ω* = final angular velocity, in rad/s
  - ${\mathcal{O}}_{0}$ = initial angular velocity, in rad/s
  - *α* = angular acceleration, in rad/s2
  - $\theta-\theta_{0}=\Delta\,\theta$ = angular displacement, in rad

##### Other helpful equations in rotational kinematics

- Angular displacement can be calculated using angular velocity and time **when angular acceleration is not required**

$$
\Delta\,\theta=\,\frac{1}{2}\bigl(\omega_{0}\,+\,\omega\bigr)t
$$

- Where:
  - ∆*θ* = angular displacement, in rad
  - ${\mathcal{O}}_{0}$ = initial angular velocity, in rad/s
  - *ω* = final angular velocity, in rad/s
  - *t* = time interval, in s
- Final angular position can be calculated **when initial angular velocity is not required** using the following equation:

$$
\theta=\,\theta_{_0}\,+\,\omega t-\,\frac{1}{2}\,\alpha t^{2}
$$

- Where:
  - *θ* = final angular position, in rad
  - ${\mathcal{O}}_{0}$ = initial angular position, in rad
  - *ω* = final angular velocity, in rad/s
  - *α* = angular acceleration, in rad/s2
  - *t* = time interval, in s

##### Table of rotational kinematics equations

> **Figure:** Table for Rotational Kinematics Equations. Linear equation Rotational equation Quantity not required; vx = vx0 + axt ω = ω0 + αt ∆θ; x = x0 + vx0t + 1; 2 axt2 θ = θ0 + ω0t + 1; 2 αt2 ω; 2 = vx0 2 + 2ax( ) x −x0 ω2 = ω0; 2 + 2α( ) θ −θ0 t; vx; ∆x = 1; 2 ( ) vx0 + vx t ∆θ = 1; 2 ( ) ω0 + ω t α; x = x0 + vxt −1; 2 axt2 θ = θ0 + ωt −1; 2 αt2 ω0

##### Worked Example

The turntable of a record player spins at an angular velocity of 45 rpm just before it is turned off. Its rotation then decelerates at a rate of 0.8 rad/s2.

Determine the number of rotations the turntable completes before it comes to rest.

**Answer:**

**Step 1: List the known quantities**

- Taking the initial direction of rotation as positive
- Final angular velocity, *ω* = *0*
- Initial angular velocity, $\omega=45\,\mathrm{rpm}$
- Angular acceleration, $\alpha=\,-\,0.8\,\mathrm{rad/}\,\mathrm{s}^{2}$

**Step 2: Convert the angular velocity from rpm to rad/s**

- One revolution corresponds to a rotation angle of *2*π radians
- Therefore, the initial angular velocity is:

$$
\omega_{0}\,=\,45\times\frac{2\,\pi}{60}\,=\,\frac{3\,\pi}{2}\,\mathrm{rad/s}
$$

**Step 3: Choose the relevant rotational kinematics equation**

- The question asks for the number of rotations completed, which is equal to the ratio

$$
N_{\mathrm{rot}}=\frac{\Delta\theta}{2\pi}
$$

- Therefore, the quantity we need to calculate is ∆*θ*
- The quantities we know are *ω*, ${\mathcal{O}}_{0}$ and *α*

The quantity not required is $t$. The relation used is $\omega^{2}=\omega_0^{2}+2\alpha(\theta-\theta_0)$.

**Step 4: Rearrange the equation**

$$
0\,=\,\omega_{0}^{2}\,+\,2\alpha\bigl(\theta\,-\,\theta_{0}\bigr)
$$

$$
-2\alpha\bigl(\theta-\,\theta_{0}\bigr)=\,\omega_{0}^{2}
$$

$$
\theta-\,\theta_{_0}=\,-\,\frac{\omega_{_0}^{2}}{2\alpha}
$$

- Since angular displacement is $\Delta\,\theta\,=\,\theta\,-\,\theta_{0}$

$$
\Delta\,\theta=\ -\,\frac{\omega_{0}^{2}}{2\alpha}
$$

**Step 5: Substitute the known values and calculate the angular displacement**

$$
\Delta\,\theta\,=\,-\,\frac{(\frac{3\,\pi}2)^{2}}{2\times(-0.8)}\,=\,13.88\,\,\mathrm{rad}
$$

**Step 6: Determine the number of rotations completed**

- There are *2*π radians in one rotation
- Therefore, the number of rotations completed is

$$
\frac{\Delta\theta}{2\pi}=2.2
$$

- This means the turntable spins 2.2 times before coming to rest

---

### Rotational Kinematics Graphs


- Graphs of **angular displacement**, **angular velocity**, and **angular acceleration** as functions of time can be used to find the relationships between those quantities
- These graphs can be interpreted in the same way as graphs of linear motion

> **Figure:** Graphs of angular displacement, angular velocity and angular acceleration against time. The slope of the angular displacement graph equals the angular velocity, and the slope of the angular velocity graph equals the angular acceleration. The area under the angular velocity graph, one half omega delta t, equals the angular displacement, and the area under the angular acceleration graph, alpha delta t, equals the change in angular velocity.

> **Caption:** ***Graphs of angular displacement, angular velocity and angular acceleration as functions of time***

##### Angular position versus time graphs

- Angular position versus time graphs are used to show the change in angular position or angular displacement of a system over time
- On an **angular position versus time** graph:
  - the **slope** equals the **angular velocity**
  - the **area** under the curve does not represent anything
  - the **y-intercept** equals the **initial angular position**
  - a **constant slope** represents a **constant angular velocity**
  - a **curved** line represents an **angular acceleration**
  - a **positive slope** represents **angular velocity** in the **positive direction**
  - a **negative slope** represents **angular velocity** in the **negative direction**
  - a **zero** slope (horizontal line) represents a state of **rest** (no rotation)

> **Figure:** Three angular position versus time graphs: constant angular velocity (straight line), constant angular acceleration (curve) and increasing angular acceleration (curve that becomes steeper more and more quickly).

> **Caption:** ***Constant angular velocity, constant angular acceleration, and increasing angular acceleration on an angular position versus time graph***

##### Angular velocity versus time graphs

- Angular velocity versus time graphs are used to show the change in angular velocity of a system over time
- On an **angular velocity versus time** graph:
  - the **slope** equals **angular acceleration**
  - the **area** under the curve is equal to the **angular displacement**
  - the **y-intercept** equals the **initial angular velocity**
  - a **constant slope** represents **constant angular acceleration**
  - a **curve** represents **nonconstant angular acceleration**
  - a **positive** slope represents **angular acceleration** in the **positive direction**
  - a **negative** slope represents **angular acceleration** in the **negative direction**
  - a **zero** slope (horizontal line) represents **constant angular velocity**

> **Figure:** Three angular velocity-time graphs showing constant angular velocity as a horizontal line, constant angular acceleration as a constant slope, and increasing angular acceleration as an upward curve with labeled axes for angular velocity and time.

> **Caption:** ***Constant angular velocity, constant angular acceleration, and increasing angular acceleration on an angular velocity versus time graph***

##### Angular acceleration versus time graphs

- Angular acceleration versus time graphs are used to show the change in the angular acceleration of a system over time
- On an **angular acceleration versus time** graph:
  - the slope does not represent anything
  - the **area** under the curve equals the **change** in **angular velocity**
  - the **y-intercept** equals the **initial angular acceleration**
  - a **zero slope** (horizontal line) represents **constant angular acceleration**

> **Figure:** Three angular acceleration vs time graphs: flat line at zero for constant angular velocity, flat line above zero for constant angular acceleration, and a positive slope line for increasing angular acceleration.

> **Caption:** ***Constant angular velocity, constant angular acceleration, and increasing angular acceleration on an angular acceleration versus time graph***

---

## Torque

### Defining Torque


##### What is torque?

- **Torque** is the rotational analog of force
- In the same way that a **net force** causes **linear** acceleration, a **net torque** causes **angular** acceleration
- A torque is produced when a force is applied at a distance from an axis of rotation and can cause a change in rotational motion
  - The component of the force that causes the torque is **perpendicular** to the lever
  - The perpendicular distance from the axis of rotation to the line of action of the force is called the **lever arm**
- This means that a force applied at the pivot, or axis of rotation, will **not** produce a torque
- A force whose line of action passes through the axis of rotation also produces **no torque**, because its lever arm is zero
  - For example, for a wheel rolling on the ground, the gravitational force and the normal force on the wheel exert no torque about its center

##### Torque exerted on a closing door

> **Figure:** Diagram of a door being closed: hinge (axis of rotation), door, the distance r from the hinge to the handle, the applied force at an angle to the door, the lever arm as the perpendicular distance from the hinge to the force's line of action, and the torque and rotational motion as curved arrows.

> **Caption:** ***When a force is applied to a lever (e.g. a door), a torque is exerted about the axis of rotation (i.e. the door's hinge)***

- The **magnitude** of a torque depends on
  - the magnitude of the applied **force**
  - the **distance** from the axis of rotation to the point of application of the force
  - the **angle** between the position vector and the force vector

> **Figure:** Diagram showing three scenarios of force applied to a door with varying distances and angles from the axis of rotation to illustrate torque.

> **Caption:** ***The largest magnitude of torque is produced when a force is applied furthest from the axis of rotation and perpendicular to the lever***

##### Torque equation

- **Torque** is the product of the force and the perpendicular distance from the axis of rotation to the line of action of the force (the lever arm)
- The magnitude of the torque exerted on a rigid system by a force is:

$$
\tau=\,r_{\perp}F=\,r F\sin\theta
$$

- Where:
  - *τ* = magnitude of the torque, in *N* ·*m*
  - ${T_{\perp}}_{\perp}$ = lever arm, the perpendicular distance from the axis of rotation to the line of

action of the force, in m

  - *F* = magnitude of the applied force, in *N*
  - *r* = distance from the axis of rotation to the point where the force is applied, in m
  - *θ* = angle between the applied force and the line from the axis of rotation to the point where the force is applied, in °
- *r* is not the lever arm: the lever arm is $r_{\perp}\,=\,r\,\mathrm{sin}\,\theta$
  - Using the lever arm and *sin θ* together counts the angle twice

##### Torque of a perpendicular force

> **Figure:** Diagram of a spanner illustrating torque, showing pivot point, applied force direction, distance from pivot to force, and perpendicular force application.

> **Caption:** ***A maximum torque is produced when a force applied is at right angles to the distance between the pivot and the point of application of the force.***

##### Torque of a nonperpendicular force

> **Figure:** A bicycle pedal rotating around an axis, with labeled parts: axis of rotation, line of action, force (F), radius (r), and angle (θ) between force and arm of the mechanism.

> **Caption:** ***The torque applied by a cyclist on a bicycle pedal is equal to the product of the applied force F and the perpendicular distance between the line of action of the force and the axis of rotation r sin*** *θ*

Torque is greatest when force is perpendicular to the lever arm ($\theta=90^{\circ}$), as in $\tau=rF\sin\theta$.

$$
{\boldsymbol{\tau}}=\ F_{T}
$$

- As a result, the same force is **less effective** when applied at nonperpendicular angles
- For a string wrapped around a pulley or the rim of a wheel, the force is tangent to the rim, so *θ* = *90*° and the lever arm equals the radius

##### Effect of angle on torque

> **Figure:** Diagram showing the relationship between force, angle, and torque on a wrench. As the angle decreases from 90 degrees, torque reduces, eventually approaching zero.

> **Caption:** ***The force produces a maximum torque when applied perpendicular to the arm of the wrench. The same force is less effective when applied at non-perpendicular angles***

##### Worked Example

The forces acting on a bicycle pedal at different positions during a ride are shown in the diagram below. The distance from the pedal to the axis of rotation is 24 cm.

In which of the following positions is the magnitude of the torque the greatest?

> **Figure:** Diagrams A, B, C, and D show gears with varying forces (400 N, 90 N, 75 N, 150 N) applied at different angles (60°, 30°) to the attached levers.

**Answer:**

The correct answer is B

**Step 1: Analyze the scenario**

  - The magnitude of torque on a rigid system is:

$$
\tau=\,F r\sin\theta
$$

  - The maximum torque is exerted when *θ* = *90*°, where *θ* is the angle between the force and the line from the axis of rotation to the pedal
  - In each case, the distance from the axis of rotation to the pedal is the same, *r* = 24 cm = 0.24 m

**Step 2: Eliminate incorrect options**

  - In position **A**: *F* = 400 N and *θ* = 0°, so:

$$
\tau=0.24\times400\times\sin0^{\circ}=0
$$

  - This means when the force is parallel to the line from the axis of rotation to the pedal, **no torque** is exerted on the pedal
  - Therefore, when the pedal is in this position, no amount of pushing down will produce any change in its rotational motion

**Step 3: Deduce the correct answer**

- In position **B**: *F* = 90 N and *θ* = 90°, so:

$$
\tau=0.24\times90\times\sin90^{\circ}\,=\,21.6\ \mathrm{N}\cdot\mathrm{m}
$$

- In position **C**: *F* = 75 N and *θ* = 60°, so:

$$
\tau=0.24\times75\times\sin60^{\circ}\,=\,15.6\ \mathrm{N}\cdot\mathrm{m}
$$

- In position **D**: *F* = 150 N and *θ* = 30°, so:

$$
\tau=0.24\times150\times\mathrm{sin}\,30^{\circ}=\,18.0\,\,\mathrm{N}\cdot\mathrm{m}
$$

- The largest torque occurs in position **B**

##### Examiner Tips and Tricks

You should know that torque is a vector quantity. However, in the AP Physics 1 exam, you will only need to consider whether it produces clockwise or counterclockwise motion, and then use vector conventions to calculate the magnitude of torque accordingly. The direction of torque is beyond the scope of the course and will not be tested.

---

### Force Diagrams & Torque


- Torques can be described using **force diagrams**
- Similar to free-body diagrams, force diagrams can be used to represent
  - the relative **magnitude** of force vectors by the **length** of an arrow
  - the relative **direction** of force vectors by the **direction** of an arrow
- The main difference between free-body diagrams and force diagrams is
  - free-body diagrams represent objects as **point particles**
  - force diagrams represent objects as **rigid systems**
- Force diagrams are very useful for analyzing the torques exerted on a rigid system, because
  - they depict the location at which forces are exerted on a system relative to the axis of rotation
  - they can be used to predict the rotational motion of a system

##### Representing forces on a pulley system

> **Figure:** Diagram showing a pulley system with blocks of masses m1 and m2. Free-body diagrams for each block and the pulley, illustrating forces.

> **Caption:** ***Forces on a pulley system can be represented using free-body diagrams for the suspended masses, and a force diagram for the rotating pulley***

##### Worked Example

A uniform rod of mass *M* and length *L* is attached to a vertical support by a frictionless hinge that allows the rod to swing up or down, as shown in the figure.

A block of mass *m* is suspended from the right end of the rod. The same point is supported by a cord that makes an angle of 30° with the rod.

> **Figure:** Diagram of a horizontal beam attached to a vertical pole with a hinge. A diagonal cable at 30° supports the beam which has a mass M and length L. A mass m hangs at the beam's end.

On the diagram below, draw and label arrows that represent the forces that are exerted on the rod. Each force in your diagram must be represented by a distinct arrow starting on, and pointing away from, the point at which the force is exerted on the rod.

> **Figure:** The isolated rod from the previous diagram for drawing the force diagram on.

**Answer:**

**Step 1: Identify the forces acting on the rod**

- Four forces act on the rod:
  - ${\boldsymbol{F}}_{H}$ = the force exerted on the rod by the hinge, directed up and to the right
  - (angle unknown)
  - *T* = the tension in the cord, directed up and to the left from the right end of the rod at 30°
  - *Mg* = the weight of the rod, directed downward from the center of mass of the rod
  - *mg* = the force exerted on the rod by the block (through its string), directed downward from the right end of the rod, equal in magnitude to the weight of the block

**Step 2: Draw and label each force vector**

- Each arrow should start on the rod at the point where that force is exerted and point away from it

> **Figure:** Force diagram of the horizontal rod with four forces: F_H from the hinge end, up and to the right; T from the right end, up and to the left; Mg down from the center; mg down from the right end.

##### Examiner Tips and Tricks

When a block hangs from a rigid object, the force on the object at that point is exerted by the string holding the block: it is the tension in that string. Avoid labeling it as the weight of the block, which is the force exerted on the block by Earth. The two forces are equal in magnitude only while the block is at rest or moving at constant velocity.

---

## Rotational Inertia

### Rotational Inertia


- In linear motion, the resistance to a change of motion, i.e. linear acceleration, is known as inertia
  - The more mass an object has, the greater its inertia
- When a rigid system has rotational motion relative to a specified axis of rotation, its distribution of mass around that axis must be considered
  - This is described by its **rotational inertia**
- The **rotational inertia** of a rigid system is a measure of its resistance to changes in rotation, related to the mass of the system and the distribution of that mass relative to the axis of rotation
- Rotational inertia is measured in $\ker\operatorname{m^{2}}$
- The rotational inertia of a body depends on:
  - its **mass**
  - how that mass is **distributed** relative to the axis (its shape and density)
  - the **position** and **orientation** of the axis of rotation
- For example, the rotational inertia of a rod is different for each of the following axes of rotation:
  - about its **long axis**
  - about an axis **perpendicular to the rod through its center of mass**
  - about an axis **perpendicular to the rod through one end**

> **Figure:** Diagram showing the difference in rotational inertia for a thin rod about different axes of rotation. Formulas: I = (1/2)mr², I = (1/12)mL², I = (1/3)mL².

> **Caption:** ***The rotational inertia of a body can change depending on the position and orientation of the axis of rotation. The more rotational inertia an object has, the harder it is to change its***

> **Caption:** ***rotation, i.e. the smaller its angular acceleration for a given net torque***

##### Examiner Tips and Tricks

Make sure you are clear on the difference between linear motion and rotational motion here. In linear motion, only the total mass matters. In rotational motion, where that mass sits relative to the axis of rotation matters too, so two objects with the same mass can have very different rotational inertias.

##### Rotational inertia equation

- The rotational inertia of an object is equal to:

$$
I=\,m r^{2}
$$

- Where:
  - *I* = rotational inertia, in $\mathrm{kg}\cdot\mathrm{m^{2}}$
  - *m* = mass of the object, in *kg*
  - *r* = perpendicular distance from an axis of rotation, in *m*
- This equation applies to objects which can be considered as a point mass
- Rotational inertia depends on the **square** of the distance from the axis of rotation
  - For example, doubling *r* makes *I* four times larger, while doubling *m* only doubles it

##### Total rotational inertia of a system

- The total rotational inertia of a system about an axis is equal to the sum of the rotational inertias of each object about that axis:

$$
I_{\mathrm{total}}=\sum_i m_i r_i^{2}
$$

- The rotational inertias of some common extended, rigid bodies are shown below:

##### Rotational inertia of extended rigid systems

> **Figure:** Diagrams showing the rotational inertia of common objects, each with its formula: solid sphere, hollow sphere, solid cylinder about its central axis, solid cylinder about a perpendicular axis through its center, rectangular plate, disk, hoop and hollow cylinder.

> **Caption:** ***Rotational inertia of common extended rigid bodies, where R represents radius and L represents length, as shown***

- Extended rigid bodies may have the same shape but different rotational inertia
- For example, a hollow cylinder and a solid cylinder of the same mass and radius have **different** rotational inertia
  - The hollow cylinder has **more** rotational inertia as its mass is distributed further from the axis of rotation
  - The solid cylinder has **less** rotational inertia as its mass is distributed closer to the axis of rotation

##### Worked Example

A rigid system comprises a vertical support post and two horizontal rods of negligible mass. Two objects of mass *m* are attached to the ends of the upper horizontal rod of length *2r*, and two objects of mass *2m* are attached to the ends of the lower horizontal rod of length *4r*.

> **Figure:** Diagram of a vertical post with two horizontal rods. The upper rod has an object of mass m at a distance r on each side of the post; the lower rod has an object of mass 2m at a distance 2r on each side.

**(A)** Calculate the total rotational inertia of the rigid system.

**(B)** Do the two upper objects make a greater, lesser, or equal contribution to the total rotational inertia of the system than the two lower objects?

**Answer:**

**(A)**

**Step 1: Analyze the scenario**

- The total rotational inertia of the rigid system is the sum of
  - the rotational inertia of two upper objects about the vertical rod
  - the rotational inertia of the two lower objects about the vertical rod

**Step 2: Calculate the rotational inertia of the upper objects**

Each object has mass $m$. For each of the two upper objects, the perpendicular distance from the axis is $r$.

$$
{\cal I}_{\mathrm{upper}}=\;m r^{2}\,+\,m r^{2}\,=\,2m r^{2}
$$

**Step 3: Calculate the rotational inertia of the lower objects**

- The mass of each object is *2m*

Each lower object is $2r$ from the rotational axis.

$$
I_{\mathrm{lower}}=2m(2r)^{2}\,+\,2m(2r)^{2}\,=\,16m r^{2}
$$

**Step 4: Calculate the total rotational inertia of the system**

$$
I_{\mathrm{tot}}=\,I_{\mathrm{upper}}+\,I_{\mathrm{lower}}
$$

$$
I_{\mathrm{tot}}=2m r^{2}+\;16m r^{2}
$$

$$
I_{\mathrm{tot}}=\mathrm{\bf~1}8m r^{2}
$$

**(B)**

**Step 1: Analyze the scenario**

- The proportion of rotational inertia contributed by the two **upper** objects is given by:

$$
\frac{I_{\mathrm{upper}}}{I_{\mathrm{tot}}}\,=\,\frac{2m r^{2}}{18m r^{2}}\,=\,0.11\,\approx\,1\,9_{0}
$$

- The proportion of rotational inertia contributed by the two **lower** objects is given by:

$$
\frac{I_{\mathrm{lower}}}{I_{\mathrm{tot}}}\:=\:\frac{16m r^{2}}{18m r^{2}}\:=\:0.89\approx\:899_{0}
$$

**Step 2: Compare the contribution of the rotational inertias**

- The two upper objects make a **lesser** contribution to the total rotational inertia of the system than the two lower objects

##### Examiner Tips and Tricks

For the AP Physics 1 exam, you will only be expected to calculate the rotational inertia for systems of five or fewer objects arranged in a two-dimensional configuration.

You will never be expected to memorize the rotational inertia of different extended rigid systems, as they will **always** be given in an exam question where required. However, you should be able to explain qualitatively which objects have a greater or lesser rotational inertia, given they have equal mass and radius. For example, for a hoop, a solid disk, and a solid sphere:

$$
{\cal I}_{\mathrm{hoop}}>\;{\cal I}_{\mathrm{disk}}>\;{\cal I}_{\mathrm{sphere}}
$$

---

### Parallel Axis Theorem


- The rotational inertia of a rigid system can change depending on the **position** and **orientation** of its rotational axis
  - The **minimum** rotational inertia in a given plane is always about the axis which passes through the system's center of mass
- A rigid system may **not** always rotate about an axis passing through its center of mass
  - As a result, the rotational inertia will always be **greater** than if the axis passed through the system's center of mass
- The rotational inertia about an axis that is parallel to an axis passing through the center of mass can be calculated using the **parallel axis theorem**

$$
I^{'}=\ I_{\mathrm{cm}}+\ M d^{2}
$$

- Where:
  - $I_{\mathrm{cm}}$ = rotational inertia about an axis passing through the system’s center of mass, in

kg·m2

  - *I*' = rotational inertia about an axis parallel to the axis through the center of mass, in

kg·m2

  - *M* = mass of the system, in *kg*
  - *d* = distance between the rotational axis and the system’s center of mass, in m
- This means that the rotational inertia of a system will be the **same** when rotating about any parallel axis at an **equal distance** from the center of mass

##### Rotational inertia around a parallel axis

> **Figure:** Diagram of an irregularly shaped object rotating about an axis I' (a rod). A parallel dashed axis, I_cm, passes through the center of mass, a distance d away.

> **Caption:** ***The rotational inertia about another axis that is parallel to the axis through the center of mass, at a distance d from the object’s center of mass, can be determined using the parallel axis theorem***

##### Worked Example

The rotational inertia of a rod of mass *M* and length *L* rotating about its center of

The rotational inertia of a uniform rod about its center is $I_{\mathrm{center}}=\frac{1}{12}ML^{2}$.

rotating about one of its ends?

$$
I_{\mathrm{end}}=\frac{1}{3}ML^{2}
$$

$$
\mathrm{B.}\;\frac13ML^2
$$

$$
\mathrm{C.}\;\frac16ML^2
$$

$$
\mathrm{D.}\frac{1}{12}M L^{2}
$$

**Answer:**

The correct answer is B

**Step 1: Determine the distance between the center of mass and the parallel axis**

$$
d={\frac{L}{2}}
$$

**Step 2: Apply the parallel axis theorem to the rod**

$$
I^{\prime}\,=\,I_{\mathrm{cm}}\,+\,M d^{2}
$$

$$
I^{\prime}\,=\,{\frac{1}{12}}\,M L^{2}\,+\,M\biggl({\frac{L}{2}}\biggr)^{2}
$$

$$
{\cal I}^{\prime}\,=\,\frac{1}{12}M L^{2}\,+\,\frac{1}{4}\,M L^{2}
$$

$$
l^{\prime}\,=\,{\frac{1}{3}}\,M L^{2}
$$

##### Worked Example

Two solid spheres form a dumbbell when attached to each end of a thin uniform rod. The dumbbell rotates with the center of mass of each sphere at a distance of 22 cm

from the axis of rotation, as shown in the diagram.

The rod has a mass of 150 g. Each sphere has a radius of 4 cm and a mass of 750 g.

> **Figure:** A barbell has two weights, each 22 cm from its central rotation axis. A curved arrow indicates the direction of rotation.

$$
I_{\mathrm{rod,center}}=\frac{1}{12}mL^{2}
$$

The rotational inertia of a solid sphere about its center is $I=\frac25MR^2$.

**(A)** Calculate the total rotational inertia of the dumbbell arrangement.

**(B)** Determine the proportion of rotational inertia the thin rod contributes to the dumbbell arrangement.

**Answer:**

**(A)**

**Step 1: Analyze the scenario**

  - The total rotational inertia of the dumbbell is the sum of
    - the rotational inertia of each solid sphere about the center of the rod
    - the rotational inertia of the thin rod about its center

**Step 2: Calculate the rotational inertia of each sphere**

  - The rotational inertia of a solid sphere about its own **center of mass** is

$$
I_{\mathrm{sphere,em}}={\frac{2}{5}}M R^{2}
$$

  - The rotational inertia of each sphere about the center of the rod can be found using the **parallel axis theorem**

$$
I_{\mathrm{sphere}}=I_{\mathrm{spherc.}}\ +\ M d^{2}
$$

  - The mass of each sphere is *M* = *750 g* = *0*.*75 kg*
  - The radius of each sphere is *R* = *4 cm* = *0*.*04 m*
  - The distance between the rotational axis and each sphere is *d* = *22 cm* = *0*.*22 m*

$$
I_{\mathrm{sphere}}=\frac{2}{5}MR^{2}+Md^{2}
$$

$$
I_{\mathrm{sphere}}=\frac{2}{5}(0.75)(0.04)^{2}\,+\,(0.75)(0.22)^{2}\,=\,0.0368\,\mathrm{kg}\cdot\mathrm{m}^{2}
$$

**Step 3: Calculate the rotational inertia of the rod**

The rod’s mass is $m=150\,\mathrm{g}=0.15\,\mathrm{kg}$. Its length is $L=2(22-4)=36\,\mathrm{cm}=0.36\,\mathrm{m}$.

$$
I_{\mathrm{rod}}={\frac{1}{12}}m L^{2}
$$

$$
I_{\mathrm{rod}}\,=\,{\frac{1}{12}}(0.15)(0.36)^{2}\,=\,0.00162\,{\mathrm{ke}}\cdot{\mathrm{m}}^{2}
$$

**Step 4: Calculate the total rotational inertia of the system**

$$
I_{\mathrm{tot}}=\sum I_{i}
$$

$$
I_{\mathrm{tot}}=2I_{\mathrm{sphere}}+\ I_{\mathrm{rod}}
$$

$$
I_{\mathrm{tot}}=2(0.0368)+0.00162
$$

$$
I_{\mathrm{tot}}=\,0.0752\,\mathrm{kg}\cdot\mathrm{m}^{2}
$$

**(B)**

**Step 1: Analyze the scenario**

- The proportion of rotational inertia contributed by the thin rod is given by

$$
\frac{I_{\mathrm{pol}}}{I_{\mathrm{int}}}
$$

**Step 2: Calculate the ratio of the rotational inertias**

$$
{\frac{I_{\mathrm{rod}}}{I_{\mathrm{tot}}}}\,=\,{\frac{0.00162}{0.0752}}\,=\,0.0215
$$

$$
\frac{I_{\mathrm{rod}}}{I_{\mathrm{tot}}}\approx29_{0}
$$

- This means the rod contributes about 2% of the overall rotational inertia of the dumbbell

---

## Newton’s First & Second Law in Rotational Form

### Rotational Equilibrium


- **Rotational equilibrium** is a configuration of torques such that the net torque exerted on the system is zero
- This can be expressed as:

$$
\textstyle\sum\tau_{i}=0
$$

- Rotational equilibrium is analogous to translational equilibrium
- For a system in rotational equilibrium
  - no net torque acts on it
  - it has zero angular acceleration
  - it remains at rest or rotates with a constant angular velocity
- A system can be in rotational equilibrium without being in translational equilibrium, and vice versa
  - A ball thrown through the air without spinning is in rotational equilibrium: its weight exerts no torque about its center of mass, but the net force on it is not zero
  - Two equal and opposite forces acting along different lines, such as two hands turning a steering wheel, give a net force of zero but a nonzero net torque

##### Balanced torque

- When a system is in rotational equilibrium, the sum of the clockwise torques is equal to the sum of the counterclockwise torques
- This is known as the **principle of torques** (also called the principle of moments)
- It can be applied to a range of scenarios, such as the balanced beam or seesaw problem
  - These problems usually involve objects on opposite sides of a lever (such as a seesaw) balancing one another
- This type of problem can be solved by
  - identifying the location of the pivot and calculating the torque due to each force about this point
  - summing the clockwise torques and counterclockwise torques separately
  - using the principle of torques to calculate the unknown quantity

##### A beam in rotational equilibrium

> **Figure:** Physics diagram of a lever with forces F1, F2, and F3 acting on it at distances r1, r2, and r3 respectively from the pivot, illustrating the moment formula.

> **Caption:** ***When the forces on a beam are balanced on each side of a pivot, the net torque on the beam is zero, so it will be in rotational equilibrium***

##### Worked Example

Four beams of the same length each have three forces acting on them and pivot about their center of mass.

Which of the following beams is in rotational equilibrium?

> **Figure:** Four diagrams labeled A to D showing forces on beams. Forces and distances vary: A (10N, 27N, 90N), B (50N, 71N, 100N), C (15N, 25N, 40N), D (43N, 12N, 60N).

**Answer:**

The correct answer is C

**Step 1: Analyze the scenario**

- A beam is in rotational equilibrium when there is a net torque of **zero** acting on it, and this means that:

Total clockwise torque = total counterclockwise torque

- Each force acts perpendicular to the beam, so each torque is equal to

$$
\tau=\,F r\sin90^{\circ}\,=\,F r
$$

- Since the weight of each beam acts at the center of mass (i.e. *r* = *0*), this force does not produce a torque

**Step 2: Determine the net torque on each beam**

- Beam **A**
  - Total clockwise torque = 10 × 50 = 500 N·cm
  - Total counterclockwise torque = 27 × 30 = 810 N·cm
  - Beam **A** has a net counterclockwise torque of 310 N·cm
- Beam **B**
  - Total clockwise torque = 50 × 50 = 2500 N·cm
  - Total counterclockwise torque = 71 × 30 = 2130 N·cm
  - Beam **B** has a net clockwise torque of 370 N·cm
- Beam **C**
  - Total clockwise torque = 15 × 50 = 750 N·cm
  - Total counterclockwise torque = 25 × 30 = 750 N·cm
  - Beam **C** has a net torque of 0
- Beam **D**
  - Total clockwise torque = 43 × 50 = 2150 N·cm
  - Total counterclockwise torque = 12 × 30 = 360 N·cm
  - Beam **D** has a net clockwise torque of 1790 N·cm

**Step 3: Identify the correct answer**

- Only beam **C** has a net torque of zero, so it is in rotational equilibrium

##### Worked Example

A uniform plank of mass 30 kg and length 10 m is supported at its left end and at a point 1.5 m from its center of mass.

> **Figure:** Diagram of a person standing on the right end of a balanced beam with support points at 5.0 meters and 1.5 meters from the center, labeled distances shown.

Calculate the maximum distance *r* a child of mass 50 kg can walk before the plank begins to tip over.

**Answer:**

**Step 1: Analyze the scenario**

  - Normal forces, ${\mathbf{}}F_{\mathbf{}}$ and ${F}_{\mathcal{tiny}}$, act vertically upwards at each support
  - Before the plank begins to tip, the system is in rotational equilibrium, so ∑*τ* = *0*
  - Once the plank starts moving, the normal force from the left support, $F_{L}\colon$,

becomes zero as the plank and support are no longer in contact

> **Figure:** Diagram showing a beam balanced on two supports with forces and torques labeled. A person stands on the right end. The left part shows 5m, right part 1.5m.

**Step 2: Determine the torques about the axis of rotation**

  - Each force acts perpendicular to the beam, so each torque is equal to

$$
\tau=\,F r\sin90^{\circ}\,=\,F r
$$

  - When the plank tips, the right support will act as the axis of rotation
- Taking torques about the right support:
  - The torque due to FR is zero
  - Total clockwise torque = *50g* ×*r* = *50gr*
  - Total counterclockwise torque = *30g* ×*1*.*5* = *45g*

**Step 3: Equate the clockwise and counterclockwise torques**

- When the plank is in rotational equilibrium:

Total clockwise torque = total counterclockwise torque

$$
50g r=45g
$$

$$
50gr=45g
$$

$$
r=\frac{45}{50}
$$

$$
r=0.9\,\mathrm{m}
$$

- Therefore, the plank will begin to tip when the child is 0.9 m from the right support

##### Examiner Tips and Tricks

When a system is in equilibrium (zero net force and zero net torque), the net torque is zero about **any** point, so you can choose any point to take torques about.

To simplify your calculation, choose a point where an unknown force (or several forces) acts. A force whose line of action passes through that point exerts zero torque about it, so it drops out of the equation.

---

### Newton’s First Law in Rotational Form


- **Newton’s first law in rotational form**, the rotational analog of Newton’s first law, states that if the net torque exerted on a system is zero, the angular velocity of that system will remain constant
- A constant angular velocity could also be an angular velocity of zero, i.e. when the system is **not rotating**
- If the **net torque** acting on a system is **zero**, it is said to be in rotational equilibrium

##### Unbalanced torque

- According to Newton’s second law, if the torques exerted on a rigid system are **not balanced**, the system’s angular velocity must be changing
- Therefore, a **net torque** produces an **angular acceleration**
- The direction of this angular acceleration depends on the direction of the net torque

##### Beam with an unbalanced torque

> **Figure:** A diagram showing a lever with forces applied at three different points, labeled F1, F2, and F3, with their respective distances from the pivot indicated as r1, r2, and r3. Text boxes below show torque equations.

> **Caption:** ***The diagram shows two different scenarios: net torque in the clockwise and counterclockwise directions. If there is a net torque in the clockwise or counterclockwise direction, the beam will also have an angular acceleration in that direction.***

##### Worked Example

Three forces act on a wheel which is free to rotate about its center O, as shown in the diagram.

> **Figure:** Diagram showing a circular disk with a central point O. Various force vectors (10 N, 12 N, 9 N) are applied at different points and angles. Dimensions are 10 cm and 25 cm.

Calculate the net torque about O and state whether the angular acceleration that is produced is clockwise or counterclockwise.

**Answer:**

**Step 1: Analyze the scenario**

- The magnitude of the torque about the axis of rotation O is given by

$$
\tau=\,F r\sin\theta
$$

- The 9 N force and the 10 N force are both perpendicular to the radius and produce a torque in the **clockwise** direction
- The perpendicular component of the 12 N force produces a torque in the **counterclockwise** direction

> **Figure:** Diagram shows a circle with forces: 12 N at 30 degrees to the left, 10 N to the right, 9 N downward, and components 12sin30° downward. Radii are 10 cm and 25 cm.

**Step 2: Calculate the total clockwise torque**

- The torque due to the 10 N force is

$$
\tau=\ 10\times0.25\sin90^{\circ}\,=\,2.5\ \mathrm{N}^{\cdot}\operatorname{m}
$$

- The torque due to the 9 N force is

$$
\tau=9\times0.25\,\mathrm{sin}\,90^{\circ}\,=\,2.25\,\mathrm{N}\cdot\mathrm{m}
$$

- Therefore, the total clockwise torque = 2.5 + 2.25 = 4.75 N·m

**Step 3: Calculate the total counterclockwise torque**

- The torque due to the 12 N force is:

$$
\tau\,=\,12\times0.1\,\sin\,30^{\circ}\,=0.6\,\mathrm{N}\cdot\mathrm{m}
$$

- Therefore, the total counterclockwise torque = 0.6 N·m

**Step 4: Determine the net torque and direction of angular acceleration**

Net torque = total clockwise torque − total counterclockwise torque

Net torque = ∑*τ* = *4*.*75* −*0*.*6*

Net torque = *4*.*15 N* ·*m*, clockwise

- The net torque and angular acceleration both act in the **clockwise** direction

##### Examiner Tips and Tricks

In the AP Physics 1 exam, you will not be expected to analyze rotation in multiple planes. When analyzing the torques exerted on a system, you only need to be able to consider whether they produce clockwise or counterclockwise motion.

> **Figure:** Diagram of a lever with a pivot point. It shows the effects of forces labeled clockwise and anti-clockwise on either side of the pivot.

---

### Newton’s Second Law in Rotational Form


- **Newton's second law in rotational form**, the rotational analog of Newton's second law, states that the rate of change of angular velocity, or angular acceleration, of a rigid system is directly proportional to the net torque exerted on the rigid system and is in the same direction
- It is defined by the equation:

$$
\alpha_{_\mathrm{Sys}}={\frac{\sum\tau}{I_{_\mathrm{sys}}}}={\frac{\tau_{_\mathrm{net}}}{I_{_\mathrm{sys}}}}
$$

- Where:
  - $\alpha_{\mathrm{sys}}$ = angular acceleration of the system, measured in $\mathrm{rad/s^{2}}$
  - $T_{\mathrm{net}}$ = net torque exerted on the system, measured in *N* ·*m*
  - $I_{\mathcal{N S}}$ = rotational inertia of the system, measured in $\mathrm{kg}\cdot\mathrm{m}^{2}$
- Newton's second law states that **angular acceleration** is:
  - **directly** proportional to the **net torque** exerted on the rigid system
  - **inversely** proportional to the **rotational inertia** of the rigid system
- Therefore, the **angular velocity** of a rigid system will
  - **change** if the net torque exerted on that system is **not** equal to zero
  - **remain constant** if the net torque exerted on that system is equal to **zero**
- Proportional reasoning shows how the angular acceleration changes, e.g.
  - doubling the net torque doubles the angular acceleration
  - doubling the rotational inertia, with the same net torque, halves the angular acceleration
- For example, the same net torque is exerted on a disk and a hoop of equal mass and radius
  - All of the hoop's mass is at its rim, so it has the greater rotational inertia
  - The hoop therefore has the smaller angular acceleration

##### Solving problems involving linear and rotational motion

- A rigid system may have multiple forces and torques acting on it, for example
  - a beam suspended by a rope
  - pulley-mass systems
- The same force can exert a torque on a rigid system and also contribute to the net force on it
  - To fully describe such a system, linear and rotational analyses may need to be performed **independently**
  - The two analyses are then linked, e.g. through a shared force such as the tension in a string, and $a_{T}=\ m$
- These types of questions usually involve the following concepts and equations

Net force is zero for systems in translational equilibrium: $\sum_i\vec F_i=0$.

  - Net **torque** is zero for systems in **rotational** equilibrium: $\textstyle\sum\tau_{i}=0$
  - Unbalanced **forces** produce **linear** acceleration: $F_{\mathrm{net}}=\,m a$
  - Unbalanced **torques** produce **angular** acceleration: $\tau_{\mathrm{net}}=I\alpha$
  - The relationship between tangential and angular **velocity**: $V_{\ T}=\ I\omega$
  - The relationship between tangential and angular **acceleration**: $a_{T}=\,m$

##### Comparison of linear and rotational variables in Newton's second law

> **Figure:** Table for Newton’s Second Law in Rotational Form. Linear variable Rotational variable; force F torque τ; mass m rotational inertia I; acceleration a angular acceleration α; Newton's second law F ∝a Newton's second law τ ∝α; Fnet = ma τnet = Iα

##### Worked Example

A block of mass *m* is attached to a string that is wrapped around a cylindrical pulley of mass *M* and radius *R*, as shown in the diagram.

The rotational inertia of the cylindrical pulley about its axis is $I=\frac12MR^2$.

> **Figure:** Diagram showing a cylindrical pulley of mass M and radius R, with a mass m hanging from its edge.

When the block is released, the pulley begins to turn as the block falls.

Derive an expression for the acceleration of the block in terms of *m*, *M* and *g*.

**Answer:**

**Step 1: Analyze the scenario**

  - There is **linear motion** due to the forces exerted on the block from:
    - the weight of the block
    - the tension in the string
  - There is **rotational motion** due to the torque exerted on the pulley from the tension in the string at the radius

> **Figure:** Diagram showing rotational motion with a cylindrical pulley of radius R and mass M, and linear motion with a mass m hanging from a string. Equations for both motions provided.

**Step 2: Apply Newton's second law to the motion of the block**

  - A net force produces a linear acceleration

$$
F_{\mathrm{net}}=\,m a
$$

*mg* −*T* = *ma* **eq. (1)**

**Step 3: Apply Newton's second law to the rotation of the pulley**

- A net torque produces angular acceleration
  - For radius *R*

$$
{\boldsymbol{\tau}}=\ I{\boldsymbol{\alpha}}
$$

$$
T R=I a
$$

**Step 4: Write the expression in terms of linear acceleration**

- The relationship between angular acceleration and tangential acceleration of the pulley is:

$$
\alpha={\frac{a}{R}}
$$

- Substitute this into the previous equation:

$$
T R=I{\frac{a}{R}}
$$

**Step 5: Substitute the rotational inertia into the expression**

The rotational inertia of the cylinder is $I=\frac12MR^2$.

$$
T R\,=\,(\frac{1}{2}M R^{2})\frac{a}{R}
$$

$$
T=({\frac{1}{2}}M R^{2}){\frac{a}{R^{2}}}
$$

$$
T=\frac{1}{2}M a\,\mathrm{eq.}\,(2)
$$

**Step 6: Write the final expression for linear acceleration**

- Substitute **eq. (2)** into **eq. (1)**

$$
m g-({\frac{1}{2}}M a)=\,m a
$$

$$
m g\,=\,m a\,+\,{\frac{1}{2}}\,M a
$$

$$
m g\,=\,a\biggl(m\,+\,\frac{1}{2}\,M\biggr)
$$

$$
a\,=\,\frac{m_{\mathcal C}}{\displaystyle m\,+\,\frac{1}{2}\,M}
$$

##### Examiner Tips and Tricks

When a hanging object exerts a torque, the force is its weight, *mg*, not its mass, *m*. A torque written as *mr* has dropped *g* , which is a common error in derivations.

Torque is not a force, so avoid calling it a "rotational force". Torque is a force multiplied by its lever arm: the same force exerts a greater torque when it acts further from the

axis or perpendicular to the radius.

---

