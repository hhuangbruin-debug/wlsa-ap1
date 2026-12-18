# Unit 6 · Energy & Momentum of Rotating Systems

## Rotational Kinetic Energy, Torque & Work

### Rotational Kinetic Energy


##### Rotational kinetic energy equation

- Rotational kinetic energy is the **energy** associated with **rotational motion**
- It is given by the equation:

$$
K={\frac{1}{2}}I\omega^{2}
$$

- Where:
  - *K* = rotational kinetic energy, in *J*
  - *I* = rotational inertia, in ${\mathrm{kg}}\cdot{\mathrm{m}}^{2}$
  - *ω* = angular speed, in *rad*/*s*
- Rotational kinetic energy, like other forms of energy, is a **scalar** quantity

##### Comparing translational and rotational energy

- Rotational kinetic energy is not a new type of energy; it is a type of kinetic energy, analogous to translational kinetic energy
- On a rotating body, the distribution of mass is described by its **rotational inertia**
- The rotational inertia of an object about a fixed axis is given by:

$$
I=\ m r^{2}
$$

- Where:
  - *m* = mass of the object, in *kg*
  - *r* = distance to the axis of rotation, in *m*
- At different points on a rotating body, the translational (linear) velocity varies, but the angular velocity is the **same** at all points
- For a single point rotating about a fixed axis, the angular speed is given by:

$$
\omega={\frac{V}{r}}
$$

- Where:
  - *v* = linear speed, in *m*/*s*
- Substituting these into the equation for rotational kinetic energy:

$$
K=\frac{1}{2}\,I\omega^{2}\,=\,\frac{1}{2}(m r^{2})\biggl(\frac{V}{r}\biggr)^{2}\,=\,\frac{1}{2}\,m v^{2}
$$

- This shows that the rotational kinetic energy of an object is **equivalent** to its translational kinetic energy

##### Total kinetic energy of rigid systems

- Rigid circular objects, such as wheels, move with **both** translational and rotational motion
  - For example, the wheels of a car or a bicycle **rotate** causing it to move **forward**
- The **total kinetic energy**$K_{\mathrm{total}}$ of a rigid system is a combination of:
  - the **rotational kinetic energy**$K_{T}$ due to its rotation about its center of mass
  - the **translational kinetic energy**$K_{\mathrm{\bf{|}}}$ due to the linear motion of its center of mass
- This can be written as:

$$
K_{\mathrm{total}}=K_{r}+K_{t}
$$

$$
K_{\mathrm{total}}={\frac{1}{2}}I\omega^{2}+{\frac{1}{2}}m v^{2}
$$

- A **rigid system** can have **rotational kinetic energy** even if its **center of mass** is at **rest**
  - This is because **individual points** within the system can have **linear speed** and, therefore, **kinetic energy**
  - This is the case when the **whole system rotates** about a **stationary center of mass**
- Examples of this include:
  - flywheels
  - turntables
  - merry-go-rounds

##### Worked Example

A flywheel of mass *M* and radius *R* rotates at a constant angular velocity *ω* about an axis through its center. The rotational kinetic energy of the flywheel is *K*.

$$
K_{\mathrm{rot}}=\frac{1}{2}I\omega^{2}
$$

A second flywheel has mass $M$ and radius $R$. It is placed on top of the first flywheel.

The new angular velocity of the combined flywheels is $\omega_f=\frac{2}{3}\omega$.

> **Figure:** A smaller flywheel is dropped onto a larger flywheel. The flywheel rotates around a central vertical axis in an anticlockwise direction.

What is the new rotational kinetic energy of the combined flywheels?

$$
\mathbf{A}.\ {\frac{K}{2}}
$$

$$
\mathbf{b}{\frac{K}{4}}\,
$$

$$
\mathbf{C}.\ {\frac{K}{8}}
$$

$$
\mathrm{D.}\;\frac K{24}
$$

**Answer:**

The correct answer is A

**Step 1: Determine the rotational kinetic energy of the first flywheel**

$$
K=\mathrm{\frac{~1}{~2~}}I\omega^{2}=\mathrm{\frac{~1}{~2~}}\biggl(\mathrm{\frac{~1}{~2~}}M R^{2}\biggr)\omega^{2}
$$

$$
K=\frac{1}{4}M R^{2}\omega^{2}
$$

**Step 2: Determine the total rotational inertia of the combined flywheels**

$$
I_{\mathrm{new}}=I_{1}+I_{2}
$$

$$
I_{\mathrm{new}}=\frac{1}{2}M R^{2}+\frac{1}{2}\biggl(\frac{1}{2}M\biggr)\biggl(\frac{1}{2}R\biggr)^{2}
$$

$$
{\cal I}_{\mathrm{new}}=\,\frac{9}{16}\,M R^{2}
$$

**Step 3: Determine the rotational kinetic energy of the combined flywheels**

$$
K_{\mathrm{new}}=\frac{1}{2}{\cal I}_{\mathrm{new}}\omega_{\mathrm{new}}{}^{2}=\frac{1}{2}\bigg(\frac{9}{16}M R^{2}\bigg)\bigg(\frac{2}{3}\,\omega\bigg)^{2}
$$

$$
K_{\mathrm{new}}=\frac{1}{2}\biggl(\frac{1}{4}M R^{2}\omega\biggr)=\frac{1}{2}K
$$

---

### Torque & Work


##### Work done by torque

- When a torque is exerted over an angular displacement, energy is transferred into or out of an object or rigid system
  - Some examples of this include rotating cranes and fairground rides
- The **work done** on a rigid system by a torque is given by:

$$
W=\,\,r\Delta\,\theta
$$

- Where:
  - *W* = work done, in *J*
  - *τ* = torque, in *N* ·*m*
  - ∆*θ* = angular displacement, in *rad*
- Equivalent **amounts of work** can be done on a rigid system by
  - exerting a **smaller torque** over a **greater angle** of rotation
  - exerting a **larger torque** over a **smaller angle** of rotation
- This is **analogous** to **translational motion**, where work done is the product of the force and the linear displacement

##### Comparing work done on translational and rotational systems

> **Figure:** Comparing work done by a force and by a torque. Top: work is done by a force F moving an object over a displacement Δx increasing linear velocity v. Bottom: work is done by a torque τ rotating a wrench over an angular displacement Δθ, increasing angular velocity ω.

> **Caption:** ***Work done by a torque is analogous to the work done by a force, but instead leads to an increase in angular velocity***

##### Worked Example

A horizontally mounted wheel with rotational inertia *I* spins about a frictionless axle. At time *t* = *0*, the angular speed of the wheel is *ω*. A constant torque *τ* is applied to the wheel which causes it to come to rest in time *t*.

Derive an expression for the average power required to dissipate the wheel's energy in terms of *I*, *ω* and *t*.

**Answer:**

**Step 1: Analyze the scenario**

- Initially, the wheel spins with an angular speed *ω*
- After time ∆*t* = *t*, the wheel has a final angular speed of zero
- The torque *τ* applied to the wheel is constant, therefore the angular acceleration *α* is also constant
- Hence, the rotational form of Newton's second law and the equations for constant angular acceleration can be used in the derivation

> **Figure:** A disk rotates about a vertical axle. The arrow for angular velocity ω and the arrow for the braking torque τ point in opposite rotational directions.

**Step 2: Write an expression for the average power supplied to the wheel**

  - The work done on the wheel is:

$$
W=\,\,\tau\Delta\,\theta
$$

  - The torque applied to the wheel is:

$$
\tau=\ I\alpha
$$

  - Therefore, the average power supplied to the wheel is:

$$
P_{\mathrm{avg}}=\frac{W}{\Delta t}\,=\,\frac{\tau\Delta\,\theta}{\Delta\,t}\,=\,\frac{\,I\alpha\,\Delta\,\theta}{\Delta\,t}
$$

**Step 3: Write an expression for the angular acceleration of the wheel**

  - The rotational kinematic equation relating *ω*, ${\mathcal{O}}_{0}$, *α* and *t* is:

$$
\omega\,=\,\omega_{0}\,+\,\alpha l
$$

  - Substituting an initial angular speed of *ω* and a final angular speed of zero:

$$
0\,=\,\omega\,+\,\alpha t\quad\Rightarrow\quad\alpha\,=\,-\,{\frac{\omega}{t}}
$$

**Step 4: Write an expression for the angular displacement of the wheel**

  - The rotational kinematic equation relating *ω*, ${\mathcal{O}}_{0}$, *θ* and *t* is:

$$
\Delta\,\theta=\,\frac{1}{2}\bigl(\omega_{0}\,+\,\omega\bigr)t
$$

  - Substituting an initial angular speed of *ω* and a final angular speed of zero:

$$
\Delta\,\theta\,=\,\frac{1}{2}(\omega\,+\,0)t\quad\Rightarrow\quad\Delta\,\theta\,=\,\frac{1}{2}\,\omega t
$$

**Step 5: Combine the equations and simplify**

  - Substituting these equations into the expression for power:

$$
{p}_{\mathrm{avg}}=\frac{I\alpha\Delta\theta}{\Delta t}
$$

$$
P_{\mathrm{{avg}}}={\frac{I\!\!(-{\frac{\omega}{t}})\!\!({\frac{1}{2}}\,\omega t)}{t}}
$$

$$
P_{\mathrm{avg}}=-\frac{I\omega^2}{2\Delta t}
$$

- The negative sign shows that energy is removed from the wheel, so the average

$$
P_{\mathrm{avg}}=\frac{\Delta K_{\mathrm{rot}}}{\Delta t}=\frac{I\omega^{2}}{2\Delta t}
$$

##### Torque-angular position graph

- A **changing torque** can be plotted as a function of **angular displacement**
- The **work done** on a rigid system is equal to the product of torque and angular displacement
- Therefore, the **area under a torque versus angular position graph** is equal to the work done by that torque
- When the graph shows the **net** torque on a rigid system, the area is also equal to the change in its kinetic energy

$$
\mathrm{area}\,=\,\tau_{\mathrm{net}}\Delta\,\theta\,=\,W_{\mathrm{net}}\,=\,\Delta\,K
$$

