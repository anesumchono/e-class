<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Department;
use App\Models\Subject;
use App\Models\Module;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        echo "\n=================================\n";
        echo "Seeding College Database...\n";
        echo "=================================\n\n";

        // Create HODs for each department
        $hodScience = User::create([
            'ec_number' => 'HOD001',
            'name' => 'Dr. James Moyo',
            'email' => 'j.moyo@college.edu',
            'password' => Hash::make('password123'),
            'role' => 'hod',
            'department' => 'Secondary Science Education',
        ]);

        // Create Lecturers
        $lecturers = [];
        $lecturerData = [
            ['ec' => 'LEC001', 'name' => 'Mr. Peter Ncube', 'dept' => 'Computer Science'],
            ['ec' => 'LEC002', 'name' => 'Mrs. Sarah Dube', 'dept' => 'Biology'],
            ['ec' => 'LEC003', 'name' => 'Dr. John Banda', 'dept' => 'Chemistry'],
            ['ec' => 'LEC004', 'name' => 'Ms. Mary Phiri', 'dept' => 'Geography'],
            ['ec' => 'LEC005', 'name' => 'Mr. David Mwale', 'dept' => 'Agriculture'],
        ];

        foreach ($lecturerData as $lec) {
            $lecturers[$lec['ec']] = User::create([
                'ec_number' => $lec['ec'],
                'name' => $lec['name'],
                'email' => strtolower(str_replace(' ', '.', $lec['name'])) . '@college.edu',
                'password' => Hash::make('password123'),
                'role' => 'lecturer',
                'department' => $lec['dept'],
            ]);
        }

        // Create Students
        $students = [];
        for ($i = 1; $i <= 10; $i++) {
            $students[] = User::create([
                'student_id' => 'STU' . str_pad($i, 3, '0', STR_PAD_LEFT),
                'name' => 'Student ' . $i,
                'email' => 'student' . $i . '@student.edu',
                'password' => Hash::make('password123'),
                'role' => 'student',
                'department' => 'Secondary Science Education',
            ]);
        }

        // Create Librarian
        $librarian = User::create([
            'ec_number' => 'LIB001',
            'name' => 'Ms. Ruth Banda',
            'email' => 'r.banda@college.edu',
            'password' => Hash::make('password123'),
            'role' => 'librarian',
        ]);

        // Create Department
        $department = Department::create([
            'name' => 'Secondary Science Education',
            'hod_id' => $hodScience->id,
        ]);

        // Programme data structure
        $programmes = [
            [
                'name' => 'Secondary Science Education',
                'subjects' => [
                    ['name' => 'Level 1 Semester 1', 'code' => 'L1S1'],
                    ['name' => 'Level 1 Semester 2', 'code' => 'L1S2'],
                    ['name' => 'Level 2 Semester 1', 'code' => 'L2S1'],
                    ['name' => 'Level 2 Semester 2', 'code' => 'L2S2'],
                    ['name' => 'Level 3 Semester 1', 'code' => 'L3S1'],
                    ['name' => 'Level 3 Semester 2', 'code' => 'L3S2'],
                ]
            ],
            [
                'name' => 'Agriculture',
                'subjects' => [
                    ['name' => 'Level 1 Semester 1', 'code' => 'AGR-L1S1'],
                    ['name' => 'Level 1 Semester 2', 'code' => 'AGR-L1S2'],
                    ['name' => 'Level 3 Semester 1', 'code' => 'AGR-L3S1'],
                    ['name' => 'Level 3 Semester 2', 'code' => 'AGR-L3S2'],
                ]
            ],
            [
                'name' => 'Biology',
                'subjects' => [
                    ['name' => 'Level 1 Semester 1', 'code' => 'BIO-L1S1'],
                    ['name' => 'Level 1 Semester 2', 'code' => 'BIO-L1S2'],
                    ['name' => 'Level 3 Semester 1', 'code' => 'BIO-L3S1'],
                    ['name' => 'Level 3 Semester 2', 'code' => 'BIO-L3S2'],
                ]
            ],
            [
                'name' => 'Chemistry',
                'subjects' => [
                    ['name' => 'Level 1 Semester 1', 'code' => 'CHEM-L1S1'],
                    ['name' => 'Level 1 Semester 2', 'code' => 'CHEM-L1S2'],
                    ['name' => 'Level 3 Semester 1', 'code' => 'CHEM-L3S1'],
                    ['name' => 'Level 3 Semester 2', 'code' => 'CHEM-L3S2'],
                ]
            ],
            [
                'name' => 'Computer Science',
                'subjects' => [
                    ['name' => 'Level 1 Semester 1', 'code' => 'COMP-L1S1'],
                    ['name' => 'Level 1 Semester 2', 'code' => 'COMP-L1S2'],
                    ['name' => 'Level 3 Semester 1', 'code' => 'COMP-L3S1'],
                ]
            ],
            [
                'name' => 'Geography',
                'subjects' => [
                    ['name' => 'Level 1 Semester 1', 'code' => 'GEOG-L1S1'],
                    ['name' => 'Level 1 Semester 2', 'code' => 'GEOG-L1S2'],
                    ['name' => 'Level 3 Semester 1', 'code' => 'GEOG-L3S1'],
                    ['name' => 'Level 3 Semester 2', 'code' => 'GEOG-L3S2'],
                ]
            ],
        ];

        // Modules data
        $modulesData = [
            // Secondary Science Education
            'L1S1' => [
                ['code' => 'SPSY1101', 'name' => 'Transformative Psychological Perspectives And Inclusive Education'],
                ['code' => 'SDTE1102', 'name' => 'Digital Technologies In Education'],
                ['code' => 'SCSI1103', 'name' => 'Communication Skills And ICT Applications'],
                ['code' => 'SSOC1104', 'name' => 'Transformative Sociological Perspectives Of Education'],
                ['code' => 'SHLS1105', 'name' => 'Health And Life Skills In Education'],
            ],
            'L1S2' => [
                ['code' => 'SCND1206', 'name' => 'Citizenry For National Development'],
                ['code' => 'SELF1207', 'name' => 'Educational Legal Frameworks, Leadership And Management'],
                ['code' => 'SRII1208', 'name' => 'Research, Innovation And Industrialisation'],
                ['code' => 'SPHI1209', 'name' => 'Transformative Philosophical Perspectives Of Education'],
            ],
            'L2S1' => [
                ['code' => 'SWIL2201', 'name' => 'Work Integrated Learning'],
            ],
            'L2S2' => [
                ['code' => 'SWIL2202', 'name' => 'Work Integrated Learning'],
            ],
            'L3S1' => [
                ['code' => 'SDCD3101', 'name' => 'Dynamics Of Curriculum Development'],
                ['code' => 'SEPM3102', 'name' => 'Environmental Protection And Management'],
                ['code' => 'SRPR3203', 'name' => 'Research Project'],
            ],
            'L3S2' => [
                ['code' => 'SRPR3204', 'name' => 'Research Project'],
                ['code' => 'SDCD3204', 'name' => 'Dynamics Of Curriculum Development'],
            ],
            
            // Agriculture
            'AGR-L1S1' => [
                ['code' => 'AGRC1101', 'name' => 'Soil Science and Fertility Management'],
                ['code' => 'AGRC1102', 'name' => 'Principles and Production Technologies in Horticulture'],
                ['code' => 'AGRC1103', 'name' => 'Design and Production of Farm Machinery and Infrastructure'],
            ],
            'AGR-L1S2' => [
                ['code' => 'AGRC1205', 'name' => 'Principles and Technologies in Crop Production'],
                ['code' => 'AGR1206', 'name' => 'Inclusive Pedagogy and Materials Development in Agriculture'],
                ['code' => 'AGRC1207', 'name' => 'Post-Harvest Technologies in Cereal Crop Production'],
            ],
            'AGR-L3S1' => [
                ['code' => 'AGRC3101', 'name' => 'Irrigation Methods and Techniques'],
                ['code' => 'AGRC3102', 'name' => 'Principles and Technologies in Livestock Production'],
                ['code' => 'AGRC3103', 'name' => 'Small Grain Production Technologies'],
                ['code' => 'AGRC3104', 'name' => 'Sustainable Organic Farming'],
            ],
            'AGR-L3S2' => [
                ['code' => 'AGRC3205', 'name' => 'Introduction to Agri-preneurship'],
                ['code' => 'AGRC3206', 'name' => 'Project'],
                ['code' => 'AGRC3207', 'name' => 'Natural Resources Conservation and Management'],
                ['code' => 'AGRC3208', 'name' => 'Pomology'],
            ],
            
            // Biology
            'BIO-L1S1' => [
                ['code' => 'BIOL1101', 'name' => 'Levels of Organisation in Living Things'],
                ['code' => 'BIOL1102', 'name' => 'Fundamentals of Biology'],
            ],
            'BIO-L1S2' => [
                ['code' => 'BIOL1203', 'name' => 'Applied Plant Physiology'],
                ['code' => 'IPMD1205', 'name' => 'Inclusive Pedagogy and Materials Development in Science Education'],
                ['code' => 'BIOL1204', 'name' => 'Applied Animal Physiology'],
            ],
            'BIO-L3S1' => [
                ['code' => 'BIOL3101', 'name' => 'Health and Diseases'],
                ['code' => 'BIOL3102', 'name' => 'Applied Biotechnology'],
            ],
            'BIO-L3S2' => [
                ['code' => 'BIOL3203', 'name' => 'Inherited Change and Applied Genetics'],
            ],
            
            // Chemistry
            'CHEM-L1S1' => [
                ['code' => 'CHEM1101', 'name' => 'Principles and Applications of Physical Chemistry'],
                ['code' => 'CHEM1102', 'name' => 'Principles and Applications of Inorganic Chemistry'],
            ],
            'CHEM-L1S2' => [
                ['code' => 'CHEM1203', 'name' => 'Principles and Applications of Organic Chemistry'],
                ['code' => 'SLAT1204', 'name' => 'Science Laboratory Technology'],
            ],
            'CHEM-L3S1' => [
                ['code' => 'CHEM3101', 'name' => 'Principles and Applications of Analytical Chemistry'],
                ['code' => 'CHEM3102', 'name' => 'Principles and Applications of Environmental Chemistry'],
            ],
            'CHEM-L3S2' => [
                ['code' => 'CHEM3203', 'name' => 'Principles and Applications of Industrial Chemistry'],
                ['code' => 'CHEM3204', 'name' => 'Applications of Bio-chemistry'],
            ],
            
            // Computer Science
            'COMP-L1S1' => [
                ['code' => 'COMP1101', 'name' => 'Computer Architecture'],
                ['code' => 'COMP1102', 'name' => 'Work Related Health and Safety in Computer Science'],
                ['code' => 'COMP1103', 'name' => 'Software Engineering'],
                ['code' => 'COMP1104', 'name' => 'Computer Programming'],
            ],
            'COMP-L1S2' => [
                ['code' => 'COMP1205', 'name' => 'Inclusive Pedagogy and Materials Development in Computer Science'],
                ['code' => 'COMP1206', 'name' => 'Databases Design and Applications'],
                ['code' => 'COMP1207', 'name' => 'Data Communications and Networking'],
                ['code' => 'COMP1208', 'name' => 'Web Designing'],
            ],
            'COMP-L3S1' => [
                ['code' => 'COMP3101', 'name' => 'Cyber Security and Ethics'],
                ['code' => 'COMP3102', 'name' => 'Computer Systems Maintenance'],
                ['code' => 'COMP3103', 'name' => 'Artificial Intelligence'],
                ['code' => 'COMP3204', 'name' => 'Robotics'],
                ['code' => 'COMP3205', 'name' => 'Software Project'],
            ],
            
            // Geography
            'GEOG-L1S1' => [
                ['code' => 'GEOG1101', 'name' => 'Biogeography and Environmental Sustainability'],
                ['code' => 'GEOG1102', 'name' => 'Climatology and Climate Change'],
                ['code' => 'GEOG1103', 'name' => 'Applied Geomorphology'],
            ],
            'GEOG-L1S2' => [
                ['code' => 'IPMD1204', 'name' => 'Inclusive Pedagogy and Materials Development in Geography'],
                ['code' => 'GEOG1204', 'name' => 'Statistical Geography'],
                ['code' => 'GEOG1205', 'name' => 'Geo-Informatics'],
            ],
            'GEOG-L3S1' => [
                ['code' => 'GEOG3101', 'name' => 'Environmental impact assessment'],
                ['code' => 'GEOG3102', 'name' => 'Population and Settlement Dynamics'],
                ['code' => 'GEOG3103', 'name' => 'Cartography'],
            ],
            'GEOG-L3S2' => [
                ['code' => 'GEOG3204', 'name' => 'Remote Sensing'],
            ],
        ];

        // Create subjects and modules
        $moduleCount = 0;
        foreach ($programmes as $prog) {
            foreach ($prog['subjects'] as $subj) {
                $subject = Subject::create([
                    'name' => $prog['name'] . ' - ' . $subj['name'],
                    'code' => $subj['code'],
                    'department_id' => $department->id,
                ]);

                // Create modules for this subject
                if (isset($modulesData[$subj['code']])) {
                    foreach ($modulesData[$subj['code']] as $mod) {
                        // Randomly assign lecturer
                        $randomLecturer = $lecturers[array_rand($lecturers)];
                        
                        Module::create([
                            'name' => $mod['name'],
                            'code' => $mod['code'],
                            'description' => $mod['name'],
                            'subject_id' => $subject->id,
                            'lecturer_id' => $randomLecturer->id,
                            'is_active' => false, // HOD must activate
                        ]);
                        $moduleCount++;
                    }
                }
            }
        }

        echo "\n=================================\n";
        echo "Database seeded successfully!\n";
        echo "=================================\n\n";
        
        echo "Statistics:\n";
        echo "---------------------------------\n";
        echo "Departments: 1\n";
        echo "Programmes: " . count($programmes) . "\n";
        echo "Subjects: " . Subject::count() . "\n";
        echo "Modules: " . $moduleCount . "\n";
        echo "Lecturers: " . count($lecturers) . "\n";
        echo "Students: " . count($students) . "\n\n";
        
        echo "Login credentials:\n";
        echo "---------------------------------\n";
        echo "HOD:\n";
        echo "  EC Number: HOD001\n";
        echo "  Password: password123\n\n";
        
        echo "Lecturers:\n";
        foreach ($lecturerData as $lec) {
            echo "  EC Number: {$lec['ec']} / password123\n";
        }
        echo "\n";
        
        echo "Students:\n";
        echo "  Student ID: STU001 to STU010\n";
        echo "  Password: password123\n\n";
        
        echo "Librarian:\n";
        echo "  EC Number: LIB001 / password123\n\n";
        
        echo "Note: All modules are INACTIVE by default.\n";
        echo "HOD must activate modules before lecturers can create classes.\n";
        echo "=================================\n\n";
    }
}