##### Determining work done from a torque versus angular position graph

> **Figure:** The relationship between torque (Nm) and angular displacement (radians), illustrating that the area under the curve represents the work done.

> **Caption:** ***The work done is the area under the torque versus angular position graph***

- The graph may show positive or negative values of torque
  - Positive areas represent **positive work** i.e. energy added to the system
  - Negative areas represent **negative work** i.e. energy removed from the system
- This is analogous to linear work done being equal to the area under a force versus displacement graph

##### Examiner Tips and Tricks

The rotational kinetic energy of a rigid system is **not** greatest where the net torque is greatest. The largest net torque gives the largest angular acceleration. While the net torque acts in the direction of rotation, it does positive work, so the kinetic energy keeps increasing, even as the torque gets smaller. The kinetic energy is greatest where the total area under the torque versus angular position graph is greatest, which is where the net torque changes direction, e.g. at the lowest point of a swinging rod.

##### Worked Example

A cylinder of mass 5.0 kg and radius 0.20 m is mounted on an axle parallel to its axis and through its center of mass. The rotational inertia of the cylinder about this axis is

$I=\frac{1}{2}MR^{2}$. The cylinder is initially at rest before a force is applied at its edge.

which causes it to rotate. The graph shows the net torque exerted on the cylinder as a function of angular position.

> **Figure:** Graph of torque τ in N·m versus angular position Δθ in rad. Torque is constant at 10 N·m from 0 to π rad, then constant at −5 N·m from π to 2π rad.

Determine the angular velocity of the cylinder after it completes one full revolution.

**Answer:**

**Step 1: Analyze the scenario**

- One full revolution is equivalent to 2π rad
- A constant positive torque of 10 N·m is applied until the cylinder rotates through π rad
- At *θ* = π rad, the direction of the applied torque changes
- A constant negative torque of −5 N·m is then applied as the cylinder rotates through another π rad
- Overall, the work done on the cylinder:
  - is **positive** from *θ* = 0 to *θ* = π, so the angular velocity will increase
  - is **negative** from *θ* = π to *θ* = 2π, so the angular velocity will decrease

**Step 2: Determine the work done over the 2****π rotation**

- The area under a torque versus angular position graph is equal to the work done, or the change in kinetic energy

> **Figure:** Torque versus angular displacement. The shaded areas give +10π J of work from 0 to π radians and −5π J from π to 2π radians.

- Area under the positive section = *10*×π = *10*π *J*
- Area under the negative section = −*5*×π = −*5*π *J*
- Therefore, the work done, or net change in kinetic energy is:

$$
W=~\Delta{}K=~10{\mathrm{T}}-~5\,\mathrm{T}=~5\,\mathrm{T}
$$

**Step 3: Determine the final angular velocity of the cylinder**

- The change in kinetic energy is equal to

$$
\Delta K=\frac{1}{2}I\omega^{2}=\ \frac{1}{2}\biggl(\frac{1}{2}M R^{2}\biggr)\omega^{2}=\frac{1}{4}M R^{2}\omega^{2}
$$

- Where *M* = 5.0 kg and *R* = 0.20 m (and ${\mathcal{O}}_{0}$ = 0)

After one revolution, $\Delta\theta=2\pi$, and the cylinder’s angular velocity is:

$$
\omega=\sqrt{\frac{4\Delta K}{M R^{2}}}
$$

$$
\omega=\sqrt{\frac{4\times5\pi}{5.0\times0.20^{2}}}
$$

$$
\begin{array}{l l l}{{o\:=\:1\:7_{*}7\:{\mathrm{rad/}}_{8}}}\end{array}
$$

---

## Angular Momentum & Angular Impulse

### Angular Momentum


- Angular momentum is the **rotational equivalent** of linear momentum
- The magnitude of the angular momentum of a rigid system about a specific axis can be described by the equation:

$$
L\,=\,I\omega
$$

- Where:
  - *L* = angular momentum, in $\mathrm{kg}\cdot\mathrm{m}^{2}/\mathrm{s}$
  - *I* = rotational inertia, in $\mathrm{kg}\cdot\mathrm{m^{2}}$
  - *ω* = angular speed, in *rad*/*s*

##### Angular momentum of a particle

- Objects traveling in a straight line can possess **both** linear and angular momentum
- The magnitude of this angular momentum depends on the particle's position relative to an axis of rotation
  - When a particle moves on a line that does **not** pass through the axis, it has **angular momentum** about that axis
  - When a particle moves on a line that passes **through** the axis, it will not cause rotation and therefore has **zero** angular momentum
- Therefore, the angular momentum of an object depends on the axis chosen

> **Figure:** The angular momentum of a particle depends on its position relative to an axis of rotation. Three scenarios are shown: 1. If there is no specified axis, we can't say if the particle has angular momentum 2. The particle causes the rod to rotate, so it must have angular momentum relative to the axis 3. If the particle hits the axis, it will not cause any rotation

> **Caption:** ***The angular momentum of a particle depends on its position relative to an axis of rotation, as this determines whether or not it could cause a rotation***

- The magnitude of an object's **angular momentum** depends on:
  - the **distance** between a chosen reference point and the object
  - the **mass** of the object
  - the **linear speed** of the object
  - the **angle** between the radial distance and the velocity of the object
- The **rotational inertia** of a particle at a distance *r* from an axis of rotation is equal to:

$$
I=\ m r^{2}
$$

- The **angular speed** of the particle is given by:

$$
\omega={\frac{V}{r}}
$$

- Therefore, the **angular momentum** of a particle about a given reference point is:

$$
L\,=\,I\omega\,=\,(m r^{2})(\frac{V}{r})\,=\,m v r
$$

- Where:
  - *m* = mass of the object, in *kg*
  - *v* = linear speed of the object, in *m*/*s*
  - *r* = distance between the reference point and the object, in *m*
- This equation only applies when the velocity of the object is **perpendicular** to the radial distance *r*

##### Angular momentum of a particle moving in a circular path

> **Figure:** A particle of mass m moving with velocity v in a circular path. The distance between the particle and the rotational axis is r. The velocity and distance arrows are at right angles to each other.

> **Caption:** ***The angular momentum of a particle moving in a circular path is given by the product of its mass, linear velocity and distance from the rotational axis***

- When the velocity is **not** perpendicular to *r*, the magnitude of the angular momentum is:

$$
L\,=\,m v\sin\theta
$$

- Where:
  - *θ* = the angle between the distance *r* and the object's velocity *v* , in *rad*
- This can also be written using the perpendicular distance from the reference point to the object's line of motion:

$$
L\,=\,r_{\perp}m v
$$

- Where:

The perpendicular distance from the reference point to the line of motion is $r_{\perp}=r\sin\theta$.

##### Angular momentum of a particle moving at an angle

> **Figure:** A particle of mass m moving with velocity v in a straight line. The distance between the particle and the rotational axis is r. The velocity and distance arrows are at an angle of θ to each other.

> **Caption:** ***The angular momentum of a particle moving in a straight line is given by the product of its mass, its speed, its distance from the rotational axis and the sine of the angle between the radial distance and its velocity***

##### Worked Example

A horizontal rigid bar is pivoted at its center so that it is free to rotate. A particle of mass *3M* is attached at one end of the bar and a container of negligible mass is

attached at the other end; both are at a distance *R* from the central pivot. With

$$
I_{\mathrm{bar}}=\frac{1}{6}MR^{2}
$$

A particle of mass *M* moves with velocity *v* perpendicular to the rod as shown in the diagram.

> **Figure:** Diagram of a horizontal rigid bar pivoted at its center about a vertical axis, with a particle of mass 3M at the left end and a container at the right end, each a distance R from the pivot. A separate particle of mass M moves with velocity v toward the container, perpendicular to the bar.

The particle collides with the container and stays within it as the system starts to rotate about the vertical axis with angular velocity *ω*.

Which of the following expressions correctly represents the angular momentum of the system about the vertical axis just after the collision?

**A.**$4M R^{2}\omega$

**B.** *4MRv*

$$
\text{C.}\quad L=\frac{25}{6}MR^{2}\omega
$$

$$
\text{D.}\quad L=\frac{25}{6}MRv
$$

**Answer:**

The correct answer is C

**Step 1: Analyze the scenario**

  - Before the collision:
    - the rigid bar, container, and particle of mass *3M* are all stationary
    - the particle of mass *M* moves with linear velocity *v*

> **Figure:** Diagram of a rigid bar with the midpoint fixed on an axis and the other end marked with mass M. Distance from the axis to M is labeled R, and velocity v is indicated as perpendicular to R.

  - After the collision, the whole system rotates with an angular velocity of *ω*

> **Figure:** Diagram showing the rigid bar with masses 3M and M at each end, each a distance R from the central axis, the whole system rotating about the axis with angular velocity ω.

**Step 2: Eliminate any incorrect answers**

  - The total angular momentum of the system is provided by the particle of mass *M* and is equal to *MRv*
  - The question asks about the angular momentum **after** the collision, which is also equal to *MRv* (due to the conservation of angular momentum)
  - This is not one of the options, so the final answer must be in terms of *ω*
    - This eliminates options **B** and **D**

**Step 3: Determine the total rotational inertia of the system**

  - The rotational inertia of

$$
\mathrm{trierigidbaris}\,I=\,{\frac{1}{6}}\,M R^{2}
$$

    - the particle of mass *M* is $I=\,M R^{2}$
    - the particle of mass *3M* is $I=\,3\,M R^{2}$
  - The total rotational inertia of the system is the sum of all the rotational inertia components

$$
I=\sum m r^{2}=\frac{1}{6}M R^{2}+M R^{2}+3M R^{2}
$$

$$
I=\frac{25}{6}M R^{2}
$$

**Step 4: Determine the angular momentum of the system**

  - The angular momentum of the system is equal to:

$$
L\,=\,I\omega
$$

  - The angular momentum of the system after the collision is:

$$
{\cal L}\,=\,\frac{25}{6}M R^{2}\omega
$$

- Therefore, option **C** is correct

##### Examiner Tips and Tricks

When a particle collides with a rotating object, don't set the particle's linear momentum equal to the angular momentum of the system (*mv* = *Iω*), as the two have different units. Use the particle’s angular momentum about the axis, $L=mvr_{\perp}$, and set it

equal to the angular momentum of the whole system after the collision, $I_{\mathrm{total}}\omega.$.

---

### Angular Impulse


- The change in an object’s motion due to an external torque acting on it for a time is described by **angular impulse**
  - This is analogous to linear impulse
- Angular impulse is defined as the product of the **average torque** exerted on an object or rigid system and the **time interval** during which it acts

$$
\mathrm{an}{\underline{{\mathrm{g}}}}\mathrm{u}\mathrm{lar~impulse}\,=\,\mathrm{r}\Delta\,t
$$

- Where:
  - angular impulse is measured in *N* ·*m*·*s*
  - *τ* = average torque exerted, measured in *N* ·*m*
  - ∆*t* = time interval over which the torque acts, measured in *s*
- Angular impulse has the same direction as the **net torque** exerted on the object or system

When the average torque over an interval is zero, $\tau_{\mathrm{avg}}=0$, no angular impulse is transferred to the system.

---

### Impulse–Momentum Theorem in Rotational Form


##### Rate of change of angular momentum

- In terms of angular momentum, **Newton's second law** states that the rate of change of angular momentum is equal to the net external torque exerted on an object (or system)
- This can be written as:

$$
\tau_{\mathrm{net}}={\frac{\Delta L}{\Delta t}}
$$

- Where:
  - $T_{\mathrm{net}}$ = net external torque exerted on the system, measured in *N* ·*m*
  - ∆*L* = change in angular momentum, measured in $\mathrm{kg}\cdot\mathrm{m}^{2}/\mathrm{s}$
  - ∆*t* = time interval, measured in *s*
- The magnitude of the change in angular momentum is the difference between an object or system's final and initial angular momenta:

**change in angular momentum = final angular momentum − initial angular momentum**

$$
\Delta L\,=\,L\,-\,L_{0}
$$

- The equation above can be used in situations where the **rotational inertia** of the body is **not** constant
- When the rotational inertia is **constant**:

$$
\tau_{\mathrm{net}}={\frac{\Delta L}{\Delta t}}\,=\,{\frac{L\,-\,L_{0}}{\Delta t}}\,=\,{\frac{I\omega\,-\,I\omega_{0}}{\,\Delta t}}\,=\,{\frac{I(\omega\,-\,\omega_{0})}{\,\Delta t}}\,=\,{\frac{\,I\Delta\,\omega\,}{\,\Delta t}}
$$

- Since angular acceleration *α* is equal to the rate of change of angular velocity, the equation becomes:

$$
\tau_{\mathrm{net}}=I\alpha
$$

- Where:
  - *I* = rotational inertia of the body, measured in $\mathrm{kg}\cdot\mathrm{m^{2}}$
  - ∆*ω* = change in angular velocity, measured in *rad*/*s*
  - *ω* = final angular velocity, measured in *rad*/*s*
  - ${\mathcal{O}}_{0}$ = initial angular velocity, measured in *rad*/*s*
  - *α* = angular acceleration, measured in $\mathrm{rad/s^{2}}$
- More about this equation can also be found in the study guide for Newton’s second law in rotational form

##### Impulse–momentum theorem in rotational form

- In terms of angular momentum, **Newton’s first law** states that the angular momentum of an object (or system) remains constant unless an external net torque acts upon it
- An angular impulse is exerted when an external torque is applied for a time
- Therefore, it must also change the angular momentum of the system
  - This is known as the **rotational form** of the impulse–momentum theorem
- The rotational form of the impulse–momentum theorem states that the **angular impulse** exerted on an object or rigid system is equal to the **change in angular momentum**

$$
\mathrm{angular\:impulse}\,=\,\Delta\,L\,=\,\tau\Delta\,t
$$

- Where:
  - angular impulse is measured in *N* ·*m*·*s*
  - ∆*L* = change in angular momentum, measured in $\mathrm{kg}\cdot\mathrm{m}^{2}/\mathrm{s}$
  - *τ* = torque exerted on the system, measured in *N* ·*m*
  - ∆*t* = time interval, measured in *s*
- The equation appears on your **equation sheet** as ∆*L* = *τ*∆*t*
- In calculations, a more useful form of this equation is:

$$
\Delta L\,=\,\tau\Delta\,t=\,I\bigl(\omega\,-\,\omega_{0}\bigr)
$$

- Where:
  - *I* = rotational inertia of the body, measured in $\ker\mathbf{\mathbb{m}}^{2}$
  - *ω* = final angular velocity, measured in *rad*/*s*
  - ${\mathcal{O}}_{0}$ = initial angular velocity, measured in *rad*/*s*

This formula follows from the definition of angular momentum: $L=I\omega$.

- The rotational form of Newton’s second law is a direct result of the rotational form of the impulse–momentum theorem applied to systems with **constant rotational inertia**

$$
\tau_{\mathrm{net}}={\frac{\Delta L}{\Delta t}}\,=\,{\frac{I\Delta\,\omega}{\Delta\,t}}\,=\,I\alpha
$$

- Where:
  - ∆*ω* = change in angular velocity, measured in *rad*/*s*
  - *α* = angular acceleration, measured in $\mathrm{rad}/\mathrm{s}^{2}$
- The rotational form of the impulse–momentum theorem tells us:
  - for a given change in angular momentum, a **small torque** acting over a **long time** has the same effect as a **large torque** acting over a **short time**
  - for a constant torque, applying the torque over a **longer time** will lead to a greater change in angular momentum
  - for a specified time, a **greater** torque will lead to a greater change in angular momentum
- Two objects with **different rotational inertias** that experience the **same torque** for the **same time** have the **same change in angular momentum**
  - The object with the smaller rotational inertia has the greater change in angular

velocity, since $\Delta\omega=\frac{\Delta L}{I}$.

- This result comes from applying the impulse–momentum theorem to each object separately, not from conservation of angular momentum
  - Each object has an external torque exerted on it, so its angular momentum is not conserved

##### Examiner Tips and Tricks

The following equation does **not** appear on the equation sheet:

$$
\tau_{\mathrm{net}}=\frac{\Delta L}{\Delta t}\,=\,\frac{I\Delta\,\omega}{\Delta\,t}\,=\,I\alpha
$$

Each part of this equation can be easily derived, however, using the following equations from the equation sheet:

$$
\tau_{\mathrm{net}}\Delta t=\Delta L
$$

$$
L\,=\,I\omega
$$

$$
\alpha_{\mathrm{sys}}={\frac{\tau_{\mathrm{net}}}{I_{\mathrm{sys}}}}
$$

---

### Angular Impulse Graphs


##### Torque-time graph

- A **changing torque** can be plotted as a function of **time**
- The **angular impulse** delivered to an object or rigid system is equal to the product of torque and time
- Therefore, the **area under the torque versus time graph** is equal to:
  - angular impulse
  - change in angular momentum

$$
\operatorname{area}\,=\,\tau\Delta\,t\,=\,\operatorname{angularimpulse}\,=\,\Delta\,L
$$

##### Determining angular impulse from a torque versus time graph

> **Figure:** Graph of torque in newton meters (Nm) against time in seconds (s) with a label indicating that the area under the curve represents the angular impulse or change in angular momentum

> **Caption:** ***When the torque is not constant, the angular impulse is the area under a torque versus time graph***

##### Worked Example

The graph shown represents the torque exerted on an object as a function of time over a 5-second interval.

> **Figure:** Graph of torque (τ) vs. time (t) showing values in N m. Torque rises from 0 to 10 between 0 and 2 seconds, drops to 0 by 3 seconds, then stays at -5 until 5 seconds.

The object has a rotational inertia of $I=5.0\,\mathrm{kg\,m^{2}}$ and begins with an angular velocity of $\omega_0=-2.0\,\mathrm{rad/s}$ at $t=0\,\mathrm{s}$.

Determine the angular velocity of the object at *t* = 5 s.

**Answer:**

**Step 1: Analyze the scenario**

  - From *t* = 0 to *t* = 2 s, the torque increases to a maximum of 10 N·m, and then, from *t* = 2 s to *t* = 3 s, the torque decreases back to 0 N·m
  - At *t* = 3 s, the direction of the applied torque changes
  - From *t* = 3 to *t* = 5 s, the torque remains at a value of −5 N·m
  - Overall, the angular impulse delivered to the object:
    - between *t* = 0 to *t* = 3 s is **positive**, so the angular velocity will increase
    - between *t* = 3 to *t* = 5 s is **negative**, so the angular velocity will decrease

**Step 2: Determine the change in angular momentum over the 5 s interval**

  - The area under a torque versus time graph is equal to angular impulse, or the change in angular momentum

> **Figure:** Graph depicting torque (τ) in N·m versus time (t) in seconds, showing positive and negative angular impulses. The positive impulse (0-3s) is a triangle, the negative (3-5s) is a rectangle.

Area under the positive curve (triangle) = $\frac12\times10\times3=15\,\mathrm{N\,m\,s}$.

  - Area under the negative curve (rectangle) = −*5*×*2* = −*10 N* ·*m*·*s*
  - Therefore, the angular impulse, or change in angular momentum is:

$$
\Delta L\,=\,15\,-\,10\,=\,5\,\mathrm{N}\cdot\mathrm{m}\cdot\mathrm{s}
$$

**Step 3: Determine the final angular velocity of the object**

- The change in angular momentum is equal to:

$$
\Delta L\,=\,I\Delta\,\omega\,=\,I\bigl(\omega\,-\,\omega_{0}\bigr)
$$

Where $I=5.0\,\mathrm{kg\,m^{2}}$ and $\omega_0=-2.0\,\mathrm{rad/s}$.

- Therefore, when *t* = 5 s, the angular velocity is:

$$
5\,=\,5.0(\omega-(-2))
$$

$$
\omega=\ -1.0\,\mathrm{rad}/\mathrm{s}
$$

##### Angular momentum-time graph

- A changing angular momentum can be plotted as a function of time
- The net torque exerted on a system is equal to the rate of change of angular momentum
- Therefore, **torque** is equal to the **slope** of an angular momentum versus time graph

$$
\mathrm{slope}={\frac{L_{2}-L_{1}}{t_{2}-t_{1}}}\,=\,{\frac{\Delta L}{\Delta t}}\,=\,\tau_{\mathrm{net}}
$$

##### Determining torque from an angular momentum versus time graph

> **Figure:** Graph of angular momentum in kg·m2/s against time in s, with a label indicating that the slope represents torque

> **Caption:** ***When angular momentum varies with time, the net torque exerted on the system can be found from the slope of the angular momentum versus time graph***

##### Worked Example

The graph shown represents the angular momentum of the two objects, A and B, as functions of time between time *t* = 0 s and *t* = 5 s.

The average magnitudes of the net torques on Objects A and B from *t* = 0 s to *t* = 5 s are $\textstyle T_{A}$ and ${\mathcal{T}}_{B}$, respectively.

> **Figure:** Graph showing the angular momentum (L) versus time (t) for Object A (solid line) and Object B (dashed line). Object A: between t = 0 to t = 2 s, angular momentum increases from 0 to 10 kgm2/s, between t = 2 to t = 3 s, angular momentum does not increase, between t = 3 to t = 5 s, angular momentum increases from 10 to 20 kgm2/s. Object B: between t = 0 to t = 3 s, angular momentum increases from 0 to 5 kgm2/s, between t = 3 to t = 5 s, angular momentum does not increase.

Which of the following expressions correctly relates the magnitudes of the average torques?

**A.**$\tau_{B}=4\tau_{A}$

**B.**$\tau_{B}=\,2\tau_{A}$

$$
{\bf C}.\tau_{B}=\frac{1}{2}\,\tau_{A}
$$

$$
\mathrm{D.}\,\tau_{B}=\,{\frac{1}{4}}\,\tau_{A}
$$

**Answer:**

The correct answer is D

**Step 1: Analyze the scenario**

  - Objects A and B experience a varying net external torque over the 5-second interval
  - The **average** magnitude of the net torque on each object is given by:

$$
\tau_{\mathrm{avg}}=\frac{\Delta L}{\Delta t}
$$

  - Where ∆*L* is the change in angular momentum from *t* = 0 s to *t* = 5 s

**Step 2: Determine the change in angular momentum for each object**

Both objects have zero angular momentum at the start: $L_A=L_B=0$ when $t=0\,\mathrm{s}$. For object A:

$$
L_A=20\,\mathrm{kg\,m^{2}/s}\quad\text{at }t=5\,\mathrm{s}
$$

$$
\Delta L_A=20\,\mathrm{kg\,m^{2}/s}
$$

  - For Object B:

For object B: angular momentum $L_B=5\,\mathrm{kg\,m^2/s}$ at $t=5\,\mathrm{s}$.

$$
\Delta L_B=5\,\mathrm{kg\,m^{2}/s}
$$

**Step 3: Determine the average torque on each object**

- The average torque on Object A is:

$$
\tau_{A}={\frac{20}{5}}\,=\,4\,\mathrm{N}\cdot\mathrm{m}
$$

- The average torque on Object B is:

$$
\tau_{_B}=\,\frac{5}{5}\,=\,1\,{\mathrm N}\cdotp\mathrm{m}
$$

**Step 4: Determine the ratio of the average torques**

- The ratio of the average torque on Object B to Object A is:

$$
\frac{\tau_{B}}{\tau_{A}}=\,\frac{1}{4}
$$

$$
\tau_{B}\,=\,\frac{1}{4}\,\tau_{A}
$$

- Therefore, the correct option is **D**

---

## Conservation of Angular Momentum

### Conservation of Angular Momentum


- As with linear momentum, angular momentum is always **conserved**
- The **principle of conservation of angular momentum** states that the total angular momentum of an isolated system remains constant unless acted on by a net external torque
- Therefore, for an interaction between objects in an isolated system, the total angular momentum before the interaction is equal to the total angular momentum after the interaction
- Mathematically, this can be written as:

$$
\sum L_{i}=\sum L_{f}
$$

- Where:
  - $L_{\mathit{l}}$ = initial angular momentum (before the interaction), in $\mathrm{kg}\cdot\mathrm{m}^{2}/\mathrm{s}$
  - $\underline{{{L}}}_{f}$ = final angular momentum (after the interaction), in $\mathrm{kg}\cdot\mathrm{m}^{2}/\mathrm{s}$

##### Worked Example

A bicycle tire of mass *M* and radius *R* is mounted horizontally, allowing it to spin about a frictionless axis. The tire is initially at rest before a dart of mass *m* strikes it with velocity *v* at an angle of *θ* as shown in the diagram.

> **Figure:** Diagram showing a top-down view of a wheel of mass M. A radius R is drawn from the axle to the rim at angle θ above the horizontal. A dart of mass m moves horizontally with velocity v, along a dashed line, towards the point where this radius meets the rim.

$$
\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow\uparrow
$$

Derive an expression for the angular velocity of the tire after the dart strikes it in terms of *m*, *M*, *v*, *R* and *θ*.

**Answer:**

**Step 1: Analyze the scenario**

- Before the collision:
  - the tire of mass *M* is stationary
  - the dart of mass *m* moves with linear velocity *v*
- After the collision:

The tire and dart move as one rigid body with rotational inertia $(m+M)R^2$ and angular velocity $\omega$. **Step 2: Determine the angular momentum of the dart**

- Just before the dart strikes the tire
  - it is located at a distance of *R* from the axis of rotation
  - its velocity makes an angle of *θ* with this distance
- Therefore, using the equation for a particle's angular momentum, the dart can be modeled as a particle with an initial angular momentum of:

$$
L_{\mathrm{\scriptsize~j}}=\ m v R\sin\theta
$$

**Step 3: Determine the angular momentum of the dart-tire system**

- When the dart strikes the tire, they become one system with an angular momentum of:

$$
L_{\it~f}=\mathrm{~}l o=(m+\ M)R^{2}\omega
$$

**Step 4: Apply conservation of angular momentum**

$$
\sum L_i=\sum L_f
$$

$$
m v R\sin\theta=(m+M)R^{2}\omega
$$

**Step 5: Rearrange for the angular velocity** *ω*

$$
\omega\,=\,\frac{m v R\sin\theta}{(m+M)R^{2}}\,=\,\frac{m v\sin\theta}{(m+M)R}
$$

##### Examiner Tips and Tricks

When a particle collides with a rigid body that rotates about a pivot, use the particle's angular momentum about the pivot, *L* = *rmv sin θ*, as in Step 2 above. Never set the particle's linear momentum *mv* equal to an angular momentum *Iω*: they are different quantities with different units.

If the particle **bounces back** instead of sticking, its angular momentum about the pivot reverses direction, so its angular momentum changes by more than if it had stuck. The total angular momentum of the system stays constant, so the rigid body

gains **more** angular momentum, and so a **greater** angular speed, than in the sticking case.

##### Angular impulse & total angular momentum

- Conservation of angular momentum is a direct result of Newton's third law
- Because of Newton's third law, when two objects (or systems) interact, the angular impulse exerted by object (or system) A on object (or system) B is equal and opposite to the angular impulse exerted by object (or system) B on object (or system) A
- If the total angular momentum of a system changes, that change is equivalent to the angular impulse exerted on the system

$$
{\mathrm{angular~impulse}}\,=\,\Delta\,L
$$

- Where:
  - angular impulse is measured in *N* ·*m*·*s*
  - ∆*L* = change in angular momentum of the system, in $\mathrm{kg}\cdot\mathrm{m}^{2}/\mathrm{s}$
- When two objects, A and B, rotating about the same axis interact:
  - Object A exerts a torque $\textstyle T_{A}$ on Object B
  - Object B exerts a torque ${\mathcal{T}}_{B}$ on Object A
  - the torques are equal in magnitude and opposite in direction $\tau_{A}\,=\,-\,\tau_{B}$
  - the torques, and therefore angular impulses, only act for the duration of the interaction
- Since the angular impulse is delivered during the interaction, the value of time ∆*t* is equal for each object, hence the change in angular momentum is:

$$
\Delta L\,=\,\tau\Delta\,t
$$

- Therefore, the change in angular momentum of A is equal and opposite to the change in angular momentum of B:

$$
\Delta L_{\scriptscriptstyle A}\;=\;-\;\Delta\,L_{\scriptscriptstyle B}
$$

##### Third law torque pair during an interaction

> **Figure:** Diagram of a wrench and bolt demonstrating Newton's third law for torque. When a torque τA is exerted by a wrench on a bolt, the bolt exerts an equal torque τB on the wrench in the opposite direction. This is equivalent to the corresponding forces acting at a distance r from the axis of rotation.

> **Caption:** ***According to Newton's third law, the torque exerted by object A (the wrench) on object B (the bolt) is equal to the torque exerted by B on A and opposite in direction. This is equivalent to the corresponding forces acting at a distance r from the axis of rotation***

##### Examiner Tips and Tricks

Make sure you understand that a force only produces a torque, and so an angular impulse, when its line of action does not pass through the axis of rotation. Newton's third law still applies to every force: the two forces in a third-law pair act along the same line, so they always exert equal and opposite torques. For example, consider a sphere:

- when a force is exerted with its line of action through its center of mass, **only** a linear impulse acts, and there is no angular impulse about its center of mass
- when a force is exerted tangentially at its circumference (i.e. its line of action is a distance *r* from its center), **both** a linear impulse and an angular impulse act about its center of mass

> **Figure:** Left: a force F whose line of action passes through the center of a sphere gives a linear impulse only, so the sphere moves with velocity v but does not rotate. Right: a force F applied tangentially at the top of the sphere, a distance r from the center, gives both a linear and an angular impulse, so the sphere moves with velocity v and rotates with angular velocity ω.

---

### Angular Momentum of a System


##### Angular speed of a nonrigid system

- As a result of the principle of conservation of angular momentum, when a nonrigid system **changes shape**, it may **increase** or **decrease** its **angular speed**
- There are several real-world examples of this, such as:
  - a person on a spinning chair spins faster when their arms and legs are contracted and slower when extended
  - ice skaters can change their angular speed by extending or contracting their arms
  - tornados spin faster as their radius decreases
- When a nonrigid system changes its shape, the **distribution** of mass about its rotational axis may also change
  - This results in a change to its **rotational inertia**

Angular momentum is the product of rotational inertia and angular speed ($L=I\omega$).

  - Therefore, if rotational inertia changes, angular speed must change to **conserve** angular momentum
- A nonrigid system may change its shape by:
  - moving mass **closer** to the rotational axis, thereby **decreasing** the rotational inertia of the system
  - moving mass **further from** the rotational axis, thereby **increasing** the rotational inertia of the system

##### Conservation of angular momentum in a nonrigid system

> **Figure:** An ice skater with arms extended and contracted, illustrating angular momentum conservation. When their arms are extended: greater mass distribution around their axis of rotation equates to a greater rotational inertia and a larger radius equates to a smaller angular velocity. When their arms are contracted: smaller mass distribution around their axis of rotation equates to a smaller rotational inertia and a smaller radius equates to a higher angular velocity.

> **Caption:** ***Ice skaters can change their rotational inertia by extending or contracting their arms and legs. Due to conservation of angular momentum, this allows them to spin faster or slower***

- In a nonrigid system where no external torque acts, the angular momentum of the system remains **constant**
- Due to the conservation of angular momentum, the **angular speed** of a nonrigid system will:
  - **increase** to compensate for a change in shape which **decreases** the rotational inertia of the system
  - **decrease** to compensate for a change in shape which **increases** the rotational inertia of the system
- Therefore, for a constant angular momentum, the following equation can be used:

$$
{\cal I}_{i}\omega_{i}={\cal I}_{t}\omega_{f}
$$

- Where:
  - $\begin{array}{c}{{I_{\cdot}}}\\ {{i}}\end{array}$ = initial rotational inertia, in ${\mathrm{kg}}\cdot{\mathrm{m}}^{2}$
  - ${\mathcal{O}}_{i}$ = initial angular velocity, in *rad*/*s*
  - $\frac{\lambda}{\lambda{}}$ = final rotational inertia, in $\mathrm{kg}\cdot\mathrm{m^{2}}$
  - $\textstyle{\mathcal{O}}_{f}$ = final angular velocity, in *rad*/*s*

##### Total angular momentum of a system

##### Total angular momentum

- The total angular momentum of a system about a rotational axis is the sum of the angular momenta of the system’s constituent parts about that axis

$$
L\;=\;\sum_{i}L_{i}=\;\sum_{i}\bigl(m_{i}V_{i}T_{i}\bigr)
$$

> **Figure:** Diagram of a rotating disk with rotational inertia I and angular velocity ω about an axis, and a face-on view of three particles of masses m1, m2 and m3 at distances r1, r2 and r3 from the axis, each moving with a tangential velocity v1, v2 and v3. Equations: ω = v1/r1 = v2/r2 = v3/r3 and I = m1r1² + m2r2² + m3r3².

> **Caption:** ***The total angular momentum of a system can be broken down into the constituent particles of mass m, velocity v and distance from the rotational axis r***

##### Total angular speed

- Each particle has a different linear velocity $V_{\mathit{i}}$ depending on its distance $T_{\underline{{{j}}}}$ from the

rotational axis

  - **Note:** assuming the $\stackrel{\leftrightarrow}{V}$ and $\overset{\rightarrow}{I}$ vectors are perpendicular to each other
- The overall system can therefore be described by an **angular velocity** equal to:

$$
\begin{array}{l l}{{V_{i}}}\\ {{\boldsymbol{\omega}=\mathbf{\Omega}{\frac{1}{mit T_{i}}}}}\end{array}\quad
$$

##### Total rotational inertia

- Each particle of mass $I\!\!{\cal H}_{\it i}$ contributes to the overall mass distribution of the system

depending on its distance $T_{\frac{1}{j}}$ from the rotational axis

- The overall system can therefore be described by a **rotational inertia** equal to:

$$
I=\sum_{i}\bigl(m_{i}{r_{i}}^{2}\bigr)
$$

##### Deriving the equation for angular momentum

- Therefore, a collection of objects with individual angular momenta can be described as one system with an associated angular velocity and rotational inertia about a specified axis

$$
L\;=\;\sum_{i}\bigl(m_{i}V_{i}r_{i}\bigr)=\;\sum_{i}\bigl(m_{i}r_{i}\bigr)\bigl(r_{i}\omega\bigr)\,=\;\omega\sum_{i}\bigl(m_{i}r_{i}\bigr)
$$

- This simplifies to the expression for the total angular momentum of the system:

$$
L\,=\,I\omega
$$

- Where:
  - *L* = total angular momentum of the system, in $\mathrm{kg}\cdot\mathrm{m}^{2}/\mathrm{s}$
  - *I* = total rotational inertia of the system, in $\mathrm{kg}\cdot\mathrm{m}^{2}$
  - *ω* = angular velocity about the rotational axis of the system, in *rad*/*s*

##### Worked Example

The diagram shows the different positions of a diver between jumping off a springboard and entering the water.

> **Figure:** Illustration of a diver performing a dive sequence in six stages from jumping off the board to entering the water. At the top of the dive, their arms and legs are tucked in, whereas at the bottom of the dive, they are out-stretched

During their fall, the diver pulls their arms and legs into a tight tuck position while in the air and straightens them before entering the water.

Which of the following correctly describes the changes to the diver's rotational inertia and angular velocity as they bring their limbs closer to their body?

**A.** The rotational inertia and angular velocity both increase

**B.** The rotational inertia decreases while the angular velocity increases

**C.** The rotational inertia increases while the angular velocity decreases

**D.** The rotational inertia and angular velocity both decrease

**Answer:**

The correct answer is B

**Step 1: Analyze the scenario**

  - After the diver leaves the springboard, there is no longer a net torque acting on them
  - This means their angular momentum remains constant throughout the dive

**Step 2: Eliminate the incorrect options**

- The conservation of angular momentum states:

$$
I_{i}\omega_{i}=I_{t}\omega_{f}=\mathrm{constant}
$$

- When the diver tucks their arms and legs in closer to their body, they decrease their rotational inertia
  - This eliminates options **A** and **C**

**Step 3: Deduce the correct option**

- To conserve angular momentum, when the diver's rotational inertia decreases, their angular velocity must increase
- Therefore, the correct option is **B**

##### Conditions for the transfer of angular momentum

- A system may be selected so that the total angular momentum of that system is constant
  - The **system** can be defined as the objects or rigid system involved in the interaction
  - The **surroundings** can then be defined as anything outside of the chosen system
- The total angular momentum of a system can be changed only by a **net external torque**
- When the net external torque on an object or rigid system is **nonzero**:
  - any change to a system's angular momentum must be due to a **transfer of angular momentum** between the system and its surroundings
  - the angular momentum of the system is not constant, although the total angular momentum of the system and its surroundings is still conserved
- When the net external torque on an object or rigid system is **zero** (for example, in an **isolated system**):
  - the total angular momentum of the system is constant
  - any change to the angular momentum within the system must be balanced by an equal and opposite change of angular momentum elsewhere within the system
  - the conservation of angular momentum principle is **valid**
- Equal changes in angular momentum for two separate objects are not an example of conservation of angular momentum
  - For example, if a disk and a hoop each have the same net external torque exerted on them for the same time, each gains the same angular momentum
  - Each object has a nonzero net external torque exerted on it, so the angular momentum of each object changes

##### Transfer of angular momentum by a net external torque

> **Figure:** A rotating system showing three particles with masses m1, m2, and m3 moving with velocities v1, v2 and v3 at different distances r1, r2, and r3 from the rotational axis. One label explains that the internal torques cancel out, so these cannot change the total angular momentum. The other label explains that only a net external torque can change the total angular momentum.

> **Caption:** ***If the net external torque on the selected system is nonzero, angular momentum is transferred between the system and the surroundings***

---

## Examples of Rotational Systems

### Rolling


##### Total kinetic energy

- The total kinetic energy of a system is the sum of translational and rotational kinetic energies:

**total kinetic energy = translational kinetic energy + rotational kinetic energy**

$$
K_{\mathrm{{total}}}=K_{\mathrm{{trans}}}+K_{\mathrm{{rot}}}
$$

$$
K_{\mathrm{total}}={\frac{1}{2}}m v^{2}+{\frac{1}{2}}I\omega^{2}
$$

- Where:
  - *m* = mass of the object, in *kg*
  - *v* = linear speed, in *m*/*s*
  - *I* = rotational inertia, in ${\mathrm{kg}}\cdot{\mathrm{m}}^{2}$
  - *ω* = angular speed, in *rad*/*s*
- When considering the mechanical energy of a system, the kinetic energy can be broken down into its translational and rotational components

$$
\Delta E=\,\Delta K+\,\Delta\,U
$$

$$
\Delta E=\,\Delta\!(K_{\mathrm{trans}}+\,K_{\mathrm{rot}})+\,\Delta\,U
$$

- Two special cases involving rotational kinetic energy are:
  - rolling motion without slipping
  - rolling motion while slipping

##### Rolling without slipping

- Rolling motion is a combination of **rotational** and **translational** motion
- When a circular rigid body (e.g. a ball, wheel, or cylinder) of radius *r* **rolls without slipping**:
  - the translational motion of the system's **center of mass** is directly related to its rotational motion
  - the point of contact between the rotating body and the surface is **at rest**
- The **distance traveled** by the system's center of mass is:

$$
\Delta x_{_\mathrm{cm}}=r\Delta\,\theta
$$

- Where:
  - $\Delta x_{\mathrm{cm}}$ = translational distance moved by the object's center of mass, in *m*
  - ∆*θ* = angular displacement of the rolling object, in *rad*
- The **linear velocity** of the system's center of mass is:

$$
V_{\mathrm{cm}}=I\omega
$$

- Where:
  - $V_{\mathrm{{cm}}}$ = translational velocity of the object's center of mass, in *m*/*s*
  - *ω* = angular speed of the rolling object, in *rad*/*s*
- The **linear acceleration** of the system's center of mass is:

$$
a_{\mathrm{cm}}=m
$$

- Where:
  - $a_{\mathrm{cm}}$ = translational acceleration of the object's center of mass, in $\operatorname{I\!D}S^{2}$
  - *α* = angular acceleration of the rolling object, in $\mathrm{rad}/{\bf s}^{2}$
- These equations appear to be identical to the equations for fixed-axis rotation, but there are some key differences
  - For fixed-axis rotation: *s*, *v*, and *a* refer to the **tangential** quantities at a point on the object
  - For a rolling object: $\Delta x_{\mathrm{em}}$, $V_{\mathrm{{cm}}}$, and $a_{\mathrm{cm}}$ refer to the **translational** quantities of the

object's center of mass

##### Translational and rotational components of a rotating wheel

> **Figure:** A rotating wheel with radius r and angular velocity ω. The distance traveled by the wheel is equal to the arc length that has been in contact with the ground. The relationships between velocity, acceleration and their equivalent angular variables are also shown.

> **Caption:** ***The linear velocity and acceleration of the center of mass of a rotating wheel are proportional to its angular counterparts. As the wheel rolls on a surface, the arc length***

> **Caption:** ***that has been in contact with the ground is equal to the distance traveled by the center of mass***

##### The role of friction in rolling without slipping

- When an object rolling without slipping speeds up or slows down, **static friction** can exert the torque about the center of mass that changes its angular velocity
  - An object rolling at a constant speed on a level surface needs no friction to keep it rolling
- Static friction acts when there is **no relative motion** between the surface and the point of contact
- The direction of the frictional force always acts to **oppose** the potential slipping motion

##### Static friction causing rolling on a horizontal plane

> **Figure:** Two diagrams: a ball rolling on a flat surface with speed lines and a free-body diagram showing forces (gravity, normal, friction, and applied force).

> **Caption:** ***When a circular rigid body is pulled across a horizontal surface by a force F, the force of static friction is large enough to keep it from slipping.***

##### Static friction causing rolling on an inclined plane

> **Figure:** A ball rolling down an inclined plane with angle θ without slipping. The free-body diagram shows the normal force, the static friction force, and the weight.

> **Caption:** ***When a circular rigid body rolls down an inclined plane, the force of static friction is large enough to make it roll instead of slip***

- In the case of rolling motion without slipping:
  - **no kinetic friction** is present
  - **only static friction** can act
- Since no work is done by static friction, no energy is **dissipated** when a system rolls without slipping

##### Rolling on a horizontal surface without slipping

- When a disk **rotates** on a horizontal surface:
  - all points on the disk have a constant angular speed

$$
v=r\omega
$$

  - the linear speed is the same at all points on the **circumference**
- When a disk **slides** on a horizontal surface without rotating (e.g. on a frictionless surface):
  - there is **not enough static friction** present to allow the object to roll
  - all points on the disk have the **same** linear velocity
  - the angular velocity is **zero**
- A disk can also rotate while slipping; then $V_{_\mathrm{Cm}}\neq I\omega$ (see Rolling while slipping)
- So, when a disk **rolls without slipping**:
  - any friction acting is **static friction**, and it is large enough to prevent slipping
  - the point in contact with the surface has a velocity of *v* = *0*
  - the center of mass has a velocity of $V_{\mathrm{cm}}\,=\,\omega T$
  - the top point has a velocity of *v* = *2ωr*, or $2V_{\mathrm{cm}}$

> **Figure:** A rolling disc with rotational plus translational motion. The velocity vectors cancel and add together to demonstrate the net effect on a rolling object. At the top: v = 2ωr. At the center of mass: v = ωr. At the bottom: v = 0.

> **Caption:** ***Rolling motion is a combination of rotational and translational motion. The resultant velocity at the bottom is zero and the resultant velocity at the top is 2v***

##### Rolling on an inclined plane without slipping

- Another common scenario is a circular rigid body **rolling on an inclined plane without slipping**
- Since the object rolls without slipping, no work is done by frictional forces
- Therefore, the total mechanical energy of the system is **conserved**
  - At the **top** of the slope, the object has gravitational potential energy only (assuming it is initially at rest)
  - As the object **rolls** down the slope, the gravitational potential energy is transferred to kinetic energy
  - At the **bottom** of the slope, the object has **both** translational and rotational kinetic energy
- The linear or angular velocity can then be determined by:
  - applying energy conservation laws
  - using the equation for the rotational inertia of the object
  - using the relationship between linear and angular velocity $V_{\mathrm{cm}}\,=\,\omega T$

> **Figure:** The total kinetic energy acquired by a ball rolling without slipping down a slope is equal to the initial gravitational potential energy at the top of the slope. As it rolls down the slope it gains both translational and rotational kinetic energy

> **Caption:** ***The gravitational potential energy store of the ball is transferred to the translational and rotational kinetic energy store as it rolls down the slope***

##### Examiner Tips and Tricks

If you are asked to sketch the kinetic energy of an object rolling down a ramp against the **distance** it has traveled along the ramp, draw a **straight line** from the origin. The gravitational potential energy decreases linearly with distance, so the total kinetic energy increases linearly with distance. Kinetic energy is proportional to $V^{2}$, but that does not make a graph of kinetic energy against distance a curve. Use a ruler so the examiner can see the line is straight.

##### Worked Example

A solid sphere has mass $M$, radius $R$, and rotational inertia $I=\frac{2}{5}MR^{2}$. It is released from rest.

rest at the top of a ramp of height *h* which makes an angle of *θ* with the horizontal. Throughout its motion, the sphere rolls without slipping.

**(A)** Derive an expression for the linear velocity of the center of mass of the sphere at the bottom of the inclined plane in terms of *M*, *R*, *θ*, *h* and physical constants as appropriate.

**(B)** Derive an expression for the linear acceleration of the center of mass of the sphere in terms of *M*, *R*, *θ*, *h* and physical constants as appropriate.

**Answer:**

**(A)**

**Step 1: Analyze the scenario**

  - When an object rolls down the ramp without slipping:
    - no work is done by kinetic friction
    - the total mechanical energy of the system is **conserved**
  - Therefore, the sphere's gravitational potential energy $U_g$ at the top of the ramp is

completely transferred into kinetic energy $K_{\mathrm{tont}}$ at the bottom

  - The rolling motion indicates the total kinetic energy of the sphere consists of both translational $K_{\mathrm{tons}}$ and rotational $K_{\mathrm{ret}}$ components

**Step 2: Apply energy conservation laws to the scenario**

  - The total mechanical energy of the sphere-Earth system is constant, so:

$$
K_{i}+\ U_{i}=\ K_{t}+\ U_{f}
$$

  - Since ${\cal K}_{i}=\ U_{f}=0$ (taking the bottom of the ramp as the zero of gravitational

potential energy):

$$
U_{i}=\,K_{i f}
$$

  - The decrease in gravitational potential energy is equal to the increase in total kinetic energy

**Step 3: Write expressions for** ${\cal D}_{i}$ **and** $\textstyle K_{\mathfrak{t}}$

  - At the **top** of the ramp, the **gravitational potential energy** of the stationary sphere is equal to:

$$
U_i=Mgh
$$

  - At the **bottom** of the ramp, the **total kinetic energy** of the sphere is equal to:

$$
K_{f}=.K_{\mathrm{trus}}+.K_{\mathrm{rot}}=\frac{1}{2}M V_{\mathrm{cm}}^{2}+\mathrm{\frac{1}{2}}I\omega^{2}
$$

  - Equate the expressions for $\begin{array}{c}{{U_{i}}}\end{array}$ and $K_{r}$ :

$$
M_{{\mathcal G}}h\,=\,\frac{1}{2}\,M_{V_{\mathrm{cm}}}^{2}\,+\,\frac{1}{2}\,I\omega^{2}
$$

For a solid sphere, the extended-body rotational inertia used here is $I=\frac{2}{5}MR^{2}$.

$$
\omega=\frac{v_{\mathrm{cm}}}{R}
$$

$$
Mgh=\frac{1}{2}Mv_{\mathrm{cm}}^{2}+\frac{1}{2}\left(\frac{2}{5}MR^{2}\right)\left(\frac{v_{\mathrm{cm}}}{R}\right)^{2}
$$

**Step 4: Write the final expression for** $V_{\mathrm{\scriptsize{cm}}}$

$$
Mgh=\frac{1}{2}Mv_{\mathrm{cm}}^{2}+\frac{1}{5}Mv_{\mathrm{cm}}^{2}
$$

$$
gh=\frac{7}{10}v_{\mathrm{cm}}^{2}
$$

$$
v_{\mathrm{cm}}=\sqrt{\frac{10gh}{7}}
$$

**(B)**

**Step 1: Analyze the scenario**

  - The forces acting on the sphere during its motion are:
    - the force of gravity $F_g$ acting directly downwards
    - the normal force ${F}_{\cal N}$ acting up and perpendicular to the ramp
    - the force of static friction ${\mathbf{}}F_{\mathbf{}}$ acting up and parallel to the ramp

> **Figure:** Diagram showing a sphere on an inclined plane with forces labeled: normal force (FN), friction force (Ff), gravitational force (Fg=Mg), and components Mg cosθ and Mg sinθ.

  - The **net torque** about the sphere's center of mass is due to the force of static friction only
    - This is because it is the only force which does not act directly through the sphere's center of mass
  - The **net force** exerted on the sphere's center of mass is proportional to its linear acceleration

**Step 2: Write an expression for the frictional force acting on the sphere**

  - Newton's second law in rotational form is given by:

$$
\sum\tau=I\alpha
$$

  - The torque due to the frictional force is:

$$
\tau=RF_f\sin90^{\circ}=F_fR
$$

$$
I=\frac{2}{5}MR^{2}
$$

For rolling without slipping, $\alpha=\frac{a_{\mathrm{cm}}}{R}$.

$$
F_fR=\left(\frac{2}{5}MR^{2}\right)\left(\frac{a_{\mathrm{cm}}}{R}\right)
$$

  - Therefore, the frictional force acting on the sphere is:

$$
F_f=\frac{2}{5}Ma_{\mathrm{cm}}
$$

**Step 3: Write an expression for the net force exerted on the sphere**

  - The net force, and therefore, the linear acceleration of the sphere act down and **parallel** to the ramp
  - Newton's second law is given by:

$$
\sum F=M a_{\mathrm{cm}}
$$

- Two forces act parallel to the ramp in **opposite** directions:
  - a component of the gravitational force (weight): *Mg sin θ*
  - the frictional force ${\mathbf{}}F_{\mathbf{}}$
- The net force on the sphere is therefore equal to:

$$
M g\sin\theta-F_{f}=M a_{\mathrm{cm}}
$$

**Step 4: Write the final expression for** $a_{\mathrm{cm}}$

$$
{\cal M}g\sin\theta-\,\frac{2}{5}{\cal M}a_{_\mathrm{cm}}=\,{\cal M}a_{_\mathrm{cm}}
$$

$$
Mg\sin\theta=\frac75Ma_{\mathrm{cm}}
$$

$$
a_{_\mathrm{cm}}=\,{\frac{5}{7}}\,g\sin\theta
$$

##### Examiner Tips and Tricks

The equation for translational displacement $\Delta x_{_\mathrm{cm}}=\,r\Delta\theta$ is given on your equation

sheet, but the equations for $V_{\mathrm{cm}}$ and $a_{\mathrm{cm}}$ are not.

However, the equations for $V_{\mathrm{{cm}}}$ and $a_{\mathrm{cm}}$ have the same form as their tangential forms,

and these **are** given on the equation sheet. Furthermore, the equation for $V_{\mathrm{cm}}$ can

easily be derived by dividing the $\Delta x_{\mathrm{cm}}$ equation by time. Similarly, dividing the

equation for $v_{\mathrm{cm}}$ by time gives the equation for $a_{\mathrm{cm}}$.

##### Rolling while slipping

- When a rigid body **rolls while slipping**, the translational motion of the system's center of mass **cannot** be directly related to its rotational motion

$$
\Delta{\cal X}_{\mathrm{Cm}}\stackrel{\sim}{F}\Delta\theta
$$

$$
v_{\mathrm{cm}}\ne r\omega
$$

$$
d_{\mathrm{cm}}\neq I\!\!Q
$$

- This is because the point of contact between the rotating body and the surface is not at rest
- In the case of rolling motion while slipping:
  - there is **not enough static friction** to keep the point of contact at rest
  - only **kinetic friction** is present as there is **relative motion** between the surface and the point of contact
- As with the no-slipping case, the direction of the frictional force acts to **oppose** the slipping motion
- Since work is done by kinetic friction, **energy is dissipated** from the system when slipping occurs
- The amount of energy dissipated (work done by kinetic friction) depends on:
  - the force of kinetic friction, which depends on the coefficient of kinetic friction and the normal force
  - the distance the point of contact slides relative to the surface
- An object rolling while slipping moves toward rolling without slipping, e.g. a bowling ball released sliding with little rotation:
  - kinetic friction on the ball acts opposite to its motion, so $V_{\mathrm{cm}}$ decreases
  - the same friction force exerts a torque about the center of mass, so *ω* increases
  - once $V_{\mathrm{cm}}=\,T\omega,$, the point of contact is at rest, kinetic friction stops acting and the

ball rolls without slipping

If an object spins too fast for its speed, $R\omega>v_{\mathrm{cm}}$, kinetic friction acts to reduce the slipping.

motion, so $v_{\mathrm{cm}}$ increases and *ω* decreases until $V_{\mathrm{cm}}=I\omega$

##### Examiner Tips and Tricks

You will **not** be expected to **quantitatively** explain the relationships between linear and angular quantities for an object rolling while slipping, as these are beyond the scope of AP Physics 1.

However, you may be expected to **qualitatively** explain the changes to linear and angular quantities for a rigid body rolling while slipping.

You may also come across questions where a rigid body is released from the top of a **frictionless** slope. Be aware that this results in slipping, but neither static nor kinetic friction acts in this scenario, so the motion is purely translational.

You may come across the term 'rolling friction' in your studies, but rest assured this is beyond the scope of AP Physics 1 and will **not** be tested.

---

### Motion of Orbiting Satellites


- When a system consists only of a satellite orbiting a massive central object:
  - the mass of the orbiting satellite is considered **negligible** (compared to the mass of the central object)
  - both bodies orbit around a single **center of mass**, but the central object is considered **stationary**
- Satellites can be categorized as natural satellites or artificial satellites
- Examples of satellite-central-object systems include:
  - planets or comets orbiting the Sun
  - moons or spacecraft orbiting a planet

##### Gravitational potential energy of a system

- Gravitational potential energy is the energy associated with the positions of objects within a system that interact through gravitational forces
- The **gravitational potential energy** of a system is the work done to assemble the system from infinite separation of the components of the system
- Gravitational potential energy is calculated using the following equation:

$$
U_{_G}=\,-\,G\frac{m_{_1}m_{2}}{r}
$$

- Where:
  - ${\boldsymbol{U}}_{G}$ = gravitational potential energy of the system, in *J*

Universal gravitational constant: $G=6.67\times10^{-11}\,\mathrm{N\,m^{2}/kg^{2}}$

  - $T T_{\mathrm{1}}$ = mass of the central body, in *kg*
  - $m_{2}$ = mass of the orbiting satellite, in *kg*
  - *r* = distance between the centers of the masses, in *m*
- For a satellite-central-object system:
  - potential energy is defined as **zero** when the satellite is an infinite distance from the central object
  - potential energy **increases** when the distance of the satellite from the central object increases
  - potential energy **decreases** when the distance of the satellite from the central object decreases

> **Figure:** Diagram showing a satellite's potential energy change due to gravity. Positive ΔU increases potential energy as the satellite moves away, negative ΔU decreases it as it moves closer. Satellite orbits around Earth.

> **Caption:** ***Work is done on a satellite to move it farther away from the Earth, as gravity is attractive. This increases the gravitational potential energy of the system. Conversely, as the satellite moves closer to the Earth, gravity does positive work on it and the gravitational potential energy of the system decreases.***

##### Energy of an orbiting satellite

- Gravity is a conservative force, so when no external work is done, the total energy of a satellite-central-object system is **constant**
- The total mechanical energy is equal to the sum of the system's kinetic and potential energies:

**Total mechanical energy = kinetic energy + gravitational potential energy**

$$
E_{\mathrm{total}}=K+\,U
$$

- A satellite moving in a **circular** orbit of fixed orbital radius has a constant orbital speed
- Therefore, the satellite's kinetic energy and the system's gravitational potential energy are also **constant** for a particular orbital radius
- To **change** the orbital radius of a satellite, work must be done, which means that:
  - if the orbital radius of the satellite **decreases** then $E_{\mathrm{total}}$ decreases, *K* increases, and

*U* decreases

  - if the orbital radius of the satellite **increases** then $E_{\mathrm{iost}}$ increases, *K* decreases, and

*U* increases

##### Variation of energy with orbital radius

> **Figure:** Orbital energy versus radius. Kinetic energy K is positive and decreases with radius. Gravitational potential energy U and total energy E are negative and increase toward zero.

> **Caption:** ***At a specified orbital radius, the values of total energy, kinetic energy and potential energy are constant for a satellite in a circular orbit. As distance from the central body increases, the kinetic energy decreases, while the gravitational potential energy and the total energy increase toward zero***

##### Comparing energies of satellites in different orbits

> **Figure:** Diagram showing satellite speeds and properties in different orbits. Satellite travels faster in low orbit with higher KE and lower GPE. It travels slower in high orbit.

> **Caption:** ***The satellite in the higher orbit (Y) has a greater gravitational potential energy and moves slower due to having a lower kinetic energy than the satellite in the lower orbit (X)***

##### Circular and elliptical orbits

- The path of an orbiting satellite around a central object may be **circular** or **elliptical**
- In both types of orbit, the **total energy** and the **total angular momentum** of the system are **constant** throughout the satellite's motion

##### Analyzing circular orbits

- In a circular orbit, the satellite's **speed** and **radius** are **constant**, which means:
  - the **system's** total mechanical energy and the gravitational potential energy are constant
  - the **satellite's** angular momentum, kinetic energy, and speed are constant

##### Satellite in a circular orbit

> **Figure:** Diagram of a satellite orbiting Earth in a circular orbit. Labels indicate constant speed (v), gravitational force (F), and radius (r) from Earth at all points. Text box reads: "the values of speed, gravitational force, and radius are constant at all points."

> **Caption:** ***In circular orbits, the system’s total mechanical energy, gravitational potential energy, and the satellite’s angular momentum and kinetic energy are constant***

##### Orbital speed of a satellite

- A satellite’s orbit is maintained by the force of gravitational attraction, ${F}_{\mathbf{\Lambda}_{g}}$, between the

satellite and the central object

- In a circular orbit, this force acts toward the center of the circular path as a centripetal force, $F_{\phantom{}_{C}}$

$$
F_{g}=F_{c}
$$

$$
\frac{G M m}{r^{2}}\,=\,\frac{m v^{2}}{r}
$$

- Where:

Universal gravitational constant: $G=6.67\times10^{-11}\,\mathrm{N\,m^{2}/kg^{2}}$

  - *M* = mass of the central body, in *kg*
  - *m* = mass of the orbiting satellite, in *kg*
  - *v* = orbital speed of the satellite, in *m*/*s*
  - *r* = distance between the centers of the masses, in *m*
- Therefore, the orbital speed of a satellite is:

$$
V={\sqrt{\frac{G M}{r}}}
$$

- This means that all satellites, regardless of their mass, will travel at the **same speed** *v* in a circular orbit of radius *r*

##### Angular momentum of a satellite

- When traveling in a circular path, the radius and the velocity of the satellite are always **perpendicular** to each other
- The angular momentum of the orbiting satellite is:

$$
{\cal L}\,=\,m V r\sin90^{\circ}\,=\,m V r
$$

$$
{\cal L}\,=\,m T\sqrt{\frac{G M}{T}}\,=\,I n\sqrt{\,G M_{T}}
$$

- This means that the angular momentum of a satellite traveling in a circular orbit of radius *r* is **constant**

##### Total energy of a circular orbit

- The total mechanical energy of the system is the sum of kinetic and potential energies:

$$
{\cal E}_{\mathrm{total}}=\,K\,+\,U
$$

$$
E_{\mathrm{total}}={\frac{1}{2}}m v^{2}-\,{\frac{G M m}{r}}
$$

- Substituting the equation for orbital speed:

$$
E_{\mathrm{total}}={\frac{1}{2}}m\biggl({\frac{G M}{r}}\biggr)-\,{\frac{G M m}{r}}
$$

$$
E_{\mathrm{total}}={\frac{G M m}{2T}}\,-\,{\frac{G M m}{r}}
$$

$$
E_{\mathrm{total}}^{}=\mathrm{}-\frac{G M m}{2T}
$$

- Therefore, for a circular orbit, the following apply at all points:

$$
{\cal K}=\,-\,\frac{1}{2}\,U
$$

$$
E_{\mathrm{total}}={\frac{1}{2}}\,U=\,-\,K
$$

##### Analyzing elliptical orbits

- In an elliptical orbit, the satellite's **speed** and **radius** are **not constant**, which means:
  - the system’s total mechanical energy and the satellite’s angular momentum are **constant**
  - the system’s gravitational potential energy and the satellite’s kinetic energy **change** throughout the satellite's motion

##### Satellite in an elliptical orbit

> **Figure:** Diagram of a satellite's elliptical orbit around Earth. When the satellite is at the point closest to the Earth, it travels fastest and the gravitational force is strongest here. When the satellite is at the point farthest from the Earth, it travels slowest and the gravitational force is weakest here. Top label indicates potential energy U increases and kinetic energy K decreases when moving away from Earth. Bottom label indicates kinetic energy K increases and potential energy U decreases when moving toward the Earth.

> **Caption:** ***In elliptical orbits, the system’s total mechanical energy and the satellite’s angular momentum are constant, but the system’s gravitational potential energy and the satellite’s kinetic energy can each change***

##### Angular momentum of a satellite

- When traveling in an elliptical path, the angle between the radius and the velocity of the satellite **changes**
- The angular momentum of the orbiting satellite is:

$$
L\;=\;m v r\sin\;\theta
$$

- Where:
  - *θ* = angle between the radius and the velocity of the satellite, in degrees (°)
- As with a circular orbit, the gravitational attraction between the satellite and the central object is the only force that acts on the system
  - This force acts toward the focus of the ellipse where the central body is located
  - Since this force always acts along the line between the satellite and the central body (opposite in direction to the radius), it can never cause a torque

$$
(\tau=\,_{T}F\sin\,180^{\circ}\,=\,0)
$$

- Therefore, the angular momentum of the satellite is **constant** as no net external torque acts on the satellite-central-object system

##### Orbital speed of a satellite

- To **conserve angular momentum**, the satellite reaches **maximum** and **minimum** values of radius and speed at the two extreme points
- At the point **closest** to the central object:
  - the radial distance is the **shortest**
  - the satellite has the **highest** speed
- At the point **farthest** from the central object:
  - the radial distance is the **greatest**
  - the satellite has the **lowest** speed

##### Total energy of an elliptical orbit

- To **conserve mechanical energy**, the satellite reaches **maximum** and **minimum** values of kinetic energy and gravitational potential energy at the two extreme points
- At the point **closest** to the central object:
  - the satellite has the **highest** kinetic energy
  - the system has the **lowest** (most negative) gravitational potential energy
- At the point **farthest** from the central object:
  - the satellite has the **lowest** kinetic energy
  - the system has the **highest** (least negative) gravitational potential energy

##### Worked Example

A satellite in an elliptical orbit around a planet has speed ${\cal V}_{1}$ at its closest distance

from the center of the planet ${\boldsymbol{T}}_{1}$ and speed $V_{\textstyle2}$ at its farthest distance from the center

of the planet ${\cal T}_{\cal2}$.

> **Figure:** Diagram of an elliptical orbit showing two velocities, v1 and v2, and radii, r1 and r2, with a central black circle representing a celestial body.

Which of the following expressions correctly represents $V_{\textstyle2}$?

$$
\mathrm{A}{\cdot}v_{2}={\frac{r_{1}}{r_{2}}}V_{1}
$$

$$
\mathrm{B.}\,v_{2}=\frac{r_{2}}{r_{1}}v_{1}
$$

$$
\mathbf{C}.\mathbf{\mathbf{v}}_{2}={\frac{r_{1}+r_{2}}{2}}V_{1}
$$

$$
\mathrm{D.}\,v_{2}=\frac{r_{1}-r_{2}}{r_{1}+r_{2}}\nu_{1}
$$

**Answer:**

The correct answer is A

**Step 1: Determine the angular momentum of the satellite at the two extreme points**

- The angular momentum of the orbiting satellite is:

$$
L\;=\;m v r\sin\;\theta
$$

- At its closest distance to the planet, the angular momentum is:

$$
L_{_1}=\,m V_{_1}r_{_1}\,\sin90^{\circ}=\,m V_{_1}r_{_1}
$$

- At its farthest distance from the planet, the angular momentum is:

$$
L_{2}=\,m v_{_{2}T_{2}}\sin90^{\circ}\,=\,m V_{_{2}T_{2}}
$$

**Step 2: Apply conservation of angular momentum**

- The satellite's angular momentum is constant at all points in its orbit, so:

$$
L_{1}=L_{2}
$$

$$
m V_{1}T_{1}\ =\ m V_{2}T_{2}
$$

$$
V_{1}T_{1}\,=\,V_{2}T_{2}
$$

**Step 3: Write an expression for the speed of the satellite at the farthest point**

$$
V_{2}\,=\,\frac{I_{1}}{I_{2}}\,V_{1}
$$

- **Note:** This relationship applies only where the velocity is perpendicular to the radius, at the closest and farthest points. At any other point, use *L* = *mvr sin θ*

> **Figure:** An elliptical orbit with Earth at one focus. Position 1 is closest to Earth and Position 2 is farthest. The tangential velocity at each point is perpendicular to the radius, so v₁/v₂ = r₂/r₁.

---

### Escape Velocity


- To escape the gravitational field of a central body, a satellite must travel at, or above, a minimum **escape velocity**
  - This is dependent on the mass of the central body and the satellite's distance from its center
  - Examples of central bodies include planets, moons, or even black holes
- **Escape velocity** is the minimum velocity that will allow an object to escape a gravitational field with no further energy input
- The escape velocity of a satellite is such that the **mechanical energy** of the satellite- central-object system is equal to **zero**
- If a satellite reaches escape velocity, it will:
  - move away from the central body
  - have a velocity of zero at an infinite distance from the central body
- This is assuming that the **only force** exerted on the satellite is the gravitational attraction of the central object

##### Escape velocity of the Earth

> **Figure:** A rocket leaving Earth's gravitational field, achieving escape velocity. Earth and the Moon are shown, with comets nearby. Labels include mass (M, m) and distance (r).

> **Caption:** ***For a rocket to leave the Earth's gravitational field entirely, it would have to travel at a speed equal to or greater than the Earth's escape velocity***

- Rockets launched from the Earth's surface do **not** need to achieve escape velocity to reach an orbit
  - This is because the orbit would still be within Earth's gravitational field
  - Therefore, **less work** would be required to move to this position than to escape the Earth's gravitational field entirely

##### Derived equation

- The escape velocity of a satellite from a central body of mass *M* is:

$$
V_{\mathrm{esc}}\:=\:\sqrt{\frac{2G M}{T}}
$$

- This equation can be derived using energy conservation laws

**Step 1: Identify the fundamental equations**

- The kinetic energy *K* of a satellite is:

$$
K=\,\frac{1}{2}m V_{\mathrm{esc}}
$$

- The gravitational potential energy ${\cal D}_{\scriptscriptstyle G}$ of the satellite-central-object system is:

$$
U_{_G}\,=\,-\,G\frac{M m}{r}
$$

- Where:
  - *m* = mass of the satellite, in *kg*
  - $V_{\mathrm{esc}}$ = escape velocity of the satellite, in *m*/*s*

Universal gravitational constant: $G=6.67\times10^{-11}\,\mathrm{N\,m^{2}/kg^{2}}$

  - *M* = mass of the central object, in *kg*
  - *r* = distance between the satellite and the center of the central object, in *m*

**Step 2: Apply the specific conditions**

- At escape velocity, the total mechanical energy of the system is zero, so the kinetic energy and the gravitational potential energy add to zero:

$$
{\cal K}\,+\,{\cal U}_{G}=0
$$

$$
{\frac{1}{2}}m V_{\mathrm{esc}}{}^{2}\,-\,{\frac{G M m}{r}}\,=\,0
$$

$$
\frac{1}{2}m V_{\mathrm{esc}}\,^{2}=\frac{G M m}{r}
$$

- Since mass *m* is the same on both sides of the equation, it cancels out:

$$
\frac{1}{2}\,V_{\mathrm{esc}}^{}\,2\,=\,\frac{G M}{T}
$$

- Multiplying both sides by 2 and taking the square root gives the following equation:

$$
V_{\mathrm{esc}}\:=\:\sqrt{\frac{2G/W}{T}}
$$

- This equation shows that escape velocity is the same for all masses occupying the same gravitational field
  - For example, on Earth, the value of escape velocity is the same for both a satellite and a tennis ball

---

